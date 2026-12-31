---
title: mermaid-cli-batch
abstract: A command-line tool to transform multiple [Mermaid](https://mermaid.js.org) charts in one pass into SVG and PNG images.
tags:
  - tool
  - code
---

[<cite>mermaid-cli-batch</cite>](https://www.npmjs.com/package/mermaid-cli-batch) is a command-line tool to transform multiple [Mermaid](https://mermaid.js.org) chart definition files in one pass into SVG images, and PNG images if you like.

**New in version 1.0 (December 2026):** The setup is a lot simpler, and rendering is much faster. The tool uses Mermaid 13 as a peer dependency and renders the charts without a browser. You don't have to install Playwright and Chromium any more, and you can update Mermaid independently of the tool.

Install the tool together with Mermaid:

```sh
npm install mermaid-cli-batch mermaid
```

Write each chart into its own text file. To convert all `.mmd` files of a folder to SVG images, run the command:

```sh
npx mermaid-cli-batch --input "charts/*.mmd"
```

Add `--screenshot` to get PNG images, too, and `--output` to write the images into another folder:

```sh
npx mermaid-cli-batch --input "charts/*.mmd" --output images --screenshot
```

To use the same theme for all charts, put the Mermaid configuration into a file, for example `mermaid.json`:

```json
{
  "theme": "forest"
}
```

and hand it over with `--config`:

```sh
npx mermaid-cli-batch --input "charts/*.mmd" --config mermaid.json
```

List all options by issuing the command:

```sh
npx mermaid-cli-batch --help
```

If you want to render charts as part of your Markdown, have a look at [<cite>markdown-it-mermaid-server</cite>](/tools/markdown-it-mermaid-server/).
