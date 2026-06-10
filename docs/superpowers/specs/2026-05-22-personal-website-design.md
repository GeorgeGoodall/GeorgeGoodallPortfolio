# Personal Website — Design Spec

**Date:** 2026-05-22
**Owner:** George Goodall
**Status:** Approved (brainstorm)

## Goal

Build a personal website that pitches George Goodall as a **senior full-stack developer who builds AI-powered products**, primarily to win freelance/contract work. Secondary outcome: serve as a credible landing page for full-time opportunities.

Reference for layout/feel: <https://brittanychiang.com/#about>. Same sticky-sidebar + scrolling-content structure; distinct palette and typography.

## Audience & positioning

- **Primary audience:** founders, agency owners, and engineering leaders evaluating freelance contractors for AI-integration and full-stack SaaS work.
- **Secondary audience:** hiring managers for senior engineering roles.
- **Positioning line:** *"Senior full-stack developer building AI-powered products."*
- **Primary CTA:** contact form ("Let's build something").

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Google Fonts via `next/font`: Inter, Fraunces, JetBrains Mono
- No database, no CMS for v1 — content lives as typed TS objects in `/content`
- Contact form: client component posting to a Next.js Route Handler. For v1 the handler logs the submission and returns 200; real email delivery (Resend) is a follow-up.
- Target host: Vercel (deploy is out of v1 scope but the stack assumes it).

## Site structure

Single page at `/`. All sections are anchors on that page. Sidebar nav uses scroll-spy to highlight the active section.

### Layout — desktop (≥ 1024px)

Two columns inside a max-width shell:

- **Left (~40%, sticky, full viewport height):** name, tagline, current-status line, in-page nav, socials, email.
- **Right (~60%, scrolling):** stacked content sections.

### Layout — tablet/mobile (< 1024px)

Single column. Sidebar content collapses into a stacked hero at the top of the page. In-page nav becomes a simple anchor list directly under the hero. No hamburger menu for v1.

### Sections (in order on the right column)

1. **About** — 2 short paragraphs. Para 1: who George is and what he builds. Para 2: how he works (ownership, technical leadership, stakeholder comms).
2. **Services** — 4 cards in a 2×2 grid (1 col on mobile):
   - *AI integration* — Claude API, multi-stage pipelines, RAG, evaluation.
   - *Full-stack product build* — Next.js, Supabase, Stripe, end-to-end SaaS.
   - *Technical leadership* — architecture, mentoring, stakeholder communication.
   - *Data & integrations* — pipelines, schema work, third-party auth (e.g. MSAL).
3. **Experience** — timeline-style list of 5 entries pulled from CV:
   - European Energy trading platform (Apr 2025 – Jan 2026)
   - Planning Data Platform / DLUHC (Apr 2023 – Apr 2025)
   - DWP Welfare Data Aggregation Pipeline (Jan – Apr 2023)
   - Scott Logic Grad Project Mentor (Apr 2022 – Present)
   - Cardiff University (Nov 2018 – Nov 2022, consolidated)

   Each row: dates (left), role + client + 2-line summary + tech chips (right). Whole row hover-elevates with a warm tint; title gains the accent colour; an arrow icon nudges right.
4. **Projects** — 2 featured cards:
   - **FunderReady** — Next.js + Supabase + Stripe + Inngest + Claude API SaaS for funding-application review.
   - **MyJourney** — React/Node platform helping users overcome unfulfilled wishes for children. Link to `myjourney.pt`.
5. **Testimonials** — 3 placeholder pull-quote cards. Attribution format: `— [Name], [Role], [Client/Company]`. Each entry tagged with `// TODO: replace with real quote` in source.
6. **Contact** — heading "Let's build something." + one-sentence pitch + form (name, email, message). Submits to `/api/contact`.

## File structure

```
app/
  layout.tsx                  # Root layout: fonts, metadata, body classes
  page.tsx                    # Single-page composition
  api/contact/route.ts        # POST handler — logs + returns 200 for v1
components/
  sidebar/
    Sidebar.tsx
    Nav.tsx
    Socials.tsx
  sections/
    About.tsx
    Services.tsx
    Experience.tsx
    Projects.tsx
    Testimonials.tsx
    Contact.tsx
  ui/
    SectionHeader.tsx         # — LABEL + serif H2
    Tag.tsx                   # mono chip for tech tags
    Card.tsx                  # shared hover-lift card primitive
content/
  profile.ts                  # name, tagline, status line, email, socials
  services.ts
  experience.ts
  projects.ts
  testimonials.ts
lib/
  scroll-spy.ts               # IntersectionObserver hook
public/
  (favicons later)
docs/
  superpowers/specs/
    2026-05-22-personal-website-design.md
```

## Visual design

### Palette

| Token | Value | Use |
|---|---|---|
| `--bg` | `#FAF7F0` | Page background (warm cream) |
| `--bg-elev` | `#F3EFE5` | Hover backgrounds, card surfaces |
| `--text` | `#1B1A17` | Primary text |
| `--text-muted` | `#6B6457` | Secondary text, dates, descriptions |
| `--accent` | `#B5481E` | Links, active nav, hover underlines, leading dash |
| `--border` | `#E5DFD2` | Hairline borders |

### Typography

- **Body & UI:** Inter
- **Display (name, section H2, project titles):** Fraunces
- **Mono accents (tech tags, dates, section labels):** JetBrains Mono
- Hero name renders large (`clamp(56px, 8vw, 88px)`) in Fraunces.

### Component patterns

- **Section header** — small uppercase mono label preceded by an em-dash accent line ("— EXPERIENCE"), then a Fraunces H2.
- **Experience row** — internal 2-col grid (dates left, content right). Hover applies `--bg-elev`, accent-colours the title, slides an arrow icon. Tech tags appear as mono chips with cream-pill backgrounds.
- **Service card** — Fraunces title, 2-line body, no icons (keeps it editorial).
- **Project card** — large card with title, paragraph, tech chips, external-link icon. Hover lifts and tints.
- **Testimonial card** — large serif open-quote glyph, italic quote body, mono attribution.
- **Sidebar nav** — vertical list; active item gets the accent leading dash extended and accent text colour.

## Content

### Sidebar (exact copy)

- Name: **George Goodall**
- Tagline: "Senior full-stack developer building AI-powered products."
- Status: "Currently senior consultant at Scott Logic, available for select freelance engagements."
- Nav: About · Services · Experience · Projects · Testimonials · Contact
- Socials: GitHub (`github.com/ThisbigLout`), LinkedIn (from CV), Email
- Email displayed: `hello@georgegoodall.dev` (placeholder — see Email & domain below)

### About, Services, Experience, Projects, Testimonials, Contact

Draft copy lives in `/content/*.ts` as typed objects. Initial content is sourced from `CV.pdf` and the positioning above. Testimonials are placeholders with `TODO` comments.

## Email & domain

The site uses a single `EMAIL` constant in `content/profile.ts` so it can be swapped in one place once the real address is sorted. Default value: `hello@georgegoodall.dev`. **Verify domain availability before launch** — this is a placeholder, not a confirmed address.

## Behaviour

- **Scroll-spy:** custom `useScrollSpy` hook using `IntersectionObserver` to set the active sidebar nav item. No external dependency.
- **Smooth scroll:** native CSS `scroll-behavior: smooth` on `html`.
- **Contact form:** client component, controlled inputs, basic HTML validation. On submit, POST JSON to `/api/contact`. Disable button + show success/error message inline. No backend email delivery in v1 — the handler logs and returns 200.
- **Reduced motion:** respect `prefers-reduced-motion` — disable hover transforms and smooth scroll.

## Accessibility

- Semantic HTML (`<main>`, `<nav>`, `<section>` with `aria-labelledby`).
- Colour contrast verified against WCAG AA for the chosen palette.
- All interactive elements keyboard-reachable; visible focus rings using the accent colour.
- Form labels associated with inputs; error/success messages announced via `aria-live`.

## Testing

No automated tests for v1. The site is presentational and content-driven; manual browser check on desktop + mobile breakpoints is the verification bar. Add Playwright when there is interactive behaviour worth covering (real contact form with delivery, future blog, etc.).

## Out of scope (v1)

- Blog or writing section
- Dark-mode toggle
- Analytics / telemetry
- Real contact-form email delivery (Resend wiring)
- OG image generation, sitemap, robots.txt tuning
- CV PDF download
- Cal.com / Calendly booking
- Case study deep-dive pages
- Vercel deployment (stack supports it; actual deploy is a follow-up task)
- Git repo init (project is not currently a git repo; init happens as part of the implementation plan)

## Risks

- **Distinctiveness risk:** light/warm palette is the stated differentiator. If executed timidly it lands as "generic light theme". The implementation must commit to the Fraunces serif + accent dash treatment.
- **Placeholder credibility risk:** testimonials with `[Name]` placeholders signal "unfinished". The site should not go live publicly until real quotes (or no section) are in place.
- **Email risk:** `hello@georgegoodall.dev` is a placeholder. Domain may already be taken; needs verification before any public link is shared.
