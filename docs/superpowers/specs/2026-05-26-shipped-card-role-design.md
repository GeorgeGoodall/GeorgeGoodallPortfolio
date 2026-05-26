# Design: What I've Shipped — Role Section

**Date:** 2026-05-26

## Summary

Add a role section to each "What I've Shipped" project card. The section consists of a short role label (always present) and an optional longer explanation for projects where a label alone doesn't fully describe the contribution.

## Data Model

Extend the `Project` type in `content/projects.ts` with two new fields:

```ts
role: string;        // required — short label, e.g. "Solo Developer"
roleDetail?: string; // optional — prose explanation for team projects
```

All existing project entries will need a `role` value added. `roleDetail` is only added where the label is insufficient.

## Card Layout

Content zones in render order:

1. **Header row** — title + status badge / arrow link (unchanged)
2. **Role label** — directly below the title; styled `font-mono text-xs uppercase tracking-widest text-text-muted`
3. **Body description** — unchanged `text-sm text-text-muted leading-relaxed`
4. **Role detail** *(conditional)* — rendered only when `roleDetail` is present; same text size/colour as body, with a left border (`border-l-2 border-border pl-3`) to visually distinguish it from the main description
5. **Tags** — unchanged

## Out of Scope

- No expand/collapse interaction — all content is always visible
- No tooltip or popover variant
- No changes to other sections (Experience, Services, etc.)
