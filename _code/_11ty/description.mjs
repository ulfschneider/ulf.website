import { getMarkdownLib } from "./markdown.mjs"

const MAX_LENGTH = 160

//Elements without readable sentences
const IGNORED_ELEMENTS =
  /<(script|noscript|style|svg|pre|figure|table|nav|h[1-6]|button|form|template|mjx-container)\b[^>]*>[\s\S]*?<\/\1>|<sup class="footnote-ref">[\s\S]*?<\/sup>|<section class="footnotes">[\s\S]*?<\/section>|<!--[\s\S]*?-->/gi

const INLINE_TAGS =
  /<\/?(a|abbr|b|cite|code|del|em|i|kbd|mark|q|s|small|span|strong|sub|sup|time|u)\b[^>]*>/gi

//The description of a page for search engines and link previews:
//the abstract, or else the beginning of the content.
//Posts that only show an image use its caption or alternative text.
//The result can be used inside of an attribute with double quotes.
export function getDescription(content, abstract) {
  if (abstract) {
    return toText(getMarkdownLib().render(abstract))
  }
  const html = content || ""
  return shorten(toText(html) || getCaption(html) || getAltText(html))
}

function getCaption(html) {
  return toText(
    html.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i)?.[1] || ""
  )
}

function getAltText(html) {
  return toText(
    html.match(/<img\b[^>]*?\salt="([^"]*[^"\s][^"]*)"/i)?.[1] || ""
  )
}

function toText(html) {
  return html
    .replace(IGNORED_ELEMENTS, " ")
    .replace(INLINE_TAGS, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/(\s|&nbsp;)+/g, " ")
    .trim()
}

function shorten(text) {
  if (text.length <= MAX_LENGTH) {
    return text
  }
  const end = text.lastIndexOf(" ", MAX_LENGTH)
  return (
    text.slice(0, end > 0 ? end : MAX_LENGTH).replace(/[\s,;:–-]+$/, "") + "…"
  )
}
