---
title: markdown-it-fitvids
abstract: A markdown-it plugin to make embedded videos responsive. They shrink to fit on a phone and keep their proportions, without any JavaScript in the browser.
tags:
  - tool
  - code
---

[[toc]]

## Example

[<cite>markdown-it-fitvids</cite>](https://www.npmjs.com/package/markdown-it-fitvids) is a [markdown-it](https://github.com/markdown-it/markdown-it) plugin to make iframes and videos responsive. Videos that you embed, for example from YouTube or Vimeo, come with a fixed width and height. On a phone they are wider than the screen. With the plugin, they shrink to fit, and keep their proportions.

The following HTML in your Markdown

```html
<iframe src="https://player.vimeo.com/video/304626830" width="600" height="338"></iframe>
```

will become

```html
<iframe style="aspect-ratio:600/338; max-width:100%; height:auto;" src="https://player.vimeo.com/video/304626830" width="600" height="338"></iframe>
```

The idea goes back to [FitVids.js](http://fitvidsjs.com), and the [simpler solution](https://daverupert.com/2023/10/fitvids-has-a-web-component-now/) that is possible with the CSS property `aspect-ratio`. I'm using the plugin for the videos on this website, too.

## Every video keeps its shape

These are three real videos with different proportions. Make the window of your browser narrow, or turn your phone, to see how they adapt.

Most videos have the shape 16:9:

<figure>
<iframe src="https://player.vimeo.com/video/304626830" width="640" height="360" title="Dieter Rams' 10 Principles of Good Design" loading="lazy" allow="fullscreen" allowfullscreen></iframe>
<figcaption><a href="https://vimeo.com/304626830"><cite>Dieter Rams' 10 Principles of Good Design</cite></a> by Film First</figcaption>
</figure>

Old films are often 4:3:

<figure>
<iframe src="https://archive.org/embed/DuckandC1951" width="640" height="480" title="Duck and Cover, a film from 1951" loading="lazy" allow="fullscreen" allowfullscreen></iframe>
<figcaption><a href="https://archive.org/details/DuckandC1951"><cite>Duck and Cover</cite></a>, a film from 1951, in the public domain</figcaption>
</figure>

And videos made for the phone are higher than wide:

<figure class="max-w-[20rem]">
<iframe src="https://archive.org/embed/Vertical-Macro-Bass-Fretboard-4K" width="360" height="640" title="Hands on a bass guitar fretboard" loading="lazy" allow="fullscreen" allowfullscreen></iframe>
<figcaption><a href="https://archive.org/details/Vertical-Macro-Bass-Fretboard-4K"><cite>Hands on Bass Guitar Fretboard</cite></a> by Mostafa Meraji, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></figcaption>
</figure>

## Why not only CSS?

If all your videos have the same shape, you don't need a plugin. A rule in your stylesheet is enough:

```css
iframe {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
}
```

But this rule gives the same shape to every iframe. An old film gets black bars at the sides, and a portrait video gets tiny.

The right shape is in the `width` and `height` of each iframe. Browsers use them for images and videos, but not for iframes. The plugin reads them while your Markdown is converted, and writes them into the `style` attribute.

## Small and without dependencies

The plugin is a single package of less than 20 KB, and installs nothing else. Earlier versions needed [cheerio](https://cheerio.js.org) to read the HTML, which brought 22 more packages with it:

| | Version 0.2 | Since version 1.0 |
| --- | --- | --- |
| Installed packages | 24 | 1 |
| Files | 1216 | 5 |
| Size | 6.1 MB | less than 20 KB |

That means faster installs, and no updates or security warnings because of packages I never chose myself.

## Install

```sh
npm install markdown-it-fitvids
```

The plugin requires Node.js 20 or later.

## Use

```js
import markdownIt from "markdown-it"
import markdownItFitVids from "markdown-it-fitvids"

const md = markdownIt({ html: true })
md.use(markdownItFitVids)
```

The setting `html: true` belongs to markdown-it, and allows HTML in your Markdown. Without it, there are no iframes and videos.

With [11ty](https://www.11ty.dev), add the plugin to the Markdown library in your `eleventy.config.js`:

```js
import markdownItFitVids from "markdown-it-fitvids"

export default function (eleventyConfig) {
  eleventyConfig.amendLibrary("md", (md) => md.use(markdownItFitVids))
}
```

## Which elements are changed

The plugin has to know the proportions. Therefore it only changes elements with a number for both `width` and `height`, or with an `aspect-ratio` in the `style` attribute. Something like `width="100%"` is not enough. All other HTML in your Markdown stays as it is.

## Let videos grow

By default, a video gets smaller on a narrow screen, but never larger than its `width`. To always use the full width that is available, add:

```js
md.use(markdownItFitVids, { applyStyle: "width:100%;" })
```

## Your own video files

The plugin also changes `<video>` elements, for videos that are on your own website. Give them a preview image with the attribute `poster`:

```html
<video src="/videos/ride.mp4" poster="/videos/ride.jpg" width="480" height="848" controls></video>
```

- **Without a `poster`, the video can be blank** until somebody starts it. Every browser decides for itself what to show. Some load the first frame, others, like Safari on the iPhone, often show nothing, to save data.
- **The `poster` belongs to the `<video>`.** If you use `<source>` elements inside of it, don't put it there, because browsers ignore it.
- **Use an image with the same proportions as the video.** Otherwise there are empty areas next to it. A JPG in the size of the video is enough.
- **Set `width` and `height`.** With them, the plugin can set the aspect ratio, and the browser keeps the space free. The text below doesn't jump when the image or the video is loaded.

The plugin doesn't create the image, and leaves the `poster` as it is. Embedded videos, like those from YouTube and Vimeo, bring their own preview image.

I made the mistake with the `<source>` myself, in [<cite>Riding with the RMC</cite>](/2025-09-18-riding-with-the-rmc/). Now the video there has its preview image.

Visit the [plugin page](https://www.npmjs.com/package/markdown-it-fitvids) to learn about all options, and how to use your own CSS.
