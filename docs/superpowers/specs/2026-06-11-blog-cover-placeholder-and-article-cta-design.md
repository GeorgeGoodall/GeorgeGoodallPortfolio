# Blog: Default Cover Tile and Article CTA — Design Spec

**Date:** 2026-06-11
**Owner:** George Goodall
**Status:** Approved (brainstorm)

## Goal

Two focused additions to the existing blog feature:

1. **Default cover tile** — posts without a cover image show a styled CSS placeholder tile rather than a blank gap, in both the post page hero and the `/blog` index list thumbnails.
2. **Article CTA** — each post page ends with a short editorial block inviting readers to get in touch for freelance work, linking to the existing homepage contact form.

Both build on the blog feature delivered in `2026-06-11-blog-design.md`. No frontmatter or data layer changes are required.

## Stack context

Next.js 16.2.6 (App Router), React 19, TypeScript, Tailwind CSS v4. Design system: Fraunces serif, JetBrains Mono, Inter, warm cream/terracotta palette (`--color-bg-elev`, `--color-accent`, `--color-border`, `--color-text`, `--color-text-muted`).

---

## Feature 1: Default cover tile

### What it is

A `PlaceholderCover` React component that renders a styled `<div>` filling its container. It is used as a fallback wherever a cover image would otherwise appear, so every post always has a visual in the cover slot.

### Visual design

- Background: `bg-bg-elev` (elevated cream)
- Border: `border border-border` with `rounded-lg` (matching real cover images)
- Centred content: a large serif `"G"` glyph in `text-accent` (Fraunces, large — e.g. `text-8xl`), `aria-hidden="true"` (decorative)
- The tile fills whatever dimensions its parent container provides (no fixed size on the component itself)

### Where it appears

**Post page (`app/blog/[slug]/page.tsx`):**
The current conditional `{post.cover && <Image ...>}` becomes: always render the cover slot, using `<Image>` when `post.cover` is set and `<PlaceholderCover>` otherwise. The containing `<div>` (with `relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border`) stays identical — only its child changes.

**Post list (`components/blog/PostListItem.tsx`):**
When `showCover` is `true` and `post.cover` is absent, render `<PlaceholderCover>` in the same `sm:w-40` thumbnail slot. When `showCover` is `false` (homepage Writing section), no tile is shown — the homepage preview remains clean text-only rows.

### No frontmatter changes

Posts with no `cover` field automatically receive the tile. `PostMeta`, `lib/blog.ts`, and all frontmatter conventions are untouched.

### New file

- `components/blog/PlaceholderCover.tsx`

### Modified files

- `app/blog/[slug]/page.tsx` — replace cover conditional with PlaceholderCover fallback
- `components/blog/PostListItem.tsx` — add PlaceholderCover fallback when showCover && !post.cover

---

## Feature 2: Article CTA

### What it is

A `ArticleCTA` component placed at the bottom of every post page, after the prose body and separated by a styled `<hr>`. It is a self-contained editorial block that invites the reader to reach out for freelance work, linking to the homepage contact form.

### Visual design

A left-accent-border block:
- `border-l-2 border-accent pl-4` — same visual language as a prose blockquote
- Fraunces serif line (primary message): "Enjoyed this? I'm available for select freelance work."
- One sentence in muted body copy (specifics): "If you're building something with AI, full-stack, or need a senior engineer to take ownership, get in touch."
- A terracotta text link: "Let's talk →" pointing to `/#contact`

The `<hr>` above uses `border-border` to match the existing palette.

### Placement in the post page

```
<Prose html={post.html} className="mt-8" />
<hr className="mt-12 border-border" />
<ArticleCTA />
```

### No form duplication

The CTA links to the existing `/#contact` anchor on the homepage. No form is rendered inline. This keeps blog pages lean and avoids maintaining two form instances.

### Copy rules

- No em dashes (site owner preference).
- Tone: direct and available, not pushy.
- Copy is hardcoded in the component (not driven by content files) since it is site-wide boilerplate.

### New file

- `components/blog/ArticleCTA.tsx`

### Modified files

- `app/blog/[slug]/page.tsx` — add `<hr>` and `<ArticleCTA>` after `<Prose>`

---

## File structure (new / changed)

```
components/
  blog/
    PlaceholderCover.tsx    (new)
    ArticleCTA.tsx          (new)
    PostListItem.tsx        (modified — PlaceholderCover fallback)
app/
  blog/
    [slug]/
      page.tsx              (modified — PlaceholderCover fallback + CTA)
```

## Testing

Manual browser check (consistent with the rest of the project — no test runner):
- `/blog` index: post with no cover shows tile thumbnail; post with cover shows real image.
- `/blog/building-funderready` (has cover): real cover hero, no CTA tile; CTA block appears below prose.
- `/blog/hello-world` (no cover): placeholder tile hero; CTA block appears below prose.
- Homepage Writing section: no thumbnails shown regardless of cover presence (showCover is false).
- `npm run build` passes.

## Out of scope

- Changing the placeholder glyph or design per post/tag — it is global.
- Adding a pre-filled message or subject line to the contact form link.
- Animating the CTA or adding hover effects beyond the existing link style.
