# Social Icons Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace text-based GitHub, LinkedIn, and Email links in `Socials.tsx` with SVG icons from `react-icons`, styled to match the site's existing hover animations.

**Architecture:** Install `react-icons`, import `FaGithub` and `FaLinkedin` from `react-icons/fa` and `MdEmail` from `react-icons/md`, replace the text content inside each `<a>` with the icon component. All existing classes, `aria-label` attributes, and link hrefs stay in place; add `hover:-translate-y-0.5 transition-all duration-200` to the anchor for the lift effect.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS v4, `react-icons`

---

### Task 1: Install react-icons

**Files:**
- Modify: `package.json` (dependency added by npm)

- [ ] **Step 1: Install the package**

```bash
npm install react-icons
```

Expected output: `added N packages` with no errors. `react-icons` appears in `dependencies` in `package.json`.

- [ ] **Step 2: Verify installation**

```bash
node -e "require('react-icons/fa')"
```

Expected: no output (module resolves without error).

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: add react-icons dependency"
```

---

### Task 2: Replace text links with icons in Socials.tsx

**Files:**
- Modify: `components/sidebar/Socials.tsx`

- [ ] **Step 1: Update the component**

Replace the entire contents of `components/sidebar/Socials.tsx` with:

```tsx
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { PROFILE } from "@/content/profile";

export function Socials() {
  return (
    <ul className="flex items-center gap-5 text-text-muted">
      <li>
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="GitHub"
        >
          <FaGithub className="w-5 h-5" />
        </a>
      </li>
      <li>
        <a
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="LinkedIn"
        >
          <FaLinkedin className="w-5 h-5" />
        </a>
      </li>
      <li>
        <a
          href={`mailto:${PROFILE.email}`}
          className="hover:text-accent hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="Email"
        >
          <MdEmail className="w-5 h-5" />
        </a>
      </li>
    </ul>
  );
}
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Run dev server and verify visually**

```bash
npm run dev
```

Open `http://localhost:3000` and confirm:
- Three icons appear in the sidebar footer (GitHub Octocat, LinkedIn mark, envelope)
- Each icon is ~20px and `text-text-muted` coloured by default
- Hovering lifts the icon slightly upward and turns it terracotta (`#B5481E`)
- Tab-focusing each icon shows the terracotta focus ring
- No text labels are visible

- [ ] **Step 4: Commit**

```bash
git add components/sidebar/Socials.tsx
git commit -m "feat: replace social text links with icons"
```
