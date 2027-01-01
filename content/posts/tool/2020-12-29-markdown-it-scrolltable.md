---
title: markdown-it-scrolltable
abstract: A markdown-it plugin that keeps wide tables readable on a phone. Visitors can scroll them sideways, with a finger or the keyboard, while the rest of the page stays in place.
tags: 
  - tool
  - code
---

[[toc]]

## Example

[<cite>markdown-it-scrolltable</cite>](https://www.npmjs.com/package/markdown-it-scrolltable) is a [markdown-it](https://github.com/markdown-it/markdown-it) plugin to wrap any `<table>` into a `<div>` for horizontal scrolling on narrow screens. Without it, a wide table makes the whole page too wide on a phone. With it, only the table scrolls.

The following Markdown table

```md
Column | Column
------ | ------
Cell   | Cell
```

will become

```html
<div class="scroll-table" style="overflow-x:auto;" tabindex="0">
  <table>
    <thead>
      <tr>
        <th>Column</th>
        <th>Column</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Cell</td>
        <td>Cell</td>
      </tr>
    </tbody>
  </table>
</div>
```

HTML tables inside of your Markdown are wrapped in the same way, and their HTML stays as it is. Of nested tables, only the outer one is wrapped.

## Install

```sh
npm install markdown-it-scrolltable
```

The plugin requires Node.js 20 or later and has no dependencies.

## Use

```js
import markdownIt from "markdown-it"
import markdownItScrolltable from "markdown-it-scrolltable"

const md = markdownIt({ html: true })
md.use(markdownItScrolltable)
```

With [11ty](https://www.11ty.dev), add it to the Markdown library in your `eleventy.config.js`:

```js
import markdownItScrolltable from "markdown-it-scrolltable"

export default function (eleventyConfig) {
  eleventyConfig.amendLibrary("md", (md) => md.use(markdownItScrolltable))
}
```

## Scroll with the keyboard

Because of `tabindex="0"`, visitors can reach a table with the Tab key and scroll it with the arrow keys. The downside is that the Tab key stops at every table, also when the table fits on the screen. If your tables are always narrow, switch it off:

```js
md.use(markdownItScrolltable, { tabindex: false })
```

The [changelog](https://github.com/ulfschneider/markdown-it-scrolltable/blob/main/CHANGELOG.md) lists what is new in each version.
