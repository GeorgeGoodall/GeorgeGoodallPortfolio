# Project Card GitHub Link

**Date:** 2026-05-27  
**Status:** Approved

## Summary

Add an optional GitHub repo link to project cards. It renders as a small icon in the card header alongside the existing live-site arrow, with no change to the overall card layout.

## Data Layer

**File:** `content/projects.ts`

- Add `githubUrl?: string` to the `Project` type.
- Populate for projects that have public repos.

## Component

**File:** `components/sections/Projects.tsx`

### Card wrapper
- Remove the whole-card `<a>` wrapper. Cards are always rendered as `<div>` regardless of whether `href` is set.
- The `article` hover effect (`hover:bg-bg-elev`) is retained.

### Header icon links
The right side of the card header shows up to two `<a target="_blank" rel="noreferrer">` icon links:

| Field       | Shown when       | Visual          |
|-------------|------------------|-----------------|
| `href`      | non-empty string | `↗` glyph       |
| `githubUrl` | non-empty string | GitHub SVG icon |

Both links use `text-text-muted hover:text-accent transition-colors` to match existing style.

### GitHub icon
Inline SVG of the GitHub mark (16×16). No external dependency required.

## Scope

- Two files changed: `content/projects.ts`, `components/sections/Projects.tsx`.
- No new files, no new components.
- No change to `Tag`, `SectionHeader`, or any other shared UI.
