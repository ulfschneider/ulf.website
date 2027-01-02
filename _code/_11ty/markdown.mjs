import eleventySyntaxHighlightPlugin from "@11ty/eleventy-plugin-syntaxhighlight"
import boxDotLine from "box-dot-line"
import markdownItAnchor from "markdown-it-anchor"
import markdownItAttrs from "markdown-it-attrs"
import markdownItCollapsible from "markdown-it-collapsible"
import markdownItContainer from "markdown-it-container"
import markdownItCooklang from "markdown-it-cooklang"
import markdownItDeflist from "markdown-it-deflist"
import { full as markdownItEmoji } from "markdown-it-emoji"
import markdownItFenceLine from "markdown-it-fence-line"
import markdownItFitVids from "markdown-it-fitvids"
import markdownItFootnote from "markdown-it-footnote"
import markdownItMark from "markdown-it-mark"
import markdownItMathjax from "markdown-it-mathjax3"
import markdownItMermaidServer from "markdown-it-mermaid-server"
import markdownItEcharts from "markdown-it-responsive-echarts"
import markdownItRSSFriendlyGitHubAlerts from "markdown-it-rss-friendly-github-alerts"
import markdownItScrolltable from "markdown-it-scrolltable"
import markdownItTableOfContents from "markdown-it-table-of-contents"
import markdownItTrimmer from "markdown-it-trimmer"
import mermaid from "mermaid"

import prismLanguages from "../_data/prism-languages.mjs"
import echartsOptions from "./echarts-options.mjs"
import mermaidFont from "./mermaid-font.json" with { type: "json" }

let markdownLib

//Available as soon as Eleventy has set up markdown, not before
export function getMarkdownLib() {
  return markdownLib
}

export function configureMarkdown(eleventyConfig) {
  eleventyConfig.addPlugin(eleventySyntaxHighlightPlugin, {
    preAttributes: {
      // Added in 4.1.0 you can use callback functions too
      "data-language": function ({ language, content, options }) {
        return resolvePrismLanguage(language)
      }
    },
    codeAttributes: {}
  })

  eleventyConfig.amendLibrary("md", async (mdLib) => {
    markdownLib = mdLib
    mdLib.disable("code")
    mdLib.use(markdownItDeflist)
    mdLib.use(markdownItMark)
    mdLib.use(markdownItRSSFriendlyGitHubAlerts, { eleventyConfig })
    mdLib.use(markdownItAnchor)
    mdLib.use(markdownItCollapsible)
    mdLib.use(markdownItTableOfContents, {
      listType: "ol",
      includeLevel: [2, 3, 4]
    })
    mdLib.use(markdownItTrimmer)
    mdLib.use(markdownItContainer)
    mdLib.use(markdownItEmoji)
    mdLib.use(markdownItMathjax)
    mdLib.use(markdownItScrolltable, { eleventyConfig })

    // Use the font of the blog in charts. Mermaid needs the widths of the letters
    // to size the shapes. When the font files change, create the widths again:
    // npx mermaid font-table _code/_fonts/iAWriterQuattroS-Regular.woff2 --bold _code/_fonts/iAWriterQuattroS-Bold.woff2 --family "iA Writer Quattro" --ranges latin-ext -o _code/_11ty/mermaid-font.json
    mermaid.initialize({
      theme: "auto", // colors for light and dark mode
      fontFamily: '"iA Writer Quattro", sans-serif',
      fontTables: [mermaidFont],
      // The same text sizes in all charts, to calculate the layout.
      // components-content.css sets the same sizes for .mermaid
      gantt: {
        fontSize: 16,
        sectionFontSize: 16,
        axisFormat: "%b %d" // short, to not overlap
      },
      journey: { titleFontSize: "18px" },
      quadrantChart: {
        titleFontSize: 18,
        quadrantLabelFontSize: 16,
        pointLabelFontSize: 16,
        xAxisLabelFontSize: 16,
        yAxisLabelFontSize: 16
      },
      // small enough to not be scaled down
      radar: { width: 440, height: 440 },
      sankey: { nodePadding: 14 }, // space for a label per node
      xyChart: {
        titleFontSize: 18,
        legendFontSize: 16,
        xAxis: { titleFontSize: 16, labelFontSize: 16 },
        yAxis: { titleFontSize: 16, labelFontSize: 16 }
      },
      themeVariables: {
        fontSize: "16px",
        commitLabelFontSize: "16px",
        pieTitleTextSize: "18px",
        pieSectionTextSize: "16px",
        pieLegendTextSize: "16px",
        radar: { axisLabelFontSize: 16, legendFontSize: 16 }
      }
    })
    await mermaid.registerPlugins([boxDotLine])
    await mermaid.preload({})
    mdLib.use(markdownItMermaidServer, { throwOnError: true, eleventyConfig })

    mdLib.use(markdownItEcharts, { ...echartsOptions, eleventyConfig })

    mdLib.use(markdownItFootnote)
    //customizing how footnote captions appear in the text
    mdLib.renderer.rules.footnote_caption = (
      tokens,
      idx /*, options, env, slf */
    ) => {
      let n = Number(tokens[idx].meta.id + 1).toString()

      if (tokens[idx].meta.subId > 0) n += `:${tokens[idx].meta.subId}`

      return n
    }

    mdLib.use(markdownItAttrs)
    mdLib.use(markdownItFitVids, {
      eleventyConfig,
      applyStyle: " width:65ch;" // same as the Tailwind class max-w-prose
    })
    mdLib.use(markdownItCooklang, {
      cookware: {
        startWith: "+" //do not interfere with the #, which is used for tags in iA Writer
      }
    })

    // after all plugins that change the rendering of fences
    mdLib.use(markdownItFenceLine, {
      eleventyConfig,
      exclude: [""], // code blocks without a language
      padZeros: true
    })
  })

  eleventyConfig.addFilter("markdown", (content) =>
    content ? markdownLib.render(content) : ""
  )
  eleventyConfig.addFilter("markdown_inline", (content) =>
    content ? markdownLib.renderInline(content) : ""
  )
}

function resolvePrismLanguage(language) {
  if (language.startsWith("diff-")) {
    language = language.substring(5)
  } else if (language == "diff") {
    language = ""
  }
  return prismLanguages[language] || language || ""
}
