---
title: "A design system is a social artifact"
description: What made an internal component library work was never the code. It was trust, a small API, and being easier to use than the alternative.
publishDate: 2025-06-12
tags:
  - design systems
  - teams
  - frontend
draft: true # unreviewed, dev-only until approved
---

I spent a year building and maintaining an internal React component library. Writing the code turned out to be the straightforward part. What determined whether it succeeded was everything around the code: who trusted it, how small the API stayed, and whether using it was less work than rolling your own.

## The library doesn't win on features

The instinct is to make the library do everything. That instinct is wrong. Every prop you add is a decision someone else has to make, and every option is a place for teams to diverge. The most useful components I shipped were the ones with the fewest knobs: a table that just worked, a form field that handled its own validation and error states, and a button that couldn't be made inaccessible.

A small API is a promise: *you don't have to think about this.* A large API is a burden dressed up as flexibility.

## Adoption is a trust exercise

Nobody adopts a component library because a slide deck told them to. They adopt it because a teammate used it, it worked, and nothing broke at 4pm on a Friday. Trust compounds the way technical debt does, slowly at first and then all at once.

That means the documentation is the product. Storybook stories that show real usage, do/don't examples, and clear props tables do more for adoption than any roadmap. If someone has to read the source to use your component, you've already lost them.

## Design and code drift is a people problem

We addressed the classic design/engineering drift by making tokens the single shared language: Figma foundations that mapped 1:1 to CSS custom properties. The token file helped, but the real change came from getting designers and engineers into the same room early, so the vocabulary formed before the disagreements did.

## What I'd do differently

I'd spend less time on the first ten components and more time on the first three adopters. A design system spreads through people, not packages, and the seeds are easier to plant early than to graft on later.
