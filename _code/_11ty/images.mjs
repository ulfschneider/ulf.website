import { eleventyImageTransformPlugin } from "@11ty/eleventy-img"
import fs from "node:fs"
import path from "node:path"

const imageCacheDir = ".cache/img/"

export function configureImages(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("img")

  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "svg"],

    // keep converted images outside of _site, so they survive a clean build
    urlPath: "/img/",
    outputDir: imageCacheDir,

    sharpOptions: {
      animated: true,
      limitInputPixels: false
    },

    // output image widths
    widths: [200, "auto"],

    failOnError: false,

    // optional, attributes assigned on <img> nodes override these values
    htmlOptions: {
      imgAttributes: {
        alt: "",
        loading: "lazy",
        sizes: "100vw",
        decoding: "async"
      },
      pictureAttributes: {}
    }
  })
}

// copy only images that are used on a page, the cache may contain old ones
export function copyCachedImages(results, siteDir) {
  const used = new Set()
  for (const { content } of results) {
    for (const [, name] of String(content).matchAll(
      /\/img\/([\w-]+-\d+\.(?:webp|svg))/g
    )) {
      used.add(name)
    }
  }
  const outputDir = path.join(siteDir, "img")
  fs.mkdirSync(outputDir, { recursive: true })
  for (const name of used) {
    const cached = path.join(imageCacheDir, name)
    if (fs.existsSync(cached)) {
      fs.copyFileSync(
        cached,
        path.join(outputDir, name),
        fs.constants.COPYFILE_FICLONE
      )
    }
  }
}
