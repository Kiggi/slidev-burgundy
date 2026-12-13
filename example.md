---
theme: ./
title: Burgundy theme for Slidev
layout: cover
themeConfig:
  footer: "[Company name]"
footer: "[Presenter name]"
footerRight: "[Date]"
---

###### [Company name] · 2026

# Presentation title goes here

A one-line subtitle that frames the story of this deck.

<!-- Layout: cover -->

---
layout: intro
meta:
  - label: Presenter
    value: "[Name]"
  - label: Role
    value: "[Title, team]"
  - label: Contact
    value: "[email@company.com]"
---

###### Introduction

# What this talk is about, in one line

Two sentences of context: who this is for, and what they will take away by the end.

---
layout: agenda
items:
  - title: Context
    text: Where we stand today and why it matters now.
  - title: Insight
    text: What the evidence tells us about the problem.
  - title: Proposal
    text: The plan, the options and the trade-offs.
  - title: Next steps
    text: Decisions we need and who owns what.
---

###### Agenda

# What we'll cover

---
layout: section
number: "01"
---

# Section title

A short line describing what this part of the talk covers.

---
layout: default
---

###### Topic

# A slide title in one line

**The everyday layout: a title and a short body.** Lead with the point, then back it up.

- First supporting point, in one line
- Second point that builds on the first
- Third point that leads to the conclusion

---
layout: center
---

###### Centered

# Content sits in the middle of the slide

Good for a single message, a question to the room, or a pause between ideas.

---
layout: statement
---

###### Key message

# One bold idea, stated plainly, that the audience should *remember*.

---
layout: fact
footer: "Source: [source]"
---

###### Fact

# [__%]

of [audience] say [finding]. One line on why this number matters.

---
layout: stats
footer: "Source: [source]"
stats:
  - value: "[__%]"
    label: What this first figure measures, and over which period.
  - value: "[__k]"
    label: What this second figure measures, and why it matters.
  - value: "[__×]"
    label: What this third figure measures, compared with what.
---

###### By the numbers

# Three figures that tell the story

---
layout: quote
---

###### In their words

# A short, memorable quote from a customer, partner or expert goes here.

**[Name]** · [Role, organisation]

---
layout: two-cols
---

###### Overview

# A clear title for a content slide

::right::

<p class="lead" style="color: var(--b-fg)">Use this layout for an argument with a few supporting points. Keep each line short.</p>

- First supporting point, in one line
- Second point that builds on the first
- Third point that leads to the conclusion

---
layout: two-cols-header
---

###### Two sides

# A heading that spans both columns

::left::

### Left column

Two or three sentences for the first side of the argument. Keep both columns about the same length.

::right::

### Right column

Two or three sentences for the second side, so the audience can compare them at a glance.

---
layout: three-cols
---

###### Features

# Three ideas, side by side

::left::

<carbon-idea class="b-icon" />

### First idea

One or two lines that explain the first idea and why it matters.

::center::

<carbon-user-multiple class="b-icon" />

### Second idea

One or two lines that explain the second idea and who it helps.

::right::

<carbon-lightning class="b-icon" />

### Third idea

One or two lines that explain the third idea and what it changes.

---
layout: comparison
---

###### Before and after

# What changes

::left::

- Today's process, described in one line
- The main pain point it causes
- What it costs in time or money

::right::

- The new process, in one line
- How it removes that pain point
- What it saves, as a figure

---
layout: default
---

###### Comparison

# Options at a glance

<div class="spacer" />

| Criteria | Option A | Option B (recommended) | Option C |
| --- | --- | --- | --- |
| Cost | [€__] | [€__] | [€__] |
| Time to launch | [__ weeks] | [__ weeks] | [__ weeks] |
| Risk | Low | Medium | High |
| Expected impact | Modest | Strong | Uncertain |

---
layout: image-left
---

###### Case study

# Pair a strong image with a short story

Set `image:` in the frontmatter to fill the left side. Keep the copy to two or three sentences so the picture does the work.

---
layout: image-right
---

###### Spotlight

# Text on the left, picture on the right

Set `image:` in the frontmatter to fill the right side.

---
layout: image
footer: "[Photo credit]"
---

---
layout: image-caption
footer: "[Photo credit]"
---

###### On location

# A headline that sits on top of the photo

One supporting line that tells the audience what they are looking at.

---
layout: iframe
url: https://sli.dev
---

---
layout: iframe-left
url: https://sli.dev
---

###### Live demo

# A demo with its story

The live page sits on the left. Use this side to say what to watch for and why it matters.

---
layout: iframe-right
url: https://sli.dev
---

###### Live demo

# The story, then the demo

Text on the left, the live page on the right. Keep the copy short so eyes move to the demo.

---
layout: timeline
steps:
  - when: "[Q1 2027]"
    title: Discover
    text: Research, interviews and a sharp problem statement.
  - when: "[Q2 2027]"
    title: Design
    text: Prototype the solution and test it with users.
  - when: "[Q3 2027]"
    title: Build
    text: Deliver the first release to a pilot group.
  - when: "[Q4 2027]"
    title: Scale
    text: Roll out widely and measure the results.
---

###### Roadmap

# Milestones ahead

---
layout: chart
footer: "Source: [source]"
big: "[+__%]"
data:
  - { label: Q1, value: 14, display: "[__]" }
  - { label: Q2, value: 18, display: "[__]" }
  - { label: Q3, value: 22, display: "[__]" }
  - { label: Q4, value: 25, display: "[__]" }
  - { label: Q1, value: 30, display: "[__]" }
  - { label: Q2, value: 37, display: "[__]" }
---

###### Data

# Growth by quarter

Say what the chart shows in one sentence: the trend, and the number to remember. The bar values here are placeholders.

---
layout: code
---

###### Code

# Show the code that matters

Keep it under twelve lines. Highlight the line you are talking about and explain it here.

::right::

```ts {7}
// Fetch results and keep the best ones
async function topResults(query: string, limit = 5) {
  const res = await fetch(`/api/search?q=${query}`)
  const items = await res.json()

  return items
    .filter(item => item.score > 0.8)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
```

---
layout: team
people:
  - { name: "[Name]", role: "[Role]", initials: AB }
  - { name: "[Name]", role: "[Role]", initials: CD }
  - { name: "[Name]", role: "[Role]", initials: EF }
  - { name: "[Name]", role: "[Role]", initials: GH }
---

###### Team

# The people behind this

---
layout: full
---

<div class="grid h-full" style="grid-template-columns: 2fr 1fr 1fr">
  <div class="flex flex-col justify-end gap-2" style="background: var(--b-wine); padding: 56px 32px 56px 64px">
    <h6>Full</h6>
    <h1 style="margin: 0">Uses the whole slide</h1>
    <p>No margins or padding: for full-bleed visuals and custom compositions.</p>
  </div>
  <div class="flex flex-col justify-end" style="background: var(--b-stone); padding: 56px 32px">
    <h3>Panel two</h3>
    <p style="color: var(--b-smoke)">Edge to edge.</p>
  </div>
  <div class="flex flex-col justify-end" style="background: var(--b-taupe); padding: 56px 64px 56px 32px">
    <h3 style="color: var(--b-black)">Panel three</h3>
    <p style="color: var(--b-black)">Edge to edge.</p>
  </div>
</div>

---
layout: none
---

<div style="padding: 56px 64px">

# No layout

A blank starting point with only the deck's typefaces. Build your own arrangement here.

</div>

---
layout: qna
contact:
  - "[Name] · [email@company.com]"
  - "[company.com]"
---

---
layout: end
---
