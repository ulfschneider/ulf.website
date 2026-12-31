---
title: markdown-it-mermaid-server
abstract: A markdown-it plugin to render [Mermaid](https://mermaid.js.org) charts on the server, well suited for static site generators. See [<cite>Text-to-Chart</cite>](/2025-08-16-text-to-chart/) for examples and how to style the charts.
tags: 
  - tool
  - code
---
[<cite>markdown-it-mermaid-server</cite>](https://www.npmjs.com/package/markdown-it-mermaid-server) is a markdown-it plugin that generates Mermaid diagrams on the server and references them as inline SVG images in the Markdown-rendered HTML documents. The approach eliminates the need for Mermaid code on the browser client.

Enclose the Mermaid chart definition in a fenced code block, introduced by the `mermaid` keyword, like this:

~~~markdown
```mermaid
figcaption A decision with two options

flowchart LR
A(["Start"]) --> B{"Decision"}
B --> C["Option A"] & D["Option B"]
```
~~~

and get the resulting chart:

```mermaid
figcaption A decision with two options

flowchart LR
A(["Start"]) --> B{"Decision"}
B --> C["Option A"] & D["Option B"]
```

## Well suited for static site generators

A static site generator, like [11ty](https://www.11ty.dev), turns your Markdown into finished HTML pages during the build. The plugin fits right into that step: _on the server_ means the charts are drawn while your site is being built, on your own computer or on the build server of your hosting provider. No server is needed once the site is published.

- **Nothing to load for your readers**: The charts are part of the HTML page as SVG. They show up together with the text, even when JavaScript is turned off.
- **Simple builds**: The plugin runs in Node.js and doesn't need a browser to draw the charts. There is nothing to set up on the build server besides the npm packages.
- **Fast builds**: Charts with an identical definition are rendered only once.
- **Charts stay with the text**: The chart definition lives in your Markdown file, under version control. Change the text, build the site, and the chart is up to date.

## Use with 11ty

Install the plugin together with Mermaid:

```sh
npm install markdown-it-mermaid-server mermaid
```

Then add it to the Markdown library in your `eleventy.config.js`:

```js
import markdownItMermaidServer from "markdown-it-mermaid-server"

export default function (eleventyConfig) {
  eleventyConfig.amendLibrary("md", (md) =>
    md.use(markdownItMermaidServer, { throwOnError: true })
  )
}
```

With `throwOnError: true`, a chart with an error stops the build, so you notice it before the page is published.

The plugin works the same way with any other static site generator that uses markdown-it and runs on Node.js. All charts on this website are made like this during the build with 11ty.
