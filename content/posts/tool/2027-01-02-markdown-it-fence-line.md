---
title: markdown-it-fence-line
abstract: A markdown-it plugin to add line numbers to code blocks, which works with any syntax highlighter. The numbers stay in place when long lines scroll, and they are left out when visitors copy the code.
tags:
  - tool
  - code
---

[[toc]]

## Example

[<cite>markdown-it-fence-line</cite>](https://www.npmjs.com/package/markdown-it-fence-line) is a [markdown-it](https://github.com/markdown-it/markdown-it) plugin to add line numbers to fenced code blocks. It makes it easy to talk about code: "look at line 6" is shorter than describing what is there. The plugin works with any syntax highlighter, like highlight.js, Prism, or Shiki, and also without one.

All line numbers on this website are made with the plugin, like the ones of this code block:

```js
/* Counts how often
   each word is used */
function countWords(text) {
  const counts = new Map()
  for (const word of text.toLowerCase().match(/\w+/g) ?? []) {
    counts.set(word, (counts.get(word) ?? 0) + 1)
  }
  return counts
}

countWords("to be or not to be")
```

## Works with any syntax highlighter

Many solutions wrap every line of code into an element of its own, to put a number in front of it. That gets difficult when a comment spans multiple lines, like the one above, because a highlighter makes it a single element. Such a solution also has to fit the highlighter.

This plugin doesn't look at the highlighted code at all. It counts the lines in the Markdown, and adds a single element in front of the code:

```html
<pre><span class="line-numbers" aria-hidden="true" data-numbers="1&#10;2"></span><code class="language-js">const a = 1
const b = 2
</code></pre>
```

All numbers are in the attribute `data-numbers`, separated by line breaks, and CSS makes them visible. This has some advantages:

- **Free choice of the highlighter**: All it takes is a `<pre>` with a `<code>` inside. I tested it with [highlight.js](https://highlightjs.org), [Prism](https://prismjs.com), and [Shiki](https://shiki.style). This website uses Prism. You can change the highlighter later, and the line numbers stay the same.
- **Only the code is copied**: The numbers are not part of the text. They don't show up in copied code or in a search index, and screen readers skip them.
- **Long lines scroll**: The numbers stay in place while the code scrolls.
- **No JavaScript in the browser**: The numbers are added when the Markdown is converted to HTML during build time.

## Install

```sh
npm install markdown-it-fence-line
```

The plugin requires Node.js 20 or later and has no dependencies.

## Use

Add the plugin after the highlighter, and after all other plugins that change how code blocks are rendered:

```js
import markdownIt from "markdown-it"
import markdownItFenceLine from "markdown-it-fence-line"

const md = markdownIt()
md.use(markdownItFenceLine)
```

The numbers also need some CSS. Load the stylesheet `line-numbers.css`, which is part of the package, in your pages. With [11ty](https://www.11ty.dev), do both in your `eleventy.config.js`:

```js
import markdownItFenceLine from "markdown-it-fence-line"

export default function (eleventyConfig) {
  eleventyConfig.amendLibrary("md", (md) => md.use(markdownItFenceLine))
  eleventyConfig.addPassthroughCopy({
    "node_modules/markdown-it-fence-line/line-numbers.css":
      "css/line-numbers.css"
  })
}
```

and add the stylesheet to your page template:

```html
<link rel="stylesheet" href="/css/line-numbers.css" />
```

You can also write the CSS yourself. This website does that, to place the numbers outside of the text, like the numbers of a list. The README explains [which rules you need](https://github.com/ulfschneider/markdown-it-fence-line#use-your-own-stylesheet).

## Choose which code has numbers

A single line has no number, because there is nothing to count. To switch off the numbers for a longer code block, write `no-line-numbers`, or the short form `nln`, after the language:

````markdown
```js nln
const a = 1
const b = 2
```
````

and get the code without numbers:

```js nln
const a = 1
const b = 2
```

## Start with another number

When you show a part of a longer file, the numbers can match the lines of that file. Write `start=` with the number of the first line after the language:

````markdown
```js start=40
function add(a, b) {
  return a + b
}
```
````

and get the code with these numbers:

```js start=40
function add(a, b) {
  return a + b
}
```

## Options

For all code blocks, there are three options. These are the default values:

```js
md.use(markdownItFenceLine, {
  exclude: [],
  minLines: 2,
  padZeros: false
})
```

- `exclude`: Languages without line numbers, like `["text", "sh"]`. An empty string stands for code blocks without a language.
- `minLines`: Code blocks with fewer lines have no numbers.
- `padZeros`: With `true`, all numbers of a code block have the same number of digits. The first one is `01` when there are ten lines or more, like in the example at the top.

The [changelog](https://github.com/ulfschneider/markdown-it-fence-line/blob/main/CHANGELOG.md) lists what is new in each version.
