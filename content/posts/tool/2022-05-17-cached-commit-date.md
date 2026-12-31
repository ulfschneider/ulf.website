---
title: cached-commit-date
abstract: Show your readers when a post was last modified, without maintaining the date by hand. If the files of your website are in a git repository, this package gets the date of the latest commit for each of them, fast enough to do it for all pages in every build. An example for how to use it with 11ty is included in this document.
tags:
  - tool
  - code
---

[<cite>cached-commit-date</cite>](https://www.npmjs.com/package/cached-commit-date) is an npm package to get the date of the latest git commit of a file. This is useful for websites that are built from files in a git repository, for example with [11ty](https://www.11ty.dev), to show when a post was modified. I'm using it for this website, too.

**New in version 1.0 (December 2026):** Getting the dates of many files is much faster, because the package reads the dates of all files in one go, instead of asking git for each file. For the more than 700 pages of this website, that takes less than a second instead of about a minute.

Install the package:

```sh
npm install cached-commit-date
```

Hand over the path of a file to get its date:

```js
import { commitDate } from "cached-commit-date"

const date = commitDate("./2020-07-04-learn-eleventy-from-scratch.md")
// a date, like 2021-05-23T10:01:41.000Z
```

You get `null` if the file doesn't exist or is not under git control.

## Use with 11ty

To have a modification date for all pages, add it to the file `eleventyComputed.js` in your [global data folder](https://www.11ty.dev/docs/data-global/):

```js
import { commitDate } from "cached-commit-date"

export default {
  modifiedDate: (data) => commitDate(data.page.inputPath) ?? data.page.date
}
```

Pages that are not committed yet get the date of the page.

## Clear the cache

The dates are read once and then kept. If your program keeps running while you commit changes, like the development server of 11ty, clear the cache to get the new dates. For 11ty, do this before each build, in your `eleventy.config.js`:

```js
import { clearCache } from "cached-commit-date"

export default function (eleventyConfig) {
  eleventyConfig.on("eleventy.before", () => clearCache())
}
```
