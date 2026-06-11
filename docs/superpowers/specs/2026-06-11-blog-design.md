# Blog — Design Spec

**Date:** 2026-06-11
**Owner:** George Goodall
**Status:** Approved (brainstorm)

## Goal

Add a blog to the personal website. Posts are authored as markdown files (so new
posts are added by dropping a file), shown in a dated list, and each opens on its
own page. Posts contain text and images. The feature reuses the existing warm
editorial design system and stays fully static.

This was listed as out-of-scope in the original site spec
(`2026-05-22-personal-website-design.md`); this spec brings it in scope.

## Stack context

- Next.js 16.2.6 (App Router), React 19, TypeScript, Tailwind CSS v4 (`@theme` in
  `app/globals.css`).
- Content currently lives as typed TS objects in `/content`. The blog extends this
  convention with markdown files in `content/blog/`.
- In Next 16 the `params` prop is a `Promise` and must be awaited; routes are
  statically generated with `generateStaticParams`. Pages are async Server
  Components. No client interactivity is required for the blog, so blog pages ship
  as static HTML with effectively no client JS.

## Routing & page structure

| Route          | Purpose                                                            |
| -------------- | ----------------------------------------------------------------- |
| `/blog`        | Index — all posts, newest first.                                  |
| `/blog/[slug]` | A single post, statically generated. Slug = markdown filename.    |

- `content/blog/building-funderready.md` → `/blog/building-funderready`.
- `/blog/[slug]` uses `generateStaticParams` (from filenames) so every post is
  prerendered at build time. Unknown slug → `notFound()` (404).

### Homepage changes

- A new **"Writing"** section is added to the scrolling homepage (anchor
  `#writing`), showing the **latest 3 posts** and a **"View all posts →"** link to
  `/blog`. Hidden entirely when there are no posts.
- The sidebar nav gains a **"Writing"** item, shown only when at least one post
  exists (matching the existing `visible: …length > 0` filter in `Nav.tsx`).
- Nav order: About · Services · Experience · Projects · **Writing** · Testimonials
  · Contact.

### Blog layout

The sticky marketing sidebar lives in `app/page.tsx`, so it is homepage-only; the
root `layout.tsx` only sets fonts/body. The blog gets its **own slim layout** at
`app/blog/layout.tsx` rather than carrying the pitch sidebar:

- A minimal masthead ("George Goodall", linking back to `/`).
- A centered, reading-optimized single column.
- The post page also shows a "← All writing" back-link.

## Content model

One markdown file per post in `content/blog/`. The filename (without `.md`) is the
slug.

### Frontmatter

```markdown
---
title: "Building FunderReady"
date: 2026-06-01            # ISO YYYY-MM-DD; drives sort order + display
summary: "A one-line excerpt shown in the list."
tags: ["AI", "Next.js"]    # optional; renders with existing Tag chips
cover: "/images/blog/funderready/cover.jpg"   # optional hero/thumbnail
coverAlt: "Dashboard screenshot"               # alt text; required when cover set
draft: false               # optional; drafts hidden from lists + not built
---

Markdown body. GitHub-flavored markdown (tables, fenced code, task lists).

![A screenshot](/images/blog/funderready/screenshot.jpg)
```

- **Required:** `title`, `date`, `summary`.
- **Optional:** `tags`, `cover`, `coverAlt`, `draft`.
- If a required field is missing or malformed, the build **fails with a clear
  error naming the file** — a bad file can never silently ship a broken post.
- If `cover` is set, `coverAlt` is required (accessibility).

### Images

- Live in `public/images/blog/<slug>/…`, referenced by absolute path in markdown
  (`![alt](/images/blog/<slug>/pic.jpg)`). Mirrors the existing `public/images/`
  convention.
- Render responsively within the reading column (max width, rounded, spaced).

### Reading time

Computed automatically from body word count (~200 wpm). No manual field.

### Drafts

`draft: true` keeps a post out of all lists and out of `generateStaticParams`, so
work-in-progress can be committed without going live.

### Date display

Stored as ISO `YYYY-MM-DD`; rendered via `Intl.DateTimeFormat` (e.g. "1 June
2026"). Always wrapped in `<time dateTime="2026-06-01">`.

## Data layer & rendering pipeline

**`lib/blog.ts`** — a single server-only module that owns all post access. Pure,
focused functions:

- `getAllPosts()` → array of post **metadata** (`slug`, `title`, `date`,
  `summary`, `tags`, `cover`, `coverAlt`, `readingTime`), sorted newest-first,
  drafts excluded.
- `getLatestPosts(n)` → first `n` of the above (homepage preview uses `n = 3`).
- `getPostBySlug(slug)` → metadata **+ rendered HTML body**, or `null`/`notFound`
  when not found.
- `getAllSlugs()` → feeds `generateStaticParams`.

**Pipeline inside the module:**

1. Read `content/blog/*.md` from the filesystem (`node:fs`).
2. Parse frontmatter with **`gray-matter`**; validate required fields (fail fast
   with the filename on error).
3. Convert body → HTML with a **`unified` / `remark` pipeline**: `remark-parse` →
   `remark-gfm` (tables, code, task lists) → `remark-rehype` → `rehype-slug`
   (stable heading IDs) → `rehype-stringify`.
4. Compute reading time from word count.

A `Post` / `PostMeta` type is exported for components to consume.

### Dependencies to add

All small and build-time only; none meaningfully affect the client bundle (blog
pages are static):

- `gray-matter` — frontmatter parsing.
- `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-slug`,
  `rehype-stringify` — markdown → HTML.
- `@tailwindcss/typography` (dev dependency) — prose styling.

Reading time is computed manually (no extra dependency).

## Components & visual treatment

Everything reuses the existing design system (`SectionHeader`, `Tag`,
Fraunces/Inter/JetBrains Mono, cream + terracotta palette).

**`components/blog/`**

- **`PostListItem.tsx`** — one list row: formatted date (mono, muted), Fraunces
  title, summary line, tag chips, "X min read". `<time dateTime>` for the date.
  Rows hover-lift and accent the title (matching Experience/Project rows). On the
  `/blog` index it shows the optional `cover` as a small thumbnail (stacks above
  the text on mobile).
- **`Prose.tsx`** — wraps the rendered HTML and applies reading styles via the
  typography plugin.

**`components/sections/Writing.tsx`** — homepage section: `SectionHeader` ("—
WRITING"), the latest 3 posts as compact text rows (no thumbnails here, to keep
the section clean), then a "View all posts →" link to `/blog`. Returns `null` when
there are no posts.

**Pages**

- **`app/blog/page.tsx`** — heading, then the full list of `PostListItem`s.
  Friendly empty state when there are no posts. Static metadata.
- **`app/blog/[slug]/page.tsx`** — "← All writing" back-link, optional full-width
  cover image, Fraunces title, `date · reading time · tags` meta line, then the
  `<Prose>` body. Exports `generateStaticParams` and `generateMetadata`.
- **`app/blog/layout.tsx`** — slim masthead + reading container (see Blog layout).

### Prose styling

Use the **`@tailwindcss/typography`** plugin (added via `@plugin` in
`globals.css`), themed to the palette: Fraunces headings, terracotta links with
the accent hover-underline, muted body text, hairline-bordered blockquotes and
code blocks. Handles the long-tail markdown elements (lists, tables, blockquotes)
for far less code than hand-rolling, while matching the editorial look.

## SEO / metadata

- `app/blog/[slug]/page.tsx` exports `generateMetadata` → per-post `<title>`,
  description (the `summary`), and `openGraph` (title, description, and `cover`
  image when present).
- `app/blog/page.tsx` has static metadata ("Writing — George Goodall").

## Accessibility

Consistent with the existing site:

- Semantic `<article>`, `<time dateTime>`, headings in order; `rehype-slug` gives
  headings stable IDs.
- Cover and in-body images require alt text (`coverAlt`; markdown `![alt]`).
- Keyboard-reachable links with the accent focus ring; reduced-motion already
  handled globally in `globals.css`.

## Error handling & edge cases

- Unknown slug → `notFound()` (404).
- Missing/malformed required frontmatter → build fails naming the file.
- No posts → `/blog` shows an empty state; homepage "Writing" section and nav item
  both hidden.
- Missing `cover` → layouts adapt (no hero, no thumbnail).
- Drafts excluded from lists and from the build.

## Testing

The project spec sets "no automated tests for v1; manual browser check", and there
is no test runner installed. The blog's only real logic lives in `lib/blog.ts`
(sorting, draft filtering, reading time, frontmatter validation), written as pure
functions so tests *can* be added later. Verification stays consistent with the
project: `next build` succeeds, then a manual browser check across desktop/mobile
breakpoints (index list, a post with a cover, a post without, the homepage preview,
empty state, 404).

## File structure (new / changed)

```
app/
  blog/
    layout.tsx              # slim masthead + reading container
    page.tsx                # index: full post list + empty state
    [slug]/
      page.tsx              # post page; generateStaticParams + generateMetadata
  page.tsx                  # + <Writing /> section
  globals.css               # + @tailwindcss/typography plugin + prose theme
components/
  blog/
    PostListItem.tsx
    Prose.tsx
  sections/
    Writing.tsx
  sidebar/
    Nav.tsx                 # + "Writing" nav item (conditional)
content/
  blog/
    *.md                    # posts (one sample post created for verification)
lib/
  blog.ts                   # filesystem read, frontmatter, markdown→HTML, sorting
public/
  images/
    blog/<slug>/…           # post images
```

## Out of scope (v1)

Clean future add-ons to the same pipeline:

- Code syntax highlighting (`rehype-pretty-code`).
- RSS feed.
- Pagination.
- Tag filter / tag archive pages.
- Comments, view counts, reactions.
- A test runner / automated tests.

## Risks

- **Build-fragility vs. convenience:** strict frontmatter validation is the
  mitigation — a malformed file fails the build loudly rather than shipping a
  broken page.
- **Prose theming drift:** the typography plugin's defaults must be overridden to
  match the warm palette and Fraunces headings, or rendered posts will look
  off-brand. The implementation must theme it explicitly, not accept defaults.
- **Image weight:** raw markdown `<img>` is not run through `next/image`
  optimization. Acceptable for a personal blog; revisit if large images hurt load
  times.
