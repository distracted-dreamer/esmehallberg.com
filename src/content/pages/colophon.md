---
eyebrow: Colophon
title: How this site is built
lede: A short record of the decisions behind the site, the ones that are easy to make and hard to explain later.
draft: true
---

## Why it looks like this

Most personal sites converge on the same look: purple gradients, glass panels, big rounded corners, a hero image, a template feel. I wanted the opposite: something that reads as *written*, not generated.

So the site is text-first. Typography, rules, and whitespace do the work; there are no decorative background images, and exactly one accent color, used sparingly. The personality lives in the writing, the labels, and the structure, not in ornament.

## How it's built

- **Astro** for a static, fast site with content collections and view transitions.
- **Tailwind** for utility classes, on top of a token system defined in plain CSS custom properties.
- **MDX** for the field notes, so essays can drop in components like margin notes.
- **RSS** generated from the writing collection.

## Type & color

Headings are set in **Fraunces**, a serif with enough character to feel human. Body text is **IBM Plex Sans**, and every label, date, and tag is **IBM Plex Mono**. The mono carries the engineer's structure without shouting about it.

The palette is warm ink on soft paper with a single sage accent, chosen so the accent clears AA contrast on the background. Dark mode is a faithful counterpart, not an afterthought.

## The résumé

The [résumé](/resume/) isn't hand-maintained here. It lives in a separate, private repo and is synced in, so the site and the résumé can't drift apart. The name and title in the header come from the same file.

## What I'd change

It's an MVP. The honest list of what's next lives in [ROADMAP.md](https://github.com/distracted-dreamer/esmehallberg.com/blob/main/ROADMAP.md): a command palette, generated social images, and eventually a photo or two.
