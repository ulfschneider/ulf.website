import dayjs from "dayjs"
import { capitalize } from "lodash-es"
import site from "../_data/site.mjs"
import { isGallery, openGraphImage } from "./collections.mjs"
import { getDescription } from "./description.mjs"

export function configureFilters(eleventyConfig) {
  eleventyConfig.addFilter("iso_date", (date) => dayjs(date).format())
  eleventyConfig.addFilter("capitalize", (value) => capitalize(value))
  eleventyConfig.addFilter("adjust_tag_label", (tag) => {
    if (tag == site.tags.star) {
      return "❤️"
    } else if (tag == "") {
      return "All posts"
    } else {
      return "#" + tag
    }
  })
  eleventyConfig.addFilter("adjust_tag_path", (tag) => {
    if (isGallery(tag)) {
      if (tag) {
        return `/gallery/${tag}/`
      } else {
        return "/gallery/"
      }
    } else {
      if (tag) {
        return `/blog/${tag}/`
      } else {
        return "/blog/"
      }
    }
  })
  eleventyConfig.addFilter("og_image", (html) => openGraphImage(html))
  eleventyConfig.addFilter("description", getDescription)
  eleventyConfig.addFilter("strip_quotes", (content) =>
    content.replace(/"|'/gi, "")
  )
  eleventyConfig.addFilter("item_from_url", (collection, url) => {
    for (const item of collection) {
      if (item.page.url == url) {
        return item
      }
    }
  })
}
