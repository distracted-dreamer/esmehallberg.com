---
# Facts (title, description, dates, tags) come from the résumé item.
# This file only injects the narrative and presentation.
resumeRef: projects/crdp-react-component-library
featured: true
draft: true # unreviewed, dev-only until approved
---

## The problem

Several teams across CRDP were building the same interfaces over and over: tables, forms, filters, layout shells. Each had its own accessibility gaps and its own opinions about spacing and color. The cost went beyond duplicated code. Users had to relearn inconsistent behavior at every tool boundary.

## Approach

I started the library with architecture and standards before components:

- **Design foundations in Figma.** Color, type, spacing, and elevation tokens mapped 1:1 to CSS custom properties, so design and code couldn't drift.
- **Accessibility as a baseline, not a feature.** Semantic HTML first, focus management built into every interactive component, and automated checks in CI.
- **Documentation as the product.** Storybook stories that double as the adoption guide, with usage, props, and do/don't examples.

## Outcome

The library grew to 30+ production components with testing and CI support behind them, and multiple teams began adopting it for new work. More importantly, it gave engineers and designers a shared vocabulary for UI decisions, and that shared vocabulary is what speeds everything up.

## What I'd carry forward

A component library is a social artifact, not only a technical one. The difficulty was never the code. It was earning trust, keeping the API small, and making the library easier to use than the alternative.
