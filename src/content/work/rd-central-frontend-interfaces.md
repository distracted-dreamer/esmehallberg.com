---
# Anchored to the 3M Senior Software Development Engineer role. The title is an
# override because the résumé item is a role, not a named project.
resumeRef: work/3m-senior-software-development-engineer-2026-05
title: Frontend interfaces for R&D Central
tags:
  - RAG
  - Monorepo
  - API integration
featured: true
draft: true # unreviewed, dev-only until approved
---

## The problem

Researchers spend a lot of time finding and reading things: papers, prior reports, internal documents, and a lot of institutional knowledge lives in unstructured text. R&D Central set out to centralize retrieval and analysis tooling, but that only helps if the interfaces make a large, fuzzy system feel navigable and trustworthy.

## Approach

Working inside a shared monorepo, I contributed React and TypeScript interfaces for:

- **Retrieval and analysis workflows.** Search, filtering, and result presentation for document-analysis and literature tooling.
- **Project file and metadata management.** The unglamorous surfaces that determine whether a platform gets used day to day.
- **Shared frontend patterns.** Reusable components and conventions so the many apps in the monorepo felt like one product.

## Outcome

The interfaces I built became part of a platform used across research teams, and the shared conventions cut the cost of standing up new tools inside the monorepo.

## What I'd carry forward

RAG and AI features depend on legibility. When the system can't guarantee a perfect answer, the interface has to show its work: sources, confidence, and the difference between *retrieved* and *generated*, so people can judge how much to trust it.
