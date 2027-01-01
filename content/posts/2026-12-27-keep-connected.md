---
title: Let a page break not split a heading from the following text
tags:
  - code
  - css
---
While working on my [Letter template for iA Writer](/tools/ia-writer-letter/), which is typically used to create print output, one of the improvements I had in mind was to ensure a page break would not create a split between a heading and its following text content. Modern CSS has the `break-after: avoid` property to target this problem, but WebKit, which iA Writer on Apple devices renders with, ignores it. Still, there is a solution:

```css
h1, h2, h3, h4, h5, h6 {
    --keep: 4lh; /* room required below a heading */
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: avoid;
    page-break-after: avoid;
}
:is(h1, h2, h3, h4, h5, h6)::after {
    content: "";
    display: block;
    height: var(--keep);
    margin-bottom: calc(-1 * var(--keep));
}
```

Here I use `break-inside: avoid`, which WebKit honors, and create a surrounding context that lets you apply the property without adding an additional wrapper. This is how it works:

- The `::after` pseudo-element adds an empty block, 4 lines high (`--keep`), *inside the heading, below its text*. This creates our wrapping context, which works because `::after` adds a last child after the other *children* of the element. ^[[<cite>::before and ::after</cite>](https://ulfschneider.io/2021-10-25-before-and-after/)]
- `break-inside: avoid` now forbids splitting the heading from the following content because it tells the rendering engine to keep the heading's *box*, which is the heading text plus the empty 4-line block, on one page.
- The negative bottom margin pulls the following content up by the same 4 lines, so it overlaps the empty block and the layout looks as before.

Near the bottom of a page, suppose 2 lines are left. The heading text would fit, but the text plus 4 empty lines doesn't, so the engine moves the whole box to the next page. The paragraph comes after it, so it goes there too. Page breaking will check the heading box's full height, while the negative margin only controls where the next element is placed.

This code doesn't actually link the heading to its successor. It only ensures that there are 4 lines of room from the heading's position. If the next thing needs more than the space available, such as a large image, an unsplittable table row or a paragraph held back by widow and orphan rules, it can still jump to the next page and leave the heading behind.