# Social Icons Design

**Date:** 2026-05-26  
**Status:** Approved

## Goal

Replace the text-based GitHub, LinkedIn, and Email links in the sidebar `Socials` component with recognisable SVG icons, styled to match the site's existing hover animations.

## Scope

- One file changes: `components/sidebar/Socials.tsx`
- One new production dependency: `react-icons`
- No layout, spacing, or other component changes

## Icons

| Link     | Icon component | Package          |
|----------|---------------|------------------|
| GitHub   | `FaGithub`    | `react-icons/fa` |
| LinkedIn | `FaLinkedin`  | `react-icons/fa` |
| Email    | `MdEmail`     | `react-icons/md` |

Brand logos (GitHub Octocat, LinkedIn mark) are used intentionally for immediate visual recognition.

## Styling

- Size: `w-5 h-5` (20px) via `className` on each icon component
- Default colour: `text-text-muted` (inherits from parent `<ul>`)
- Hover: `hover:text-accent` (colour transition to `#B5481E`) + `hover:-translate-y-0.5` (subtle upward lift)
- Transition: `transition-all duration-200` on each `<a>`
- Focus ring: `focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded` (unchanged)
- `aria-label` retained on each `<a>` for accessibility

## Accessibility

Each `<a>` keeps its `aria-label` ("GitHub", "LinkedIn", "Email") so screen readers announce the destination. The icons themselves are presentational and require no additional `aria-hidden`.

## Dependency

```
npm install react-icons
```

`react-icons` is tree-shakeable — only the three imported icons are bundled.
