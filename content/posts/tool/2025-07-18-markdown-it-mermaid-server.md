---
title: markdown-it-mermaid-server
abstract: A markdown-it plugin to render [Mermaid](https://mermaid.js.org) charts on the server, well suited for static site generators. Read [<cite>Text-to-Chart</cite>](/2025-08-16-text-to-chart/) for the idea behind creating charts from text.
tags: 
  - tool
  - code
---

[[toc]]

## Example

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

## Gallery

Mermaid 13 comes with many diagram types, and the plugin supports all of them. This is an example of each one. Open the details below a chart to see how it is written.

The gallery also contains one guest: [box-dot-line](#box-dot-line) is not part of Mermaid, but a plugin I made for it.

### Processes and workflows

#### Flowchart

```mermaid
figcaption From a shopping list to dinner

flowchart LR
  list(["Shopping list"]) --> home{"All at home?"}
  home -- Yes --> cook["Cook"]
  home -- No --> shop["Go shopping"]
  shop --> cook
  cook --> eat(["Eat"])
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
flowchart LR
  list(["Shopping list"]) --> home{"All at home?"}
  home -- Yes --> cook["Cook"]
  home -- No --> shop["Go shopping"]
  shop --> cook
  cook --> eat(["Eat"])
```
````

+++

#### Swimlane diagram

```mermaid
figcaption Who does what in a pizzeria

swimlane LR
  subgraph Guest
    order[Order pizza]
    eat[Eat]
  end
  subgraph Waiter
    note[Write it down]
    serve[Serve]
  end
  subgraph Kitchen
    bake[Bake]
  end
  order --> note --> bake --> serve --> eat
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
swimlane LR
  subgraph Guest
    order[Order pizza]
    eat[Eat]
  end
  subgraph Waiter
    note[Write it down]
    serve[Serve]
  end
  subgraph Kitchen
    bake[Bake]
  end
  order --> note --> bake --> serve --> eat
```
````

+++

#### Agentflow

```mermaid
figcaption An agent that reviews code

agentflow LR
  flow reviewer["Review agent"]
    changes["Changes"]@{ shape: input }
    analyse["Analyse"]@{ shape: task }
    lint["run_linter"]@{ shape: tool }
    ok["Clean?"]@{ shape: decision }
    changes --> analyse --> lint --> ok
  end
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
agentflow LR
  flow reviewer["Review agent"]
    changes["Changes"]@{ shape: input }
    analyse["Analyse"]@{ shape: task }
    lint["run_linter"]@{ shape: tool }
    ok["Clean?"]@{ shape: decision }
    changes --> analyse --> lint --> ok
  end
```
````

+++

#### User journey

```mermaid
figcaption A day at the beach and how it feels

journey
  title A day at the beach
  section Morning
    Pack the car: 2: Parents
    Drive: 3: Parents, Kids
  section Afternoon
    Swim: 5: Parents, Kids
    Build a sandcastle: 5: Kids
  section Evening
    Clean the car: 1: Parents
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
journey
  title A day at the beach
  section Morning
    Pack the car: 2: Parents
    Drive: 3: Parents, Kids
  section Afternoon
    Swim: 5: Parents, Kids
    Build a sandcastle: 5: Kids
  section Evening
    Clean the car: 1: Parents
```
````

+++

#### Event modeling

```mermaid
figcaption The story of an order

eventmodeling

tf 01 ui Shop
tf 02 cmd AddItem
tf 03 evt ItemAdded
tf 04 rmo Cart ->> 03
tf 05 ui Checkout
tf 06 cmd PlaceOrder
tf 07 evt OrderPlaced
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
eventmodeling

tf 01 ui Shop
tf 02 cmd AddItem
tf 03 evt ItemAdded
tf 04 rmo Cart ->> 03
tf 05 ui Checkout
tf 06 cmd PlaceOrder
tf 07 evt OrderPlaced
```
````

+++

### Software and systems

#### Sequence diagram

```mermaid
figcaption A browser asks for a page

sequenceDiagram
  participant B as Browser
  participant S as Server
  participant C as Cache
  B->>+S: Get page
  S->>+C: Look up page
  C-->>-S: Not found
  S->>S: Render page
  S-->>-B: Page
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  participant C as Cache
  B->>+S: Get page
  S->>+C: Look up page
  C-->>-S: Not found
  S->>S: Render page
  S-->>-B: Page
```
````

+++

#### ZenUML

```mermaid
figcaption A sequence diagram that is written like code

zenuml
  title Borrow a book
  Reader->Library.borrow(book) {
    Shelf.find(book)
    if(available) {
      return book
    }
  }
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
zenuml
  title Borrow a book
  Reader->Library.borrow(book) {
    Shelf.find(book)
    if(available) {
      return book
    }
  }
```
````

+++

#### Class diagram

```mermaid
figcaption Animals and what they can do

classDiagram
  Animal <|-- Duck
  Animal <|-- Fish
  class Animal {
    +int age
    +eat()
  }
  class Duck {
    +String beakColor
    +quack()
  }
  class Fish {
    +int length
    +swim()
  }
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
classDiagram
  Animal <|-- Duck
  Animal <|-- Fish
  class Animal {
    +int age
    +eat()
  }
  class Duck {
    +String beakColor
    +quack()
  }
  class Fish {
    +int length
    +swim()
  }
```
````

+++

#### State diagram

```mermaid
figcaption The states of a blog post

stateDiagram-v2
  direction LR
  [*] --> Draft
  Draft --> Review
  Review --> Draft: needs work
  Review --> Published
  Published --> [*]
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
stateDiagram-v2
  direction LR
  [*] --> Draft
  Draft --> Review
  Review --> Draft: needs work
  Review --> Published
  Published --> [*]
```
````

+++

#### Entity relationship diagram

```mermaid
figcaption Customers and their orders

erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ ITEM : contains
  CUSTOMER {
    string id
    string name
  }
  ORDER {
    string id
    date created
  }
  ITEM {
    string product
    int quantity
  }
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ ITEM : contains
  CUSTOMER {
    string id
    string name
  }
  ORDER {
    string id
    date created
  }
  ITEM {
    string product
    int quantity
  }
```
````

+++

#### Use case diagram

```mermaid
figcaption What readers and authors do with a blog

usecase-beta
actor Reader("Reader")
actor Author("Author")
Read("Read a post")
Search("Search")
Write("Write a post")
Reader --> Read
Reader --> Search
Author --> Search
Author --> Write
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
usecase-beta
actor Reader("Reader")
actor Author("Author")
Read("Read a post")
Search("Search")
Write("Write a post")
Reader --> Read
Reader --> Search
Author --> Search
Author --> Write
```
````

+++

#### Requirement diagram

```mermaid
figcaption A requirement for a bike, and the part that fulfills it

requirementDiagram

  requirement safe_stop {
    id: 1
    text: Riders can stop safely.
    risk: high
    verifymethod: test
  }

  performanceRequirement distance {
    id: 1.1
    text: Stop within 4 m.
    risk: medium
    verifymethod: demonstration
  }

  element brake {
    type: hardware
  }

  safe_stop - contains -> distance
  brake - satisfies -> distance
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
requirementDiagram

  requirement safe_stop {
    id: 1
    text: Riders can stop safely.
    risk: high
    verifymethod: test
  }

  performanceRequirement distance {
    id: 1.1
    text: Stop within 4 m.
    risk: medium
    verifymethod: demonstration
  }

  element brake {
    type: hardware
  }

  safe_stop - contains -> distance
  brake - satisfies -> distance
```
````

+++

#### C4 diagram

```mermaid
figcaption The context of a web shop

C4Context
  title Web shop
  Person(customer, "Customer", "Buys things")
  System(shop, "Web shop", "Takes orders")
  System_Ext(bank, "Bank", "Handles payments")
  Rel(customer, shop, "Orders")
  Rel(shop, bank, "Pays")
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
C4Context
  title Web shop
  Person(customer, "Customer", "Buys things")
  System(shop, "Web shop", "Takes orders")
  System_Ext(bank, "Bank", "Handles payments")
  Rel(customer, shop, "Orders")
  Rel(shop, bank, "Pays")
```
````

+++

#### Architecture diagram

```mermaid
figcaption A small web application

architecture-beta
  group app(cloud)[Application]

  service web(internet)[Web]
  service server(server)[Server] in app
  service db(database)[Database] in app
  service files(disk)[Files] in app

  web:R -- L:server
  server:R -- L:db
  server:B -- T:files
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
architecture-beta
  group app(cloud)[Application]

  service web(internet)[Web]
  service server(server)[Server] in app
  service db(database)[Database] in app
  service files(disk)[Files] in app

  web:R -- L:server
  server:R -- L:db
  server:B -- T:files
```
````

+++

#### Block diagram

```mermaid
figcaption The layers of an application

block-beta
  columns 3
  browser["Browser"]:3
  api["API"] auth["Login"] search["Search"]
  db[("Database")]:3
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
block-beta
  columns 3
  browser["Browser"]:3
  api["API"] auth["Login"] search["Search"]
  db[("Database")]:3
```
````

+++

#### Packet diagram

```mermaid
figcaption A UDP packet

packet
0-15: "Source Port"
16-31: "Destination Port"
32-47: "Length"
48-63: "Checksum"
64-95: "Data"
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
packet
0-15: "Source Port"
16-31: "Destination Port"
32-47: "Length"
48-63: "Checksum"
64-95: "Data"
```
````

+++

#### Git graph

```mermaid
figcaption A feature branch and its way back

gitGraph
  commit id: "start"
  branch feature
  commit id: "try"
  commit id: "fix"
  checkout main
  commit id: "typo"
  merge feature id: "merge"
  commit id: "release"
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
gitGraph
  commit id: "start"
  branch feature
  commit id: "try"
  commit id: "fix"
  checkout main
  commit id: "typo"
  merge feature id: "merge"
  commit id: "release"
```
````

+++

#### Box-dot-line

Box-dot-line is my own notation, and I wrote a Mermaid plugin to draw it. It shows who is calling and where the data goes. Read more about it in the blog post [<cite>box-dot-line</cite>](/tools/box-dot-line/).

Install the plugin with `npm install box-dot-line`, and add it to Mermaid before the first chart is rendered:

```js
import boxDotLine from "box-dot-line"
import mermaid from "mermaid"

await mermaid.registerPlugins([boxDotLine])
```

```mermaid
figcaption The arrow shows where the data goes, the dot shows who is calling

box-dot-line
Shop *-> Billing : invoice
Shop ->* Warehouse : new orders
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
box-dot-line
Shop *-> Billing : invoice
Shop ->* Warehouse : new orders
```
````

+++

### Plans and ideas

#### Gantt chart

```mermaid
figcaption A plan to renovate a room

gantt
  title Renovate a room
  dateFormat YYYY-MM-DD
  section Prepare
    Choose colors :done, colors, 2027-03-01, 4d
    Clear the room :active, clear, after colors, 2d
  section Work
    Paint :paint, after clear, 3d
    New floor :floor, after paint, 4d
  section Finish
    Move in :milestone, after floor, 0d
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
gantt
  title Renovate a room
  dateFormat YYYY-MM-DD
  section Prepare
    Choose colors :done, colors, 2027-03-01, 4d
    Clear the room :active, clear, after colors, 2d
  section Work
    Paint :paint, after clear, 3d
    New floor :floor, after paint, 4d
  section Finish
    Move in :milestone, after floor, 0d
```
````

+++

#### Kanban board

```mermaid
figcaption Work in the garden

kanban
  todo[To do]
    hedge[Cut the hedge]
    shed[Paint the shed]
  doing[Doing]
    beds[Plant tomatoes]
  done[Done]
    lawn[Mow the lawn]
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
kanban
  todo[To do]
    hedge[Cut the hedge]
    shed[Paint the shed]
  doing[Doing]
    beds[Plant tomatoes]
  done[Done]
    lawn[Mow the lawn]
```
````

+++

#### Timeline

```mermaid
figcaption Milestones of the web

timeline
  title Milestones of the web
  1991 : First website
  1995 : JavaScript
  1996 : CSS
  2004 : Markdown
  2014 : HTML5 : Mermaid
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
timeline
  title Milestones of the web
  1991 : First website
  1995 : JavaScript
  1996 : CSS
  2004 : Markdown
  2014 : HTML5 : Mermaid
```
````

+++

#### Mindmap

```mermaid
figcaption Ideas for a weekend

mindmap
  root((Weekend))
    Outside
      Bike ride
      Swimming
    At home
      Read
      Bake bread
    Friends
      Dinner
      Board games
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
mindmap
  root((Weekend))
    Outside
      Bike ride
      Swimming
    At home
      Read
      Bake bread
    Friends
      Dinner
      Board games
```
````

+++

#### Quadrant chart

```mermaid
figcaption What to do first

quadrantChart
  title What to do first
  x-axis Little effort --> Much effort
  y-axis Little value --> Much value
  quadrant-1 Plan
  quadrant-2 Do now
  quadrant-3 Maybe later
  quadrant-4 Leave it
  Fix typos: [0.2, 0.65]
  New design: [0.8, 0.85]
  Change logo: [0.7, 0.2]
  Clean up: [0.25, 0.3]
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
quadrantChart
  title What to do first
  x-axis Little effort --> Much effort
  y-axis Little value --> Much value
  quadrant-1 Plan
  quadrant-2 Do now
  quadrant-3 Maybe later
  quadrant-4 Leave it
  Fix typos: [0.2, 0.65]
  New design: [0.8, 0.85]
  Change logo: [0.7, 0.2]
  Clean up: [0.25, 0.3]
```
````

+++

#### Ishikawa diagram

```mermaid
figcaption Why the photo is blurry, also known as fishbone diagram

ishikawa-beta
  Blurry
  Photographer
    Shaky hands
    Wrong focus
  Camera
    Dirty lens
    Slow shutter
  Surroundings
    Too dark
    Fast subject
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
ishikawa-beta
  Blurry
  Photographer
    Shaky hands
    Wrong focus
  Camera
    Dirty lens
    Slow shutter
  Surroundings
    Too dark
    Fast subject
```
````

+++

#### Cynefin framework

```mermaid
figcaption Different problems need different answers

cynefin-beta
  title Problems at work

  complex
    "Build a new product"

  complicated
    "Tune a database"

  clear
    "Reset a password"

  chaotic
    "Website is down"
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
cynefin-beta
  title Problems at work

  complex
    "Build a new product"

  complicated
    "Tune a database"

  clear
    "Reset a password"

  chaotic
    "Website is down"
```
````

+++

#### Wardley map

```mermaid
figcaption What is needed for a cup of tea, and how evolved each part is

wardley-beta
title Cup of tea
size [800, 560]

anchor Guest [0.95, 0.65]
component Cup of tea [0.78, 0.6]
component Tea [0.6, 0.75]
component Hot water [0.5, 0.55]
component Kettle [0.34, 0.35]
component Power [0.12, 0.7]

Guest -> Cup of tea
Cup of tea -> Tea
Cup of tea -> Hot water
Hot water -> Kettle
Kettle -> Power

evolve Kettle 0.6
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
wardley-beta
title Cup of tea
size [800, 560]

anchor Guest [0.95, 0.65]
component Cup of tea [0.78, 0.6]
component Tea [0.6, 0.75]
component Hot water [0.5, 0.55]
component Kettle [0.34, 0.35]
component Power [0.12, 0.7]

Guest -> Cup of tea
Cup of tea -> Tea
Cup of tea -> Hot water
Hot water -> Kettle
Kettle -> Power

evolve Kettle 0.6
```
````

+++

### Numbers and quantities

#### Pie chart

```mermaid
figcaption The 24 hours of a day

pie title A day in hours
  "Sleep" : 8
  "Work" : 8
  "Family" : 5
  "Hobby" : 3
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
pie title A day in hours
  "Sleep" : 8
  "Work" : 8
  "Family" : 5
  "Hobby" : 3
```
````

+++

#### XY chart

```mermaid
figcaption Visitors of an outdoor pool per month

xychart
  title "Outdoor pool"
  x-axis [Apr, May, Jun, Jul, Aug, Sep]
  y-axis "Visitors" 0 --> 500
  bar [180, 260, 340, 450, 410, 230]
  line [180, 260, 340, 450, 410, 230]
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
xychart
  title "Outdoor pool"
  x-axis [Apr, May, Jun, Jul, Aug, Sep]
  y-axis "Visitors" 0 --> 500
  bar [180, 260, 340, 450, 410, 230]
  line [180, 260, 340, 450, 410, 230]
```
````

+++

#### Radar chart

```mermaid
figcaption Two bikes in comparison

radar-beta
  axis speed["Speed"], comfort["Comfort"], price["Price"]
  axis weight["Weight"], range["Range"]
  curve road["Road bike"]{90, 40, 50, 85, 70}
  curve city["City bike"]{45, 85, 80, 40, 50}

  max 100
  min 0
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
radar-beta
  axis speed["Speed"], comfort["Comfort"], price["Price"]
  axis weight["Weight"], range["Range"]
  curve road["Road bike"]{90, 40, 50, 85, 70}
  curve city["City bike"]{45, 85, 80, 40, 50}

  max 100
  min 0
```
````

+++

#### Sankey diagram

```mermaid
figcaption Where the money goes

sankey-beta

Salary,Budget,3000
Side job,Budget,600
Budget,Rent,1300
Budget,Food,800
Budget,Travel,600
Budget,Savings,900
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
sankey-beta

Salary,Budget,3000
Side job,Budget,600
Budget,Rent,1300
Budget,Food,800
Budget,Travel,600
Budget,Savings,900
```
````

+++

#### Treemap

```mermaid
figcaption What fills up the disk, in gigabytes

treemap-beta
"Disk"
  "Media"
    "Photos": 120
    "Videos": 200
    "Music": 40
  "Work"
    "Projects": 60
    "Backups": 90
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
treemap-beta
"Disk"
  "Media"
    "Photos": 120
    "Videos": 200
    "Music": 40
  "Work"
    "Projects": 60
    "Backups": 90
```
````

+++

#### Venn diagram

```mermaid
figcaption A good idea is all of it

venn-beta
  set Useful
  set Doable
  set Fun
  union Useful,Doable["Work"]
  union Doable,Fun["Hobby"]
  union Useful,Fun["Dream"]
  union Useful,Doable,Fun["Do it"]
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
venn-beta
  set Useful
  set Doable
  set Fun
  union Useful,Doable["Work"]
  union Doable,Fun["Hobby"]
  union Useful,Fun["Dream"]
  union Useful,Doable,Fun["Do it"]
```
````

+++

### Structures and grammars

#### Tree view

```mermaid
figcaption The folders of a small website

treeView-beta
  website/
    content/
      index.md
      about.md
    css/
      style.css
    package.json
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
treeView-beta
  website/
    content/
      index.md
      about.md
    css/
      style.css
    package.json
```
````

+++

#### JSON

```mermaid
figcaption A JSON document as a diagram

json
{
  "title": "Text-to-Chart",
  "draft": false,
  "author": {
    "name": "Ada",
    "city": "London"
  },
  "tags": ["code", "chart"]
}
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
json
{
  "title": "Text-to-Chart",
  "draft": false,
  "author": {
    "name": "Ada",
    "city": "London"
  },
  "tags": ["code", "chart"]
}
```
````

+++

#### YAML

```mermaid
figcaption A YAML document as a diagram

yaml
service: website
replicas: 2
database:
  host: localhost
  port: 5432
routes:
  - path: /
  - path: /search
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
yaml
service: website
replicas: 2
database:
  host: localhost
  port: 5432
routes:
  - path: /
  - path: /search
```
````

+++

#### Railroad diagram

```mermaid
figcaption The grammar of a sum, described with functions

railroad-beta
  sum = sequence(
    nonterminal("number"),
    zeroOrMore(sequence(
      choice(terminal("+"), terminal("-")),
      nonterminal("number")
    ))
  ) ;
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
railroad-beta
  sum = sequence(
    nonterminal("number"),
    zeroOrMore(sequence(
      choice(terminal("+"), terminal("-")),
      nonterminal("number")
    ))
  ) ;
```
````

+++

#### Railroad diagram with EBNF

```mermaid
figcaption The same grammar in EBNF

railroad-ebnf-beta
  sum = number ( ( "+" | "-" ) number )* ;
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
railroad-ebnf-beta
  sum = number ( ( "+" | "-" ) number )* ;
```
````

+++

#### Railroad diagram with ABNF

```mermaid
figcaption The same grammar in ABNF

railroad-abnf-beta
  sum = number *( ( "+" / "-" ) number ) ;
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
railroad-abnf-beta
  sum = number *( ( "+" / "-" ) number ) ;
```
````

+++

#### Railroad diagram with PEG

```mermaid
figcaption The same grammar in PEG

railroad-peg-beta
  Sum <- Number (("+" / "-") Number)* ;
```

+++ How to write it in Mermaid syntax

````markdown
```mermaid
railroad-peg-beta
  Sum <- Number (("+" / "-") Number)* ;
```
````

+++
