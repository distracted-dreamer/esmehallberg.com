---
# Anchored to the 3M Senior Software Development Engineer role. The title is an
# override because the résumé item is a role, not a named project.
resumeRef: work/3m-senior-software-development-engineer-2026-05
title: Frontend interfaces for R&D Central
summary: React and TypeScript interfaces for R&D Central, a centralized platform for retrieval, analysis, and project management across research teams.
tags:
  - RAG
  - Monorepo
  - API integration
featured: true
draft: false
---

## The problem

Researchers spend a lot of time finding and reading things: papers, prior reports, internal documents. Much of that institutional knowledge lives in unstructured text. R&D Central set out to centralize retrieval and analysis tooling, but that only helps if the interfaces make a large, fuzzy system feel navigable and trustworthy.

## Approach

R&D Central is one monorepo holding a family of related tools, and R&D Assistant is the most visible of them. R&D Assistant is itself a family of specialized assistants, and I built the frontend for two of them. Across the codebase I contributed React and TypeScript interfaces for:

- **Document-analysis and patent-research assistants.** The two chat frontends I built, with the search, filtering, inline citations, and feedback that let people judge a generated answer.
- **The rest of the platform.** Project file and metadata management, and the shared services and utilities that keep R&D Central's apps consistent with one another.
- **Shared frontend patterns.** Reusable components and conventions so the monorepo's apps felt like one product.

## Outcome

The interfaces I built reached across R&D Central, from two assistants within R&D Assistant out to the shared platform underneath them. The common conventions cut the cost of standing up new tools in the monorepo.

## What I'd carry forward

RAG and AI features depend on legibility. When the system can't guarantee a perfect answer, the interface has to show its work: sources, confidence, and the difference between *retrieved* and *generated*, so people can judge how much to trust it.
