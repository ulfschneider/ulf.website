---
title: box-dot-line
abstract: |
  Who calls, and where does the data go? Most diagrams leave that open, because an arrow between two boxes can mean "A calls B" or "A gives data to B". Box-dot-line (BDL) is a small notation that shows both in one diagram. The arrow shows where the data goes, and the dot shows who is calling.

  To draw the notation by hand, all you need is a pen. To write it as text, use the plugin of the same name, [<cite>box-dot-line</cite>](https://www.npmjs.com/package/box-dot-line), and [Mermaid](https://mermaid.js.org) draws the diagram for you.
tags:
  - tool
  - code
  - agile
permalink: /tools/box-dot-line/
---

[[toc]]

What does this diagram tell you?

```mermaid
figcaption An arrow from the shop to the warehouse

flowchart LR
Shop --> Warehouse
```

+++ How to write it in Mermaid syntax

<figure>

````markdown
```mermaid
flowchart LR
Shop --> Warehouse
```
````

<figcaption><code>--&gt;</code> is the arrow of a flowchart</figcaption>
</figure>

+++

Maybe the shop calls the warehouse. Or the shop gives data to the warehouse. It could be both, but it doesn't have to be: when the warehouse asks the shop for new orders every ten minutes, the warehouse is calling, and the data still flows from the shop to the warehouse.

The person who made the diagram knows what the arrow means. Everybody else has to guess, and two people can look at the same diagram, agree on it, and have different systems in mind.

## Two questions, two signs

Who calls, and where does the data go? These are two questions, so they need two signs:

- The **arrow** shows where the data goes.
- The **dot** shows who is calling.

This is the warehouse that asks for new orders:

```mermaid
figcaption The warehouse calls the shop to get new orders
alt The dot is at the warehouse, the arrow points to the warehouse

box-dot-line
Shop ->* Warehouse : new orders
```

+++ How to write it in Mermaid syntax

<figure>

````markdown
```mermaid
box-dot-line
Shop ->* Warehouse : new orders
```
````

<figcaption><code>-&gt;*</code> puts the dot at the warehouse</figcaption>
</figure>

+++

And this is the shop that sends them:

```mermaid
figcaption The shop calls the warehouse to hand over new orders
alt The dot is at the shop, the arrow points to the warehouse

box-dot-line
Shop *-> Warehouse : new orders
```

+++ How to write it in Mermaid syntax

<figure>

````markdown
```mermaid
box-dot-line
Shop *-> Warehouse : new orders
```
````

<figcaption><code>*-&gt;</code> puts the dot at the shop</figcaption>
</figure>

+++

The data takes the same way in both diagrams, but these are two different systems. In the first one, the shop doesn't need to know that there is a warehouse. In the second one, it does, and it has to deal with a warehouse that doesn't answer.

## Made for the whiteboard

I described this notation in 2011 as [<cite>The Box-Bullet-Line</cite>](/2011-04-14-box-bullet-line/). It came from drawing by hand, and that is still the test for every sign in it: a box, a line, an arrow, and a dot. You need a pen, and no software and no template.

That matters because the important conversations about a system often happen in front of a whiteboard. A notation that is too slow to draw will not be used there.

## Made for everybody in the room

Every type of diagram has to solve the same problem: it has to help people understand each other. A diagram that only developers can read doesn't do that, because the people who know the business can't tell you that it is wrong.

Boxes and lines are familiar to everybody. To start, the dot is the only thing to explain, and one sentence is enough: _the dot is at the one who calls_. From there, a product owner, a tester, and a developer can talk about the same picture.

## Say only what you know

You don't have to know everything to start. In the beginning, it's enough to see what belongs together:

```mermaid
figcaption The parts that depend on each other
alt Shop, billing, bank, and warehouse, connected by plain lines

box-dot-line
Shop -- Billing
Billing -- Bank
Shop -- Warehouse
```

+++ How to write it in Mermaid syntax

<figure>

````markdown
```mermaid
box-dot-line
Shop -- Billing
Billing -- Bank
Shop -- Warehouse
```
````

<figcaption><code>--</code> is a plain line</figcaption>
</figure>

+++

Then you find out where the data goes:

```mermaid
figcaption The data that flows between them
alt The same boxes, with arrows and the names of the data

box-dot-line
Shop -> Billing : order
Billing <-> Bank : payment
Shop -> Warehouse : new orders
```

+++ How to write it in Mermaid syntax

<figure>

````markdown
```mermaid
box-dot-line
Shop -> Billing : order
Billing <-> Bank : payment
Shop -> Warehouse : new orders
```
````

<figcaption>Arrows, and the names of the data after the colon</figcaption>
</figure>

+++

And finally, who is calling, and in which order:

```mermaid
figcaption The callers, and the order of the calls
alt The same boxes, with dots for the callers and numbers for the order

box-dot-line
1: Shop *-> Billing : order
2: Billing *<-> Bank : payment
3: Shop ->* Warehouse : new orders
```

+++ How to write it in Mermaid syntax

<figure>

````markdown
```mermaid
box-dot-line
1: Shop *-> Billing : order
2: Billing *<-> Bank : payment
3: Shop ->* Warehouse : new orders
```
````

<figcaption>Dots for the callers, and numbers for the order</figcaption>
</figure>

+++

## Which data comes first?

Often, data flows in both directions during a single call. In 2011, I left open which data comes first: does the caller send something and get a response, or does it read something and then write back? Now there is a sign for it. The **double arrow** marks the data that flows first.

Here, billing sends the payment, and then gets the confirmation from the bank:

```mermaid
figcaption Billing calls the bank, sends data first, and then receives data
alt The dot is at billing, and the double arrow points to the bank

box-dot-line
Billing *<->> Bank : payment
```

+++ How to write it in Mermaid syntax

<figure>

````markdown
```mermaid
box-dot-line
Billing *<->> Bank : payment
```
````

<figcaption><code>&lt;-&gt;&gt;</code> points the double arrow to the bank</figcaption>
</figure>

+++

And here, the shop first reads what is in stock, and then sends its reservation to the warehouse:

```mermaid
figcaption The shop calls the warehouse, receives data first, and then sends data
alt The dot is at the shop, and the double arrow points to the shop

box-dot-line
Shop *<<-> Warehouse : stock
```

+++ How to write it in Mermaid syntax

<figure>

````markdown
```mermaid
box-dot-line
Shop *<<-> Warehouse : stock
```
````

<figcaption><code>&lt;&lt;-&gt;</code> points the double arrow to the shop</figcaption>
</figure>

+++

As text, these are `Billing *<->> Bank : payment` and `Shop *<<-> Warehouse : stock`.

The double arrow is only needed when the order matters. An arrow with a single head at both ends still says that data flows in both directions, and leaves the order open.

## From the whiteboard into text

What you draw on a whiteboard is gone when somebody cleans it. That's why [<cite>box-dot-line</cite>](https://www.npmjs.com/package/box-dot-line) is now a plugin for Mermaid, which has become a standard for creating charts from text. This diagram uses the complete notation, with labels, numbers, and boxes within boxes:

```mermaid
figcaption An online shop, and the systems it works with
alt The online shop contains a cart and a checkout. The cart calls the checkout with an order. The checkout calls the warehouse, receives the stock first, and then sends data. It calls the bank, sends the payment first, and then receives data. The reporting calls the online shop to get the sales. The warehouse and the supplier are connected by a plain line.

box-dot-line TB
shop["Online shop"] {
  1: Cart *-> Checkout : order
}
2: Checkout *<<-> Warehouse : stock
3: Checkout *<->> Bank : payment
4: shop ->* Reporting : sales
Warehouse -- Supplier
```

+++ How to write it in Mermaid syntax

<figure>

````markdown
```mermaid
box-dot-line TB
shop["Online shop"] {
  1: Cart *-> Checkout : order
}
2: Checkout *<<-> Warehouse : stock
3: Checkout *<->> Bank : payment
4: shop ->* Reporting : sales
Warehouse -- Supplier
```
````

<figcaption><code>{…}</code> puts boxes into another box, and <code>["…"]</code> shows a text instead of the name</figcaption>
</figure>

+++

The text is nearly a drawing itself: `*` is the dot, and `->` is the arrow. Instead of `box-dot-line`, you can also start with the short form `bdl`.

Building on Mermaid brings all the advantages I described in [<cite>Text-to-Chart</cite>](/2025-08-16-text-to-chart/). The diagram lives next to the code or the documentation, it has a history in Git, it follows the theme of your website, and an AI agent can read and change it. And if you use Mermaid already, there is no new tool to learn, only a few signs.

## As a presentation

If you prefer slides, this presentation is another way into the topic. It leads through the same ideas step by step, from the arrow that leaves everybody guessing to a complete diagram. You can also use it to explain box-dot-line to somebody else, for example to your team.

I made the slides with [<cite>iA Presenter</cite>](/2023-12-28-ia-presenter/) and my theme [<cite>Plex</cite>](/tools/plex/).

<figure>
<iframe src="/assets/box-dot-line/" width="960" height="540" title="Presentation: box-dot-line" loading="lazy" allow="fullscreen" allowfullscreen></iframe>
<figcaption>Click or tap the arrows on the slides to move through them, or <a href="/assets/box-dot-line/">open the presentation in the full window</a>.</figcaption>
</figure>

## What it is not for

BDL shows how the parts of a system work together. It doesn't show decisions, states, or long conversations between systems. Mermaid has flowcharts, state diagrams, and sequence diagrams for that.

And as it is a plugin, it has to be installed. Websites with a built-in Mermaid, like GitHub, can't draw it.

## Try it

Take a pen, and draw the system you are working on. Put the dots in. My guess is that there will be at least one line where you have to ask somebody who is calling.

To write it as text, install [<cite>box-dot-line</cite>](https://www.npmjs.com/package/box-dot-line) from npm. You can use it wherever you can add a plugin to Mermaid. One example is [<cite>markdown-it-mermaid-server</cite>](/tools/markdown-it-mermaid-server/), which draws the charts while a static website is being built. The diagrams on this page are made that way. The [documentation](https://github.com/ulfschneider/box-dot-line) is on GitHub.
