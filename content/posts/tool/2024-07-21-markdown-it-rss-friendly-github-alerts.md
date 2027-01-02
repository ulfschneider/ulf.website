---
title: markdown-it-rss-friendly-github-alerts
abstract: A markdown-it plugin for alerts like on GitHub, which highlight a note, a tip, or a warning in your text. They also look good in RSS readers, where the CSS of your website is missing.
tags:
  - tool
  - code
---

[[toc]]

## Example

[<cite>markdown-it-rss-friendly-github-alerts</cite>](https://www.npmjs.com/package/markdown-it-rss-friendly-github-alerts) is a [markdown-it](https://github.com/markdown-it/markdown-it) plugin for [alerts like on GitHub](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#alerts). An alert is a quote that starts with a marker.

The credit goes to [Anthony Fu](https://antfu.me). He made the original plugin, [<cite>markdown-it-github-alerts</cite>](https://github.com/antfu/markdown-it-github-alerts), and [wrote about it](https://antfu.me/posts/github-alerts). Mine is a fork that builds on his work, and adapts the alerts for RSS readers.

The following Markdown

```markdown
> [!TIP]
> Optional information to help a user be more successful.
```

will become

> [!TIP]
> Optional information to help a user be more successful.

There are four more markers:

> [!NOTE]
> Highlights information that users should take into account, even when skimming.

> [!IMPORTANT]
> Crucial information necessary for users to succeed.

> [!WARNING]
> Critical content demanding immediate user attention due to potential risks.

> [!CAUTION]
> Negative potential consequences of an action.

All alerts on this website are made with the plugin.

## Made for RSS readers, too

Anthony's plugin, which I describe in [<cite>Markdown GitHub-style alerts</cite>](/2023-12-02-github-alerts/), works well for a web page. But in an RSS reader, the CSS of the website is missing, and an alert is hard to recognize. Therefore my version does a few things differently:

- **An alert is a quote**: It is a `<blockquote>` instead of a `<div>`. RSS readers know how to show a quote.
- **Space between the icon and the title**: It is part of the HTML, and needs no CSS.
- **The icon has the color of the text**: It stays readable when the RSS reader has a dark background.

This is the resulting HTML, with a shortened icon:

```html
<blockquote class="markdown-alert markdown-alert-tip">
  <p class="markdown-alert-title" style="display: flex; align-items: center;">
    <svg>…</svg>&nbsp;<span>Tip</span>
  </p>
  <p>Optional information to help a user be more successful.</p>
</blockquote>
```

If your content is only shown on your website, and you want the same HTML as on GitHub, use [Anthony's original](https://github.com/antfu/markdown-it-github-alerts).

## New in version 1.0 (January 2027)

- The plugin works with all versions of markdown-it from 13 on.
- A title can contain Markdown.
- HTML in a title is only allowed when it is allowed in markdown-it. Before, a title could bring a script into the page. Update the plugin if other people can write Markdown for your website.
- An alert can contain quotes and other alerts.

The [changelog](https://github.com/ulfschneider/markdown-it-rss-friendly-github-alerts/blob/main/CHANGELOG.md) has the details, and the README explains [how to upgrade](https://github.com/ulfschneider/markdown-it-rss-friendly-github-alerts#upgrade-from-version-01).

## Install

```sh
npm install markdown-it-rss-friendly-github-alerts
```

The plugin requires Node.js 20 or later. It has no dependencies, except for markdown-it itself as a peer dependency.

## Use

```js
import markdownIt from "markdown-it"
import markdownItGitHubAlerts from "markdown-it-rss-friendly-github-alerts"

const md = markdownIt()
md.use(markdownItGitHubAlerts)
```

With [11ty](https://www.11ty.dev), add the plugin to the Markdown library in your `eleventy.config.js`:

```js
import markdownItGitHubAlerts from "markdown-it-rss-friendly-github-alerts"

export default function (eleventyConfig) {
  eleventyConfig.amendLibrary("md", (md) => md.use(markdownItGitHubAlerts))
}
```

Without CSS, an alert looks like a quote with an icon and a title. The package also has [stylesheets with the look of GitHub](https://github.com/ulfschneider/markdown-it-rss-friendly-github-alerts#style-the-alerts).

## Use your own title

Write the title after the marker:

```markdown
> [!NOTE] Read **this** first
> The title replaces the word Note.
```

and get:

> [!NOTE] Read **this** first
> The title replaces the word Note.

GitHub doesn't support titles. There, such a quote stays a normal quote.

To change the titles of all alerts, for example to the language of your website, use the option `titles`:

```js
md.use(markdownItGitHubAlerts, {
  titles: { note: "Hinweis", tip: "Tipp" }
})
```

Visit the [plugin page](https://www.npmjs.com/package/markdown-it-rss-friendly-github-alerts) to learn about all options.
