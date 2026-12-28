import chalk from "chalk"
import { execSync } from "node:child_process"
import { createHash } from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import { minify } from "terser"
import through from "through2"
import site from "../_data/site.mjs"

//Styles, scripts and fonts get a fingerprint of their content in their name,
//like /css/style-1a2b3c4d.css. Browsers can keep them forever,
//because a changed file has a new name.

const FOLDERS = { css: "_code/_css", js: "_code/_js", fonts: "_code/_fonts" }

//The dev server uses plain names, because files are changing all the time
const useFingerprints = process.env.ELEVENTY_RUN_MODE === "build"

const fingerprints = new Map()

export function configureAssets(eleventyConfig) {
  eleventyConfig.addPassthroughCopy(
    { "_code/_fonts": "fonts" },
    copyOptions("fonts")
  )
  eleventyConfig.addPassthroughCopy(
    { "_code/_css/": "css" },
    {
      ...copyOptions("css"),
      filter: ["style.css"],
      transform: transformAsset
    }
  )
  eleventyConfig.addPassthroughCopy(
    { "_code/_js/": "js" },
    {
      ...copyOptions("js"),
      transform: (src) => (isScript(src) ? transformAsset(src) : null)
    }
  )
  eleventyConfig.addFilter("asset", assetUrl)

  eleventyConfig.addPassthroughCopy(
    { "_code/_root": "." },
    {
      overwrite: true,
      transform: (src) =>
        isScript(src) ? transformFile(prepareServiceWorker) : null
    }
  )
}

//Must be called when a build starts
export function resetAssets() {
  fingerprints.clear()
}

//"/css/style.css" -> "/css/style-1a2b3c4d.css"
function assetUrl(url) {
  if (!useFingerprints) {
    return url
  }
  if (!fingerprints.has(url)) {
    const { dir, name, ext } = path.posix.parse(url)
    const file = path.join(FOLDERS[dir.slice(1)], name + ext)
    const hash = createHash("sha256")
      .update(prepareContent(file, fs.readFileSync(file)))
      .digest("hex")
      .slice(0, 8)
    fingerprints.set(url, `${dir}/${name}-${hash}${ext}`)
  }
  return fingerprints.get(url)
}

//The urls of all styles, scripts and fonts
function allAssetUrls() {
  const list = (folder, pattern) =>
    fs
      .readdirSync(FOLDERS[folder])
      .filter((name) => pattern.test(name))
      .sort()
      .map((name) => assetUrl(`/${folder}/${name}`))
  return [
    ...list("css", /^style\.css$/),
    ...list("js", /\.m?js$/),
    ...list("fonts", /\.woff2$/)
  ]
}

//Changes when any style, script or font changes
function assetVersion() {
  return createHash("sha256")
    .update(allAssetUrls().join())
    .digest("hex")
    .slice(0, 8)
}

//For the passthrough copy of a folder
function copyOptions(folder) {
  return {
    overwrite: true,
    rename: (filePath) =>
      path.extname(filePath)
        ? path.basename(assetUrl(`/${folder}/${path.basename(filePath)}`))
        : filePath
  }
}

//The content that depends on other data. It is part of the fingerprint.
function prepareContent(file, content) {
  if (path.extname(file) == ".css") {
    return content
      .toString()
      .replace(/\/fonts\/[\w-]+\.woff2/g, (url) => assetUrl(url))
  }
  if (isScript(file)) {
    return content
      .toString()
      .replace(
        /const parts = \[\]/,
        `const parts = ${JSON.stringify(site.ownership.email.split(""))}`
      )
  }
  return content
}

function transformAsset(file) {
  return transformFile(async (content) => {
    const prepared = prepareContent(file, content)
    return isScript(file) ? (await minify(prepared)).code : prepared
  })
}

function isScript(file) {
  return /\.m?js$/.test(file)
}

//Transforms a file as a whole. Streams deliver large files in pieces,
//which would break replacements and minification.
function transformFile(transform) {
  const chunks = []
  return through(
    (chunk, enc, done) => {
      chunks.push(chunk)
      done()
    },
    function (done) {
      transform(Buffer.concat(chunks)).then((result) => {
        this.push(result)
        done()
      }, done)
    }
  )
}

// get the settings into the service worker,
// only what it needs, because the file is public
async function prepareServiceWorker(content) {
  const settings = {
    cache: {
      ...site.cache,
      preCacheUrls: [...site.cache.preCacheUrls, assetUrl("/css/style.css")]
    },
    buildTimestamp: site.buildTimestamp,
    assets: allAssetUrls(),
    assetVersion: assetVersion()
  }
  const prepared = content
    .toString()
    .replace(/let site = \{\}/, () => `let site = ${JSON.stringify(settings)}`)
  return (await minify(prepared)).code
}

export function prepareTailwind() {
  console.log(chalk.cyan.bold("\nPrepare Tailwind CSS"))
  execSync("npm run build:css", {
    cwd: "./",
    encoding: "utf-8",
    stdio: "inherit"
  })
}
