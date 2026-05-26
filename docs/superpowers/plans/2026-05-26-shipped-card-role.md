# Shipped Card Role Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a role label and optional detail paragraph to each "What I've Shipped" project card.

**Architecture:** Extend the `Project` type with `role: string` and `roleDetail?: string`, populate the existing project entries, then update the card template to render the role label directly below the title and the optional detail between the description and tags.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS

---

### Task 1: Extend the Project type and populate existing entries

**Files:**
- Modify: `content/projects.ts`

- [ ] **Step 1: Add the new fields to the `Project` type**

Replace the existing type definition:

```ts
export type Project = {
  title: string;
  body: string;
  tags: string[];
  href?: string;
  status?: string;
  role: string;
  roleDetail?: string;
};
```

- [ ] **Step 2: Add `role` (and `roleDetail` where needed) to every entry**

Update the `PROJECTS` array so every object has a `role` value. Adjust the values to accurately reflect your contribution:

```ts
export const PROJECTS: Project[] = [
  {
    title: "FunderReady",
    body: "Full-stack SaaS that prepares and reviews funding applications against fund criteria. Multi-stage Claude pipeline for criteria extraction, fund matching, and scored feedback. Stripe billing, Inngest background jobs, and community fund sharing with admin approval.",
    tags: ["Next.js", "TypeScript", "Supabase", "Stripe", "Inngest", "Claude API"],
    status: "Work in progress",
    role: "Solo Developer",
  },
  {
    title: "MyJourney",
    body: "Multi-language web platform helping users process unfulfilled wishes for children. Auth, progress tracking, data anonymisation, and email workflows. Built for the Cardiff University Psychology department; contract extended twice.",
    tags: ["React", "Node", "SQL"],
    href: "https://myjourney.pt",
    role: "Solo Developer",
  },
];
```

- [ ] **Step 3: Verify TypeScript is happy**

Run:
```bash
npx tsc --noEmit
```

Expected: no errors. If you see `Property 'role' is missing`, you missed an entry — add the field.

- [ ] **Step 4: Commit**

```bash
git add content/projects.ts
git commit -m "feat: add role and roleDetail fields to Project type"
```

---

### Task 2: Render the role label and optional detail in the card

**Files:**
- Modify: `components/sections/Projects.tsx`

- [ ] **Step 1: Add the role label below the title**

Inside the `<article>` element, add a `<p>` for the role directly after the closing `</header>` tag and before the body `<p>`:

```tsx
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
  <p className="mt-1 font-mono text-xs uppercase tracking-widest text-text-muted">
    {project.role}
  </p>
  <p className="mt-3 text-sm text-text-muted leading-relaxed">{project.body}</p>
  {project.roleDetail && (
    <p className="mt-3 border-l-2 border-border pl-3 text-sm text-text-muted leading-relaxed">
      {project.roleDetail}
    </p>
  )}
  <div className="mt-4 flex flex-wrap gap-2">
    {project.tags.map((tag) => (
      <Tag key={tag}>{tag}</Tag>
    ))}
  </div>
</article>
```

- [ ] **Step 2: Verify TypeScript is happy**

Run:
```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Start the dev server and visually verify the cards**

Run:
```bash
npm run dev
```

Open `http://localhost:3000` and scroll to "What I've Shipped". Check:
- Role label appears below the title in monospace uppercase
- No `roleDetail` is shown for solo projects (FunderReady, MyJourney have none)
- If you add a `roleDetail` to one entry temporarily, the bordered paragraph appears between the description and tags

- [ ] **Step 4: Commit**

```bash
git add components/sections/Projects.tsx
git commit -m "feat: render role label and detail in shipped project cards"
```
