---
permalink: /
layout: default
templateEngineOverride: liquid # no markdown, see the comment below
title: Ulf Schneider
search: false
abstract: Hi, I'm Ulf Schneider, a software engineer and agile coach. Welcome to my website. Here's more [about me](/about/) if you’re interested.
topics:
  - title: Web
    urls:
      - /2020-08-21-my-approach-to-accessibility/
      - /2023-08-01-serverless/
      - /2022-09-28-jamstack-in-20-minutes/
      - /2025-02-13-light-dark-progressive-enhancement/
      - /2025-08-16-text-to-chart/
      - /2024-07-20-prerender-pages/
      - /2024-04-26-pagefind/
      - /2023-01-24-my-first-attempt-with-tailwind-css/
      - /2024-03-15-toggles-suck/
      - /2023-12-29-styling-check-boxes-and-radio-buttons/
      - /2023-01-02-size-images/
  - title: Agile
    urls:
      - /2026-06-23-why-agile-works/
      - /2023-05-17-agile-ia-presenter/
      - /2023-12-23-half-arsed-agile/
      - /2024-01-21-serious-play/
      - /2015-07-24-supersize/
      - /2017-02-26-balanced-organization/
      - /2023-06-29-the-lost-interview/
  - title: Emil's drawings
    intro: See [Emil's entire oeuvre](/gallery/emil-drawing/) in the gallery.
    urls:
      - /2025-07-28-tosbot/
      - /2021-10-22-a-smiling-unicorn-with-a-kite/
      - /2020-03-18-emil-pictured-the-coronavirus/
      - /2021-08-15-the-stripling-man/
      - /2024-07-07-fish/
      - /2024-01-18-dragon/
      - /2024-10-20-boiling-eggs/
  - title: Bike
    urls:
      - /2024-11-10-measure-your-position-on-a-bike/
      - /2024-09-14-strael-morph/
      - /2023-10-31-autumn-riding/
      - /2024-08-06-klean-kanteen/
      - /2025-09-06-remove-pedals/
      - /2025-05-17-bike-bleed/
      - /2022-02-06-how-to-change-an-inner-tube/
      - /2025-04-20-fairlight-torque/
  - title: Tools
    intro: Get a list of all tools at [tools](/blog/tool/).
    urls:
      - /tools/ia-writer-letter/
      - /tools/plex/
      - /tools/markdown-it-mermaid-server/
      - /tools/box-dot-line/
---

{%- comment -%}
Write the content of this page as HTML, Markdown is not converted here.

The page includes the most recent posts as finished HTML. If the page was
processed as Markdown, that HTML would go through Markdown a second time.
An empty line ends an HTML block in Markdown, so code blocks would lose their
indentation after the first empty line. That is why templateEngineOverride
is set to liquid in the front matter.

Each topic in the front matter can have an intro. It is optional, and can
contain Markdown:

- title: Web
  intro: Notes about [accessibility](/blog/accessibility/) and more.
  urls:
  {%- endcomment -%}

{% if collections.pinned.length > 0 %}

<div class="my-2xl">
  <h2>Pinned</h2>
  <div class="flow-xl">
  {%- include "post-list.html" posts: collections.pinned stream: false -%}
  </div>
</div>
{% endif %}

<div class="my-2xl">
<h2>Latest</h2>
<div class="flow-2xl">
{%- include "post-list.html" posts: collections.recentNotes stream: true -%}
</div>
</div>

<div class="my-2xl">
<h2>Selected posts</h2>
<p>Here is a selection of posts I want to highlight. You can find more in the <a href="/blog/">blog</a>.</p>
<div class="mt-lg">
{% include "topics.html" topics: topics %}
</div>
</div>
