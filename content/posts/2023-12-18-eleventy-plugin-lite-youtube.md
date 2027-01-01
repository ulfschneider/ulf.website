---
title: eleventy-plugin-lite-youtube
abstract: An [11ty](https://www.11ty.dev) plugin that shows YouTube videos as a preview image and loads the player only after a click. In my test, a page with a single video and hardly any other content loads 9 KB instead of 1.3 MB, and is complete after 0.4 instead of 4.5 seconds on a 4G connection.
tags: tool
---

[[toc]]

## Basic usage

With [<cite>eleventy-plugin-lite-youtube</cite>](https://www.npmjs.com/package/eleventy-plugin-lite-youtube), the URL of a video in your Markdown becomes a preview image with a play button. Put the URL on a line of its own, **with an empty line before and after it**:

```md
A talk about the web that is worth your time:

https://www.youtube.com/watch?v=UjtcCTH4K10

And the text continues.
```

The video URL is replaced by the video preview you see below. The player is loaded when you click on it:

<figure>
<iframe width="560" height="315" src="https://www.youtube.com/embed/UjtcCTH4K10" title="Of Time And The Web, by Jeremy Keith" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
<figcaption><cite>Of Time And The Web</cite>, by Jeremy Keith. See <a href="/2023-12-06-of-time-and-the-web/">my notes</a> about the talk.</figcaption>
</figure>

## How much it saves

The usual `<iframe>` from YouTube loads the complete player for every visitor, even if nobody plays the video. The plugin replaces it with the preview image and a small script, and the player follows only when somebody clicks.

I've measured the same page twice, with the `<iframe>` from YouTube and with the plugin:

|                         | YouTube `<iframe>` | With the plugin |
| ----------------------- | ------------------ | --------------- |
| **1 video:** data       | 1,281 KB           | 9 KB            |
| Requests                | 20                 | 2               |
| Everything loaded after | 4.5 s              | 0.4 s           |
| **3 videos:** data      | 1,470 KB           | 40 KB           |
| Requests                | 58                 | 4               |
| Everything loaded after | 5.1 s              | 0.5 s           |

That's 97 to 99 % less data, and the page is complete about ten times faster.

For the test, I used Chrome 159 with an empty cache and a simulated 4G connection (8.1 Mbit/s, 165 ms latency), and took the median of five runs. The page has hardly any other content, so the numbers show the cost of the videos alone. On a real page, text and images are added in both cases.

The player itself doesn't get smaller. Visitors who play a video still load it, but everybody else doesn't.

## Install

```sh
npm install eleventy-plugin-lite-youtube
```

The plugin requires Node.js 20 or later. Add it to your `eleventy.config.js`:

```js
import liteYoutube from "eleventy-plugin-lite-youtube"

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(liteYoutube)
}
```

## Captions and iframes

To add a caption, use a `<figure>`:

```html
<figure>
  https://youtu.be/UjtcCTH4K10
  <figcaption>The caption of the video</figcaption>
</figure>
```

The `<iframe>` you get from YouTube with _Share_ and _Embed_ is replaced, too. You don't have to change your existing posts.

A start time in the URL is kept, and without JavaScript, the preview image is a link to the video on YouTube. URLs within a text, and URLs in code, stay as they are.

## New in version 1.0

Since January 2027, the plugin has no dependencies any more and finds videos a lot more reliably. Before, it used the web component [<cite>lite-youtube-embed</cite>](https://github.com/paulirish/lite-youtube-embed) by Paul Irish, where the idea comes from. If you have styled the play button with CSS, see [how to upgrade](https://github.com/ulfschneider/eleventy-plugin-lite-youtube#upgrade-from-version-01).

The [changelog](https://github.com/ulfschneider/eleventy-plugin-lite-youtube/blob/main/CHANGELOG.md) lists what is new in each version.
