# P29: how to publish a post

Each post takes one topic, places it on The Line, and answers: how does it move the line?

**The Line:** Customer Economics → Contribution Margin → Predictable, Profitable Revenue → Enterprise Value → Exit Value

What's planned next lives in `BACKLOG.md`.

## Workflow
1. Sebastian drafts the post in Claude.
2. Claude QAs it for clarity and simplicity, keeping his voice, and drafts a separate LinkedIn version.
3. After approval, Claude saves it as a Markdown file in `src/content/blog/` and pushes to `main`. It is live in about a minute.
4. Publish on the site first, then LinkedIn (native post, link in the first comment).

## File format
File name becomes the URL: `src/content/blog/profit-per-customer.md` → `/blog/profit-per-customer/`

```md
---
title: "Profit Per Customer"
description: "One sentence. Shows in search results and link previews."
date: 2026-12-12
line: 0.4
---

Post body in Markdown.
```

## Title format
Every post displays as **P29 · [line] · [Topic]**, for example `P29 · 0.4 · Profit Per Customer`.
Write only the topic in `title`; the site adds `P29` and the line position (from `line`, one decimal) everywhere: the post page, the blog list, browser tabs and RSS.

## Placing the red dot (`line`)
A number from 0 to 4. Decimals place the dot between points.

| Value | Point |
|---|---|
| 0 | Customer Economics |
| 1 | Contribution Margin |
| 2 | Predictable, Profitable Revenue |
| 3 | Enterprise Value |
| 4 | Exit Value |

Example: a topic that lives in customer economics but starts pushing contribution margin might be `0.3`. Leave `line` out to show no line on the post.

Set `draft: true` to keep a post off the site while working on it.

## Suggested post shape
1. What the topic is, in one line.
2. Where it sits on the line.
3. How it moves the line.
4. What to do about it.

## Assets
- LinkedIn banner: `public/brand/linkedin-banner.png` (3168 x 792, 2x of LinkedIn's 1584 x 396). Also downloadable at `/brand/linkedin-banner.png` on the live site.
