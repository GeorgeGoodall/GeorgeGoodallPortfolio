# Personal Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Next.js 15 personal website that pitches George Goodall as a senior full-stack + AI freelance developer, deployable to Vercel.

**Architecture:** Single-page Next.js App Router site. Sticky left sidebar (name/tagline/nav/socials) and a right-scrolling stack of sections (About, Services, Experience, Projects, Testimonials, Contact). Content lives as typed TS modules in `/content`. Contact form posts to a placeholder route handler. No DB, no CMS, no automated tests for v1 — verification is manual browser check.

**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, `next/font` (Inter, Fraunces, JetBrains Mono).

**Spec:** `docs/superpowers/specs/2026-05-22-personal-website-design.md`

---

## Conventions for this plan

- All paths are relative to the project root: `C:\Users\eorge\Documents\workspace\PersonalWebsite`.
- Shell commands assume PowerShell.
- "Verify in browser" means: run `npm run dev` (if not already running), open `http://localhost:3000`, confirm the described thing renders.
- "Commit" steps use conventional-commits style. The project has no remote yet; commits stay local until the user decides to push.
- The spec says **no automated tests for v1**. So tasks below use a "Verify" step (browser/typecheck/build) in place of a traditional TDD red/green loop.

---

## Task 1: Scaffold Next.js project and init git

**Files:**
- Create: entire Next.js project in working directory
- Create: `.gitignore` (via create-next-app)

- [ ] **Step 1: Verify directory state**

Run: `Get-ChildItem C:\Users\eorge\Documents\workspace\PersonalWebsite`
Expected: only `CV.pdf` and `docs/` present. If anything else exists, stop and ask.

- [ ] **Step 2: Move pre-existing files out of the way**

`create-next-app` may refuse to scaffold into a non-empty directory. Temporarily move `CV.pdf` and `docs/` aside:

```
New-Item -ItemType Directory -Path ..\PersonalWebsite-preserve -Force | Out-Null
Move-Item .\CV.pdf ..\PersonalWebsite-preserve\
Move-Item .\docs ..\PersonalWebsite-preserve\
```

Confirm the project root is now empty (or close to it):
```
Get-ChildItem .
```

- [ ] **Step 3: Scaffold Next.js into the current directory**

Run (from the project root):
```
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm --yes
```

Expected: scaffolds Next.js 15 with TypeScript, Tailwind v4, ESLint, App Router, no `src/` dir, and the `@/*` import alias.

If the command still refuses, delete the auto-generated `node_modules` / `package-lock.json` (if any) and retry. As a last resort, scaffold into a sibling dir and move files in.

- [ ] **Step 4: Restore the preserved files**

```
Move-Item ..\PersonalWebsite-preserve\CV.pdf .\
Move-Item ..\PersonalWebsite-preserve\docs .\
Remove-Item ..\PersonalWebsite-preserve
```

- [ ] **Step 5: Confirm Next.js 15 and Tailwind v4 in package.json**

Read `package.json`. Confirm:
- `next` is `^15.x` or `15.x`
- `tailwindcss` is `^4.x` or `4.x`
- `react` is `^19.x` or `19.x`

If versions are older, run `npm install next@latest react@latest react-dom@latest tailwindcss@latest`.

- [ ] **Step 6: Initialise git**

Run:
```
git init
git add -A
git commit -m "chore: scaffold Next.js 15 + Tailwind v4 project"
```

Expected: initial commit created on `main` (or `master`).

- [ ] **Step 7: Verify dev server boots**

Run: `npm run dev`
Expected: server starts at `http://localhost:3000`. Open it — default Next.js starter page renders.
Stop the dev server (Ctrl+C) before continuing.

---

## Task 2: Configure fonts, design tokens, and base layout

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `app/page.tsx` (temporary placeholder)

- [ ] **Step 1: Replace `app/layout.tsx` with font + metadata setup**

Overwrite `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "George Goodall — Senior full-stack developer building AI-powered products",
  description:
    "George Goodall is a senior full-stack developer specialising in AI-powered products. Available for select freelance engagements.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${mono.variable}`}>
      <body className="bg-bg text-text antialiased">{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Replace `app/globals.css` with Tailwind v4 theme tokens**

Overwrite `app/globals.css`:

```css
@import "tailwindcss";

@theme {
  --color-bg: #FAF7F0;
  --color-bg-elev: #F3EFE5;
  --color-text: #1B1A17;
  --color-text-muted: #6B6457;
  --color-accent: #B5481E;
  --color-border: #E5DFD2;

  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-serif: var(--font-fraunces), ui-serif, Georgia, serif;
  --font-mono: var(--font-jetbrains), ui-monospace, SFMono-Regular, monospace;
}

html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

::selection {
  background-color: var(--color-accent);
  color: var(--color-bg);
}
```

- [ ] **Step 3: Replace `app/page.tsx` with a temporary smoke-test page**

Overwrite `app/page.tsx`:

```tsx
export default function Home() {
  return (
    <main className="min-h-screen p-12">
      <h1 className="font-serif text-6xl text-text">George Goodall</h1>
      <p className="font-sans text-text-muted mt-4">
        Senior full-stack developer building AI-powered products.
      </p>
      <p className="font-mono text-accent mt-4 text-sm">scaffolding works.</p>
    </main>
  );
}
```

- [ ] **Step 4: Verify in browser**

Run `npm run dev`, open `http://localhost:3000`. Confirm:
- Background is warm cream (not white)
- Heading "George Goodall" renders in a serif
- Body text is in a clean sans
- The "scaffolding works." line is in a monospace font and burnt-sienna colour

If any of these are wrong, fix the relevant CSS/JSX before continuing.

- [ ] **Step 5: Commit**

```
git add app/layout.tsx app/globals.css app/page.tsx
git commit -m "feat: configure fonts and design tokens"
```

---

## Task 3: Create content data files

**Files:**
- Create: `content/profile.ts`
- Create: `content/services.ts`
- Create: `content/experience.ts`
- Create: `content/projects.ts`
- Create: `content/testimonials.ts`

- [ ] **Step 1: Create `content/profile.ts`**

```ts
export const PROFILE = {
  name: "George Goodall",
  tagline: "Senior full-stack developer building AI-powered products.",
  status:
    "Currently senior consultant at Scott Logic, available for select freelance engagements.",
  email: "hello@georgegoodall.dev", // TODO: replace once domain is sorted
  socials: {
    github: "https://github.com/ThisbigLout",
    linkedin: "https://linkedin.com/in/george-goodall-970bb6108",
  },
} as const;
```

- [ ] **Step 2: Create `content/services.ts`**

```ts
export type Service = {
  title: string;
  body: string;
};

export const SERVICES: Service[] = [
  {
    title: "AI integration",
    body: "Claude API work: multi-stage pipelines, RAG, evaluation harnesses, and production-grade prompt design.",
  },
  {
    title: "Full-stack product build",
    body: "End-to-end SaaS in Next.js, TypeScript, Supabase, and Stripe — from first sketch to billed customers.",
  },
  {
    title: "Technical leadership",
    body: "Architecture, code review, mentoring, and stakeholder communication — bringing senior judgement to teams that need it.",
  },
  {
    title: "Data & integrations",
    body: "Pipelines, complex schema work, and third-party auth (MSAL, OAuth) — the unglamorous wiring that everything else depends on.",
  },
];
```

- [ ] **Step 3: Create `content/experience.ts`**

```ts
export type Experience = {
  dates: string;
  role: string;
  client: string;
  summary: string;
  tags: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    dates: "Apr 2025 — Jan 2026",
    role: "Senior Developer",
    client: "European Energy Trading Platform (via Scott Logic)",
    summary:
      "Built advanced trading widgets, architected data pipelines, and led MSAL/interop.io auth flows for one of Europe's largest energy companies. Owned Azure DevOps CI/CD and international stakeholder demos.",
    tags: ["TypeScript", "React", "Node", "Python", "AWS", "Azure", "PostgreSQL", "Snowflake"],
  },
  {
    dates: "Apr 2023 — Apr 2025",
    role: "Senior Developer",
    client: "Planning Data Platform — UK Government (via Scott Logic)",
    summary:
      "Redeveloped the map component for the DLUHC planning data platform, built a validation service in Node, and led cross-team workflow improvements with designers and user researchers.",
    tags: ["TypeScript", "React", "Node", "Python", "Flask", "FastAPI", "GitHub Actions"],
  },
  {
    dates: "Jan 2023 — Apr 2023",
    role: "Back-End Developer",
    client: "DWP Welfare Data Aggregation Pipeline (via Scott Logic)",
    summary:
      "Built a prototype microservice pipeline for anonymising and ingesting large welfare datasets into MongoDB, using AWS EC2 and SQS.",
    tags: ["Node", "MongoDB", "AWS EC2", "SQS", "microservices"],
  },
  {
    dates: "Apr 2022 — Present",
    role: "Project Mentor",
    client: "Scott Logic Grad Project",
    summary:
      "Mentor for graduates building a networking platform for artists from disadvantaged backgrounds. Stood in as interim tech lead, ran code reviews, and provided architectural guidance.",
    tags: ["React", "Java", "Spring Boot", "mentoring"],
  },
  {
    dates: "Nov 2018 — Nov 2022",
    role: "Full-Stack Developer",
    client: "Cardiff University (multiple departments)",
    summary:
      "Sole developer across the Psychology Department resource database (GDPR-compliant placement system in Yii/PHP), the MyJourney platform, and the NDAU emotion-recognition training tools.",
    tags: ["PHP", "Yii", "React", "Node", "C#", "Unity", "SQL"],
  },
];
```

- [ ] **Step 4: Create `content/projects.ts`**

```ts
export type Project = {
  title: string;
  body: string;
  tags: string[];
  href?: string;
  status?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "FunderReady",
    body: "Full-stack SaaS that prepares and reviews funding applications against fund criteria. Multi-stage Claude pipeline for criteria extraction, fund matching, and scored feedback. Stripe billing, Inngest background jobs, and community fund sharing with admin approval.",
    tags: ["Next.js", "TypeScript", "Supabase", "Stripe", "Inngest", "Claude API"],
    status: "Work in progress",
  },
  {
    title: "MyJourney",
    body: "Multi-language web platform helping users process unfulfilled wishes for children. Auth, progress tracking, data anonymisation, and email workflows. Built for the Cardiff University Psychology department; contract extended twice.",
    tags: ["React", "Node", "SQL"],
    href: "https://myjourney.pt",
  },
];
```

- [ ] **Step 5: Create `content/testimonials.ts`**

```ts
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

// TODO: replace all entries with real client/colleague quotes before public launch.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "George is one of the strongest senior developers we've worked with — he picked up our domain quickly and shipped production-grade work from week one.",
    name: "[Name]",
    role: "[Role]",
    company: "[Client / Company]",
  },
  {
    quote:
      "Excellent technical judgement and a real owner. The kind of consultant you want on the hard problems, not just the easy ones.",
    name: "[Name]",
    role: "[Role]",
    company: "[Client / Company]",
  },
  {
    quote:
      "Clear communicator, strong with both stakeholders and engineers. Made the team better while he was on it.",
    name: "[Name]",
    role: "[Role]",
    company: "[Client / Company]",
  },
];
```

- [ ] **Step 6: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 7: Commit**

```
git add content/
git commit -m "feat: add content data layer"
```

---

## Task 4: Build UI primitives

**Files:**
- Create: `components/ui/SectionHeader.tsx`
- Create: `components/ui/Tag.tsx`
- Create: `components/ui/Card.tsx`

- [ ] **Step 1: Create `components/ui/SectionHeader.tsx`**

```tsx
type Props = {
  label: string;
  title: string;
  id: string;
};

export function SectionHeader({ label, title, id }: Props) {
  return (
    <header className="mb-8">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        <span aria-hidden="true">— </span>
        {label}
      </p>
      <h2 id={id} className="font-serif text-3xl md:text-4xl text-text mt-2">
        {title}
      </h2>
    </header>
  );
}
```

- [ ] **Step 2: Create `components/ui/Tag.tsx`**

```tsx
type Props = {
  children: React.ReactNode;
};

export function Tag({ children }: Props) {
  return (
    <span className="inline-flex items-center font-mono text-xs px-2.5 py-1 rounded-full bg-bg-elev text-text-muted border border-border">
      {children}
    </span>
  );
}
```

- [ ] **Step 3: Create `components/ui/Card.tsx`**

```tsx
type Props = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: Props) {
  return (
    <div
      className={`rounded-lg border border-border bg-transparent p-6 transition-colors duration-200 hover:bg-bg-elev ${className}`}
    >
      {children}
    </div>
  );
}
```

- [ ] **Step 4: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 5: Commit**

```
git add components/ui/
git commit -m "feat: add UI primitives (SectionHeader, Tag, Card)"
```

---

## Task 5: Build scroll-spy hook

**Files:**
- Create: `lib/scroll-spy.ts`

- [ ] **Step 1: Create `lib/scroll-spy.ts`**

```ts
"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section id is currently most visible in the viewport.
 * Sections must have matching `id` attributes.
 */
export function useScrollSpy(sectionIds: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(sectionIds[0] ?? null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visibility = new Map<string, number>();

    const update = () => {
      let topId: string | null = null;
      let topRatio = 0;
      for (const [id, ratio] of visibility) {
        if (ratio > topRatio) {
          topRatio = ratio;
          topId = id;
        }
      }
      if (topId) setActiveId(topId);
    };

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visibility.set(id, entry.intersectionRatio);
          }
          update();
        },
        {
          rootMargin: "-30% 0px -50% 0px",
          threshold: [0, 0.25, 0.5, 0.75, 1],
        }
      );
      observer.observe(el);
      observers.push(observer);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, [sectionIds]);

  return activeId;
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```
git add lib/scroll-spy.ts
git commit -m "feat: add scroll-spy hook"
```

---

## Task 6: Build Sidebar (Sidebar, Nav, Socials)

**Files:**
- Create: `components/sidebar/Socials.tsx`
- Create: `components/sidebar/Nav.tsx`
- Create: `components/sidebar/Sidebar.tsx`

- [ ] **Step 1: Create `components/sidebar/Socials.tsx`**

```tsx
import { PROFILE } from "@/content/profile";

export function Socials() {
  return (
    <ul className="flex items-center gap-5 text-text-muted">
      <li>
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="GitHub"
        >
          GitHub
        </a>
      </li>
      <li>
        <a
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="LinkedIn"
        >
          LinkedIn
        </a>
      </li>
      <li>
        <a
          href={`mailto:${PROFILE.email}`}
          className="hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="Email"
        >
          Email
        </a>
      </li>
    </ul>
  );
}
```

- [ ] **Step 2: Create `components/sidebar/Nav.tsx`**

```tsx
"use client";

import { useScrollSpy } from "@/lib/scroll-spy";

const ITEMS: { id: string; label: string }[] = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const active = useScrollSpy(ITEMS.map((i) => i.id));

  return (
    <nav aria-label="Section navigation" className="mt-12">
      <ul className="space-y-3">
        {ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`group flex items-center gap-3 font-mono text-sm uppercase tracking-widest transition-colors ${
                  isActive ? "text-accent" : "text-text-muted hover:text-text"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-px transition-all duration-200 ${
                    isActive
                      ? "w-12 bg-accent"
                      : "w-6 bg-text-muted group-hover:w-10 group-hover:bg-text"
                  }`}
                />
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
```

- [ ] **Step 3: Create `components/sidebar/Sidebar.tsx`**

```tsx
import { PROFILE } from "@/content/profile";
import { Nav } from "./Nav";
import { Socials } from "./Socials";

export function Sidebar() {
  return (
    <aside className="lg:sticky lg:top-0 lg:h-screen lg:max-h-screen lg:py-24 flex flex-col justify-between py-12">
      <div>
        <h1 className="font-serif text-text leading-[0.95] text-[clamp(3.5rem,8vw,5.5rem)]">
          {PROFILE.name}
        </h1>
        <p className="mt-5 text-lg text-text max-w-md">{PROFILE.tagline}</p>
        <p className="mt-3 text-sm text-text-muted max-w-md">{PROFILE.status}</p>

        <div className="hidden lg:block">
          <Nav />
        </div>
      </div>

      <div className="mt-12 lg:mt-0">
        <Socials />
      </div>
    </aside>
  );
}
```

- [ ] **Step 4: Wire Sidebar into a temporary `page.tsx` to verify**

Overwrite `app/page.tsx` (temporarily):

```tsx
import { Sidebar } from "@/components/sidebar/Sidebar";

export default function Home() {
  return (
    <main className="mx-auto max-w-screen-xl px-6 lg:px-12 lg:grid lg:grid-cols-[5fr_7fr] lg:gap-16">
      <Sidebar />
      <div className="space-y-32 py-24">
        {/* Placeholder anchors so scroll-spy has something to track */}
        <section id="about" className="min-h-screen">About placeholder</section>
        <section id="services" className="min-h-screen">Services placeholder</section>
        <section id="experience" className="min-h-screen">Experience placeholder</section>
        <section id="projects" className="min-h-screen">Projects placeholder</section>
        <section id="testimonials" className="min-h-screen">Testimonials placeholder</section>
        <section id="contact" className="min-h-screen">Contact placeholder</section>
      </div>
    </main>
  );
}
```

- [ ] **Step 5: Verify in browser**

Run `npm run dev`. Open `http://localhost:3000`. Confirm:
- Desktop (≥1024px): sidebar is on the left and stays put as the right column scrolls.
- Sidebar nav highlights different items as you scroll.
- Mobile (resize browser to <1024px): sidebar appears at the top, nav is hidden, socials show below.
- Clicking a nav item smoothly scrolls to the matching section.

- [ ] **Step 6: Commit**

```
git add components/sidebar/ app/page.tsx
git commit -m "feat: add sidebar with scroll-spy nav and socials"
```

---

## Task 7: About section

**Files:**
- Create: `components/sections/About.tsx`

- [ ] **Step 1: Create `components/sections/About.tsx`**

```tsx
import { SectionHeader } from "@/components/ui/SectionHeader";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
      <SectionHeader id="about-title" label="About" title="What I do" />
      <div className="space-y-5 text-text-muted leading-relaxed max-w-2xl">
        <p>
          I'm a senior full-stack developer who builds AI-powered products end to end. For the
          last three years I've been a consultant at <span className="text-text">Scott Logic</span>,
          deployed onto high-stakes work for clients like one of Europe's largest energy
          companies and the UK government — building trading widgets, data pipelines, and
          public-facing planning tools.
        </p>
        <p>
          Alongside client work I build my own SaaS products (currently{" "}
          <span className="text-text">FunderReady</span>, an AI bid-review platform) and mentor
          graduate engineers. I take ownership of complex problems, communicate clearly with
          stakeholders, and consistently leave teams in a better state than I found them.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add About to `app/page.tsx`**

Replace the `about` placeholder section in `app/page.tsx`:

```tsx
import { About } from "@/components/sections/About";
// ...
// Inside the right column, replace the About placeholder with:
<About />
```

(Leave the other placeholders for now — they'll be replaced in later tasks.)

- [ ] **Step 3: Verify in browser**

Confirm the About section renders with:
- `— ABOUT` label in mono, accent colour
- "What I do" serif heading
- Two paragraphs of muted body copy
- Highlighted spans ("Scott Logic", "FunderReady") in primary text colour

- [ ] **Step 4: Commit**

```
git add components/sections/About.tsx app/page.tsx
git commit -m "feat: add About section"
```

---

## Task 8: Services section

**Files:**
- Create: `components/sections/Services.tsx`

- [ ] **Step 1: Create `components/sections/Services.tsx`**

```tsx
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { SERVICES } from "@/content/services";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24">
      <SectionHeader id="services-title" label="Services" title="How I can help" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SERVICES.map((service) => (
          <Card key={service.title}>
            <h3 className="font-serif text-xl text-text">{service.title}</h3>
            <p className="mt-3 text-sm text-text-muted leading-relaxed">{service.body}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Replace Services placeholder in `app/page.tsx`**

Import and use `<Services />` in place of the placeholder.

- [ ] **Step 3: Verify in browser**

Confirm four service cards render in a 2x2 grid on desktop, stacked on mobile. Hovering a card warms the background.

- [ ] **Step 4: Commit**

```
git add components/sections/Services.tsx app/page.tsx
git commit -m "feat: add Services section"
```

---

## Task 9: Experience section

**Files:**
- Create: `components/sections/Experience.tsx`

- [ ] **Step 1: Create `components/sections/Experience.tsx`**

```tsx
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import { EXPERIENCE } from "@/content/experience";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24">
      <SectionHeader id="experience-title" label="Experience" title="Where I've worked" />
      <ol className="space-y-2">
        {EXPERIENCE.map((entry) => (
          <li key={`${entry.dates}-${entry.role}`}>
            <article className="group grid grid-cols-1 md:grid-cols-[10rem_1fr] gap-3 md:gap-6 rounded-lg p-4 -mx-4 transition-colors duration-200 hover:bg-bg-elev">
              <p className="font-mono text-xs uppercase tracking-widest text-text-muted md:pt-1">
                {entry.dates}
              </p>
              <div>
                <h3 className="font-serif text-lg text-text group-hover:text-accent transition-colors">
                  {entry.role}{" "}
                  <span className="text-text-muted font-sans text-sm">· {entry.client}</span>
                </h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed">{entry.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
```

- [ ] **Step 2: Replace Experience placeholder in `app/page.tsx`**

- [ ] **Step 3: Verify in browser**

Confirm:
- 5 experience entries render in chronological order (newest first).
- Each row has dates on the left (or top on mobile) and content on the right.
- Hovering a row warms the background and turns the role title accent-coloured.
- Tech tags render as small mono chips.

- [ ] **Step 4: Commit**

```
git add components/sections/Experience.tsx app/page.tsx
git commit -m "feat: add Experience section"
```

---

## Task 10: Projects section

**Files:**
- Create: `components/sections/Projects.tsx`

- [ ] **Step 1: Create `components/sections/Projects.tsx`**

```tsx
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import { PROJECTS } from "@/content/projects";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24">
      <SectionHeader id="projects-title" label="Projects" title="What I've shipped" />
      <div className="space-y-4">
        {PROJECTS.map((project) => {
          const inner = (
            <article className="group rounded-lg border border-border p-6 transition-colors duration-200 hover:bg-bg-elev">
              <header className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl text-text group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                {project.status && (
                  <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                    {project.status}
                  </span>
                )}
                {project.href && (
                  <span
                    aria-hidden="true"
                    className="font-mono text-text-muted group-hover:text-accent transition-colors"
                  >
                    ↗
                  </span>
                )}
              </header>
              <p className="mt-3 text-sm text-text-muted leading-relaxed">{project.body}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </article>
          );

          return project.href ? (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-lg"
            >
              {inner}
            </a>
          ) : (
            <div key={project.title}>{inner}</div>
          );
        })}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Replace Projects placeholder in `app/page.tsx`**

- [ ] **Step 3: Verify in browser**

Confirm:
- Two project cards render.
- FunderReady shows the "Work in progress" status, no link arrow.
- MyJourney shows a `↗` arrow, and the whole card links to `myjourney.pt` (open in new tab to confirm).
- Hover warms the card background and turns the title accent-coloured.

- [ ] **Step 4: Commit**

```
git add components/sections/Projects.tsx app/page.tsx
git commit -m "feat: add Projects section"
```

---

## Task 11: Testimonials section

**Files:**
- Create: `components/sections/Testimonials.tsx`

- [ ] **Step 1: Create `components/sections/Testimonials.tsx`**

```tsx
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TESTIMONIALS } from "@/content/testimonials";

export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="scroll-mt-24">
      <SectionHeader
        id="testimonials-title"
        label="Testimonials"
        title="What people say"
      />
      <div className="space-y-6">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={i}
            className="rounded-lg border border-border bg-transparent p-6 md:p-8"
          >
            <span
              aria-hidden="true"
              className="font-serif text-5xl text-accent leading-none block -mb-3"
            >
              &ldquo;
            </span>
            <blockquote>
              <p className="font-serif italic text-lg text-text leading-relaxed">{t.quote}</p>
            </blockquote>
            <figcaption className="mt-4 font-mono text-xs uppercase tracking-widest text-text-muted">
              — {t.name}, {t.role}, {t.company}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Replace Testimonials placeholder in `app/page.tsx`**

- [ ] **Step 3: Verify in browser**

Confirm:
- Three testimonial cards render with a large accent-coloured opening quote.
- Quote body is serif italic.
- Attribution is mono uppercase, in muted colour.

- [ ] **Step 4: Commit**

```
git add components/sections/Testimonials.tsx app/page.tsx
git commit -m "feat: add Testimonials section"
```

---

## Task 12: Contact section + API route

**Files:**
- Create: `app/api/contact/route.ts`
- Create: `components/sections/Contact.tsx`

- [ ] **Step 1: Create `app/api/contact/route.ts`**

```ts
import { NextResponse } from "next/server";

type Payload = {
  name?: string;
  email?: string;
  message?: string;
};

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, message } = body;
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // v1 placeholder: log and succeed. Wire to Resend in a follow-up.
  console.log("[contact] submission", { name, email, message });

  return NextResponse.json({ ok: true });
}
```

- [ ] **Step 2: Create `components/sections/Contact.tsx`**

```tsx
"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROFILE } from "@/content/profile";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24">
      <SectionHeader id="contact-title" label="Contact" title="Let's build something." />
      <p className="text-text-muted leading-relaxed max-w-2xl mb-8">
        Currently taking on select freelance engagements — AI integrations, full-stack SaaS, and
        senior consulting. Drop me a line and I'll get back to you within a day or two. Or reach
        me directly at{" "}
        <a
          href={`mailto:${PROFILE.email}`}
          className="text-text underline decoration-accent underline-offset-4 hover:text-accent"
        >
          {PROFILE.email}
        </a>
        .
      </p>

      <form onSubmit={onSubmit} className="space-y-4 max-w-xl" noValidate>
        <div>
          <label htmlFor="name" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-1">
            Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-bg-elev border border-border rounded px-3 py-2 text-text focus:outline-none focus:border-accent"
          />
        </div>

        <div>
          <label htmlFor="email" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-bg-elev border border-border rounded px-3 py-2 text-text focus:outline-none focus:border-accent"
          />
        </div>

        <div>
          <label htmlFor="message" className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-1">
            Message
          </label>
          <textarea
            id="message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-bg-elev border border-border rounded px-3 py-2 text-text focus:outline-none focus:border-accent resize-y"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="font-mono text-sm uppercase tracking-widest border border-accent text-accent px-5 py-2 rounded hover:bg-accent hover:text-bg transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>

        <p aria-live="polite" className="text-sm">
          {status === "success" && (
            <span className="text-accent">Thanks — I'll be in touch shortly.</span>
          )}
          {status === "error" && (
            <span className="text-accent">
              Something went wrong. Email me directly at {PROFILE.email}.
            </span>
          )}
        </p>
      </form>
    </section>
  );
}
```

- [ ] **Step 3: Replace Contact placeholder in `app/page.tsx`**

- [ ] **Step 4: Verify in browser**

Confirm:
- Contact section renders with the inline email link styled with an accent underline.
- Form has three fields (name, email, message) and a "Send message" button.
- Submitting a filled form changes the button to "Sending…" briefly and then shows a success message.
- Reloading the page and submitting an empty form is blocked by HTML5 validation (`required`).
- Check the terminal running `npm run dev` — it should log the submission via `console.log`.

- [ ] **Step 5: Commit**

```
git add app/api/contact/route.ts components/sections/Contact.tsx app/page.tsx
git commit -m "feat: add Contact section with placeholder API route"
```

---

## Task 13: Compose final `app/page.tsx`

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Replace `app/page.tsx` with the final composition**

Overwrite `app/page.tsx`:

```tsx
import { Sidebar } from "@/components/sidebar/Sidebar";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="mx-auto max-w-screen-xl px-6 lg:px-12 lg:grid lg:grid-cols-[5fr_7fr] lg:gap-16">
      <Sidebar />
      <div className="space-y-24 lg:py-24">
        <About />
        <Services />
        <Experience />
        <Projects />
        <Testimonials />
        <Contact />
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Verify the full page renders end-to-end**

Run `npm run dev`. Scroll the full page from top to bottom. Confirm:
- All six sections render with their content.
- Sidebar nav highlights the correct active section as you scroll.
- Clicking any nav item scrolls smoothly to the target section.

- [ ] **Step 3: Commit**

```
git add app/page.tsx
git commit -m "feat: compose final page layout"
```

---

## Task 14: Responsive and accessibility polish

**Files:**
- Modify: `app/globals.css` (if needed)
- Modify: any component file that fails the checks below

This task is a polish pass — only edit files that fail a check. Do not refactor unrelated code.

- [ ] **Step 1: Desktop visual check (≥1280px)**

Open at full width. Confirm:
- Two-column layout with sticky sidebar.
- Comfortable reading line-length in the right column (not wider than ~70 characters of body copy).
- No horizontal scroll.

- [ ] **Step 2: Tablet visual check (768–1023px)**

Resize browser. Confirm:
- Layout collapses to single column.
- Sidebar content renders at the top (name large, tagline, status, socials).
- Nav is hidden (it's only `lg:` and up).
- Sections render below the sidebar with appropriate spacing.

- [ ] **Step 3: Mobile visual check (<768px)**

Resize browser to ~375px wide. Confirm:
- Hero name fits without overflowing (`clamp` should handle it).
- Service cards stack to a single column.
- Experience rows stack (dates above, content below).
- Form inputs are full-width and tappable.

- [ ] **Step 4: Keyboard navigation check**

Press Tab from the top of the page. Confirm:
- Focus moves through socials, nav items (on desktop), section links, project links, form fields, submit button.
- Every focused element shows a visible accent-coloured focus ring.
- Pressing Enter on a nav item scrolls to that section.

- [ ] **Step 5: Reduced-motion check**

In browser devtools, enable "prefers-reduced-motion: reduce" (Chrome: Rendering panel). Confirm:
- Scrolling via nav-click is instant (not smooth).
- Hover transitions still work but are near-instant.

- [ ] **Step 6: TypeScript and lint check**

Run:
```
npx tsc --noEmit
npm run lint
```
Expected: no errors.

- [ ] **Step 7: Production build check**

Run: `npm run build`
Expected: build succeeds, no errors. Output shows the single `/` route plus the `/api/contact` route.

- [ ] **Step 8: Commit (only if you changed files)**

```
git add -A
git commit -m "fix: responsive and accessibility polish"
```

---

## Task 15: Final manual verification

This task has no code or commit. It's a checklist to walk through end-to-end before declaring the v1 draft done.

- [ ] **Step 1: Restart dev server cleanly**

Stop any running `npm run dev`, run it fresh. Open `http://localhost:3000`.

- [ ] **Step 2: Run the user-journey checklist**

Confirm each:
- [ ] Page loads in under 2 seconds on first visit.
- [ ] Hero name "George Goodall" renders large in Fraunces serif.
- [ ] Tagline reads "Senior full-stack developer building AI-powered products."
- [ ] Sidebar nav lists: About, Services, Experience, Projects, Testimonials, Contact.
- [ ] Scrolling highlights the matching nav item.
- [ ] Each section renders the content from the spec.
- [ ] FunderReady appears in Projects with "Work in progress" status.
- [ ] MyJourney project links externally to `myjourney.pt`.
- [ ] Testimonials show three placeholder cards (intentionally — not real quotes yet).
- [ ] Contact form submits successfully and logs to the dev-server terminal.
- [ ] All external links (GitHub, LinkedIn, MyJourney) open in a new tab.
- [ ] No console errors in browser devtools.

- [ ] **Step 3: Pre-launch reminders (do not fix in v1 — just log them)**

Output a final summary listing follow-ups the user must handle before public launch:
- Register/confirm the email domain (`hello@georgegoodall.dev` is a placeholder).
- Replace testimonial placeholders with real quotes.
- Wire the contact API to a real email service (Resend recommended).
- Deploy to Vercel and configure the production domain.
- Optional: add OG image, favicon set, analytics.
