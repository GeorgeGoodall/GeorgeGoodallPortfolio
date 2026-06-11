# Blog: Cover Placeholder and Article CTA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a styled CSS placeholder tile for posts without a cover image, and an editorial CTA block at the bottom of every post page that links to the homepage contact form.

**Architecture:** Two new self-contained components (`PlaceholderCover`, `ArticleCTA`) are dropped into the existing blog post page and list item. No data layer or frontmatter changes — a missing `cover` field automatically triggers the tile. The CTA links to `/#contact` on the homepage; no form duplication.

**Tech Stack:** Next.js 16.2.6 (App Router), React 19, TypeScript, Tailwind CSS v4.

**Spec:** `docs/superpowers/specs/2026-06-11-blog-cover-placeholder-and-article-cta-design.md`

---

## Verification strategy

No test runner in this project. Verification is:
- `npx tsc --noEmit` — type-checks changes.
- `npm run build` — full static build at integration points.
- Manual browser check at the end.

**Authoring rule:** No em dashes (`—`) in any user-facing copy, UI strings, or component text.

---

## File structure

**Create:**
- `components/blog/PlaceholderCover.tsx` — decorative cover tile (CSS only, no image file).
- `components/blog/ArticleCTA.tsx` — end-of-post editorial CTA block.

**Modify:**
- `app/blog/[slug]/page.tsx` — use `PlaceholderCover` when `post.cover` absent; add `<hr>` + `<ArticleCTA>` after `<Prose>`.
- `components/blog/PostListItem.tsx` — use `PlaceholderCover` when `showCover` is true but `post.cover` is absent.

---

## Task 1: PlaceholderCover component

**Files:**
- Create: `components/blog/PlaceholderCover.tsx`

- [ ] **Step 1: Create `components/blog/PlaceholderCover.tsx`**

Create the file with this exact content:

```tsx
export function PlaceholderCover() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-bg-elev">
      <span aria-hidden="true" className="font-serif text-8xl font-semibold text-accent opacity-30">
        G
      </span>
    </div>
  );
}
```

The component has no props — it is purely decorative. It fills whatever container it is placed in (the parent always sets `position: relative` and an explicit aspect ratio). The `G` glyph uses the Fraunces serif font via the `font-serif` utility (already defined in `globals.css`).

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/blog/PlaceholderCover.tsx
git commit -m "feat: add PlaceholderCover component for posts without a cover image"
```

---

## Task 2: Wire PlaceholderCover into the post page

**Files:**
- Modify: `app/blog/[slug]/page.tsx`

The current code has `{post.cover && <div>...<Image />...</div>}` — the cover slot only renders when a cover exists. Change it to always render the cover slot, switching between `<Image>` and `<PlaceholderCover>`.

- [ ] **Step 1: Update `app/blog/[slug]/page.tsx`**

Replace the entire file with:

```tsx
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllSlugs, getPostBySlug, formatPostDate } from "@/lib/blog";
import { Tag } from "@/components/ui/Tag";
import { Prose } from "@/components/blog/Prose";
import { PlaceholderCover } from "@/components/blog/PlaceholderCover";
import { ArticleCTA } from "@/components/blog/ArticleCTA";

export const dynamicParams = false;

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: `${post.title} — George Goodall`,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      ...(post.cover
        ? { images: [{ url: post.cover, alt: post.coverAlt ?? post.title }] }
        : {}),
    },
  };
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article>
      <Link
        href="/blog"
        className="font-mono text-xs uppercase tracking-widest text-text-muted transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
      >
        <span aria-hidden="true">← </span>All writing
      </Link>

      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border">
        {post.cover ? (
          <Image
            src={post.cover}
            alt={post.coverAlt ?? post.title}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
            priority
          />
        ) : (
          <PlaceholderCover />
        )}
      </div>

      <header className="mt-8">
        <h1 className="font-serif text-4xl text-text">{post.title}</h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-widest text-text-muted">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          {" · "}
          {post.readingTime} min read
        </p>
        {post.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
      </header>

      <Prose html={post.html} className="mt-8" />

      <hr className="mt-12 border-border" />
      <ArticleCTA />
    </article>
  );
}
```

Note: `ArticleCTA` is imported here even though it doesn't exist yet — the build will fail until Task 3 creates it. That is expected; Task 3 immediately follows.

- [ ] **Step 2: Type-check (expect one error for missing ArticleCTA)**

Run: `npx tsc --noEmit`
Expected: one error — `Cannot find module '@/components/blog/ArticleCTA'`. This is expected; proceed to Task 3 immediately.

- [ ] **Step 3: Commit**

```bash
git add "app/blog/[slug]/page.tsx"
git commit -m "feat: wire PlaceholderCover and ArticleCTA into post page"
```

---

## Task 3: ArticleCTA component

**Files:**
- Create: `components/blog/ArticleCTA.tsx`

- [ ] **Step 1: Create `components/blog/ArticleCTA.tsx`**

Create the file with this exact content:

```tsx
import Link from "next/link";

export function ArticleCTA() {
  return (
    <aside
      aria-label="Work with George"
      className="mt-12 border-l-2 border-accent pl-4"
    >
      <p className="font-serif text-xl text-text">
        Enjoyed this? I&apos;m available for select freelance work.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-text-muted">
        If you&apos;re building something with AI, full-stack, or need a senior
        engineer to take ownership, get in touch.
      </p>
      <Link
        href="/#contact"
        className="group mt-4 inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-accent transition-colors hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
      >
        Let&apos;s talk
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </aside>
  );
}
```

The `<aside>` landmark with `aria-label` signals to screen readers that this is supplementary content distinct from the article body. The copy uses no em dashes. The `→` arrow slides right on hover, matching the Writing section's "View all posts" link treatment.

- [ ] **Step 2: Type-check and build**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run build`
Expected: build succeeds. Route list includes `/blog/building-funderready` and `/blog/hello-world` as before.

- [ ] **Step 3: Commit**

```bash
git add components/blog/ArticleCTA.tsx
git commit -m "feat: add ArticleCTA component for end-of-post contact prompt"
```

---

## Task 4: Wire PlaceholderCover into PostListItem

**Files:**
- Modify: `components/blog/PostListItem.tsx`

The current code has `{showCover && post.cover && <div>...<Image />...</div>}` — no thumbnail renders when `post.cover` is absent. Change it so that when `showCover` is true, the thumbnail slot always renders (either the real image or the placeholder tile).

- [ ] **Step 1: Update `components/blog/PostListItem.tsx`**

Replace the entire file with:

```tsx
import Link from "next/link";
import Image from "next/image";
import { Tag } from "@/components/ui/Tag";
import { formatPostDate, type PostMeta } from "@/lib/blog";
import { PlaceholderCover } from "@/components/blog/PlaceholderCover";

type Props = {
  post: PostMeta;
  showCover?: boolean;
};

export function PostListItem({ post, showCover = false }: Props) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group -mx-4 block rounded-lg border border-transparent p-4 transition-colors hover:border-border hover:bg-bg-elev focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      <article className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {showCover && (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-border sm:w-40 sm:shrink-0">
            {post.cover ? (
              <Image
                src={post.cover}
                alt={post.coverAlt ?? ""}
                fill
                sizes="(max-width: 640px) 100vw, 160px"
                className="object-cover"
              />
            ) : (
              <PlaceholderCover />
            )}
          </div>
        )}
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            {" · "}
            {post.readingTime} min read
          </p>
          <h3 className="mt-2 font-serif text-xl text-text transition-colors group-hover:text-accent">
            {post.title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-text-muted">{post.summary}</p>
          {post.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
```

The only structural change: `{showCover && post.cover && ...}` becomes `{showCover && (<div>...{post.cover ? <Image> : <PlaceholderCover />}...</div>)}`. When `showCover` is `false` (homepage Writing section), no thumbnail renders at all — unchanged behaviour.

- [ ] **Step 2: Type-check and build**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run build`
Expected: build succeeds with the same route list as before.

- [ ] **Step 3: Commit**

```bash
git add components/blog/PostListItem.tsx
git commit -m "feat: show PlaceholderCover thumbnail for posts without a cover image"
```

---

## Task 5: Manual verification

**Files:** none (verification only)

- [ ] **Step 1: Full production build**

Run: `npm run build`
Expected: succeeds, no TypeScript or lint errors. Route list unchanged.

- [ ] **Step 2: Dev server visual check**

Run: `npm run dev` and verify in a browser:

**`/blog` (index):**
- `building-funderready` row shows the real cover thumbnail (profile photo placeholder).
- `hello-world` row shows the `G` placeholder tile in the same thumbnail slot.
- Homepage Writing section (`/` → scroll to Writing): both posts show as compact text rows with no thumbnails (showCover is false — no change here).

**`/blog/building-funderready` (has cover):**
- Real cover image shown in the 16:9 hero slot.
- ArticleCTA block appears below the prose, separated by a hairline rule.
- CTA shows serif heading, muted body copy, and "Let's talk →" link.
- "Let's talk →" navigates to `/#contact`.

**`/blog/hello-world` (no cover):**
- `G` placeholder tile shown in the 16:9 hero slot (cream bg, terracotta glyph).
- ArticleCTA block appears below the prose.

- [ ] **Step 3: Keyboard check**

Tab through the post page: confirm the "Let's talk →" link has a visible accent focus ring. Confirm the "← All writing" back-link also has one.
