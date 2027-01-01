import feedPlugin from "@11ty/eleventy-plugin-rss"
import { clearCache } from "cached-commit-date"
import chalk from "chalk"
import liteYoutube from "eleventy-plugin-lite-youtube"
import { execSync } from "node:child_process"

import {
  configureAssets,
  prepareTailwind,
  resetAssets
} from "./_code/_11ty/assets.mjs"
import { configureCollections } from "./_code/_11ty/collections.mjs"
import { configureFilters } from "./_code/_11ty/filters.mjs"
import { configureImages, copyCachedImages } from "./_code/_11ty/images.mjs"
import { configureMarkdown } from "./_code/_11ty/markdown.mjs"

export default async function (eleventyConfig) {
  eleventyConfig.setServerOptions({
    //dev server options

    // Whether DOM diffing updates are applied where possible instead of page reloads
    domDiff: false,
    // Additional files to watch that will trigger server updates
    // Accepts an Array of file paths or globs (passed to `chokidar.watch`).
    // Works great with a separate bundler writing files to your output folder.
    // e.g. `watch: ["_site/**/*.css"]`
    watch: []
  })

  eleventyConfig.setDataDeepMerge(true)
  eleventyConfig.setTemplateFormats(["md", "html", "njk"])
  eleventyConfig.addPassthroughCopy({ "content/assets": "assets" })

  // ignore the assets folder for templating
  eleventyConfig.ignores.add("content/assets/**")

  eleventyConfig.addLayoutAlias("default", "default.html")
  eleventyConfig.addLayoutAlias("image", "default.html")
  eleventyConfig.addLayoutAlias("bookmark", "default.html")
  eleventyConfig.addLayoutAlias("blog", "blog.html")
  eleventyConfig.addLayoutAlias("gallery", "gallery.html")
  eleventyConfig.addLayoutAlias("about", "about.html")
  eleventyConfig.addPlugin(feedPlugin)
  eleventyConfig.addPlugin(liteYoutube)

  configureAssets(eleventyConfig)
  configureImages(eleventyConfig)
  configureMarkdown(eleventyConfig)
  configureFilters(eleventyConfig)
  configureCollections(eleventyConfig)

  eleventyConfig.on(
    "eleventy.before",
    ({ dir, results, runMode, outputMode }) => {
      console.log(
        chalk.cyan.bold(
          "******** eleventy before build event, configured in .eleventy.js config file"
        )
      )
      clearCache() // to get the dates of new commits while serving
      prepareTailwind()
      resetAssets()
    }
  )

  eleventyConfig.on(
    "eleventy.after",
    async ({ dir, results, runMode, outputMode }) => {
      console.log(
        chalk.cyan.bold(
          "******** eleventy after build event, configured in .eleventy.js config file"
        )
      )
      if (runMode == "build") {
        copyCachedImages(results, config.dir.output)
      }
      preparePagefind()
    }
  )
}

function preparePagefind() {
  execSync(`npx pagefind --site ${config.dir.output}`, {
    cwd: "./",
    encoding: "utf-8",
    stdio: "inherit"
  })
}

export const config = {
  dir: {
    data: "_code/_data",
    includes: "_code/_includes",
    layouts: "_code/_layouts",
    output: "_site"
  }
}
