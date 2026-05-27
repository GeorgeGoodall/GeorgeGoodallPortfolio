# Project Card GitHub Link Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an optional `githubUrl` field to the `Project` type and render it as a GitHub icon link in the card header alongside the existing live-site arrow.

**Architecture:** Add `githubUrl?: string` to the `Project` type, remove the whole-card `<a>` wrapper (cards are always `<div>`), and place both the live-site `↗` and a GitHub SVG icon as separate `<a>` links in the card header's right side.

**Tech Stack:** TypeScript, React, Tailwind CSS (no new dependencies)

---

### Task 1: Add `githubUrl` to the Project type and data

**Files:**
- Modify: `content/projects.ts`

- [ ] **Step 1: Add `githubUrl` to the `Project` type**

In `content/projects.ts`, update the type definition:

```ts
export type Project = {
  title: string;
  body: string;
  tags: string[];
  href?: string;
  githubUrl?: string;
  status?: string;
  role: string;
  roleDetail?: string;
};
```

- [ ] **Step 2: Populate `githubUrl` for relevant projects**

Add `githubUrl` entries to whichever projects in `PROJECTS` have public repos. Leave it absent (don't set it to `""`) for private or non-open-source projects. Example entries to fill in with real URLs:

```ts
{
  title: "Grounded - Short form content blocker",
  // ... existing fields ...
  githubUrl: "https://github.com/<your-username>/grounded",
},
```

- [ ] **Step 3: Commit**

```bash
git add content/projects.ts
git commit -m "feat: add githubUrl field to Project type"
```

---

### Task 2: Update the Projects component

**Files:**
- Modify: `components/sections/Projects.tsx`

- [ ] **Step 1: Remove the whole-card `<a>` wrapper**

Replace the conditional render at the bottom of the map (lines 49–61) so every card is always a `<div>`:

```tsx
return (
  <div key={project.title}>
    {inner}
  </div>
);
```

Delete the `project.href ?` ternary and the outer `<a>` wrapper entirely.

- [ ] **Step 2: Add the GitHub SVG icon component inline**

Add this small inline SVG constant above the `Projects` function (or directly inline in the JSX — either works):

```tsx
const GitHubIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    width="16"
    height="16"
    fill="currentColor"
  >
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
      0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
      -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87
      2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95
      0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12
      0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27
      .68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82
      .44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15
      0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48
      0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);
```

- [ ] **Step 3: Update the card header to show icon links**

Replace the existing `<header>` block (currently lines 14–31 in `components/sections/Projects.tsx`) with:

```tsx
<header className="flex items-baseline justify-between gap-4">
  <h3 className="font-serif text-2xl text-text group-hover:text-accent transition-colors">
    {project.title}
  </h3>
  <div className="flex items-center gap-3 shrink-0">
    {project.status && (
      <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
        {project.status}
      </span>
    )}
    {project.href && (
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.title} live site`}
        className="font-mono text-text-muted hover:text-accent transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        ↗
      </a>
    )}
    {project.githubUrl && (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.title} GitHub repository`}
        className="text-text-muted hover:text-accent transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        <GitHubIcon />
      </a>
    )}
  </div>
</header>
```

- [ ] **Step 4: Remove the focus-visible class from the old `<a>` wrapper**

Since the whole-card `<a>` wrapper is gone, the `focus-visible:outline` class on it is no longer needed. Verify there are no leftover references to it in the file.

- [ ] **Step 5: Commit**

```bash
git add components/sections/Projects.tsx
git commit -m "feat: render GitHub icon link in project card header"
```

---

### Task 3: Verify in the browser

- [ ] **Step 1: Start the dev server**

```bash
npm run dev
```

Navigate to `http://localhost:3000` and scroll to the Projects section.

- [ ] **Step 2: Check each project card**

- A project with only `href` → shows `↗` icon only
- A project with only `githubUrl` → shows GitHub icon only
- A project with both → shows `↗` and GitHub icon side by side
- A project with neither → no icons shown, no empty space
- Hovering a card → `bg-bg-elev` still applies to the card body
- Clicking `↗` or GitHub icon → opens correct URL in a new tab

- [ ] **Step 3: Commit if any fixes were needed, otherwise done**
