# Profile Picture Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a circular profile photo to the left of the name heading in the sidebar, and move the image file to the correct public assets location.

**Architecture:** Move `profilePic.jpeg` from the project root to `public/images/` so Next.js serves it as a static asset. Update `Sidebar.tsx` to render a `next/image` `<Image>` beside the `<h1>` using a flex row container.

**Tech Stack:** Next.js 16 (`next/image`), React 19, Tailwind CSS v4

---

### Task 1: Move the image file

**Files:**
- Move: `profilePic.jpeg` → `public/images/profilePic.jpeg`

- [ ] **Step 1: Create the destination directory and move the file**

Run from the project root:
```bash
mkdir -p public/images
mv profilePic.jpeg public/images/profilePic.jpeg
```

On Windows PowerShell:
```powershell
New-Item -ItemType Directory -Force public\images
Move-Item profilePic.jpeg public\images\profilePic.jpeg
```

- [ ] **Step 2: Verify the file is in place**

Run:
```powershell
Test-Path public\images\profilePic.jpeg
```
Expected: `True`

- [ ] **Step 3: Commit**

```bash
git add public/images/profilePic.jpeg
git rm profilePic.jpeg
git commit -m "chore: move profilePic.jpeg to public/images"
```

---

### Task 2: Render the circular profile pic in the Sidebar

**Files:**
- Modify: `components/sidebar/Sidebar.tsx`

- [ ] **Step 1: Update `Sidebar.tsx`**

Replace the entire file content with:

```tsx
import Image from "next/image";
import { PROFILE } from "@/content/profile";
import { Nav } from "./Nav";
import { Socials } from "./Socials";

export function Sidebar() {
  return (
    <aside className="lg:sticky lg:top-0 lg:h-screen lg:max-h-screen lg:py-24 flex flex-col justify-between py-12">
      <div>
        <div className="flex items-center gap-5 mb-6">
          <div className="relative w-20 h-20 shrink-0 rounded-full overflow-hidden">
            <Image
              src="/images/profilePic.jpeg"
              alt={PROFILE.name}
              fill
              className="object-cover"
            />
          </div>
          <h1 className="font-serif text-text leading-[0.95] text-[clamp(2rem,5vw,3.5rem)]">
            {PROFILE.name}
          </h1>
        </div>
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

> **Note on font size:** The name heading is scaled down slightly (`clamp(2rem,5vw,3.5rem)`) from the original (`clamp(3.5rem,8vw,5.5rem)`) because it now shares horizontal space with the image. Adjust the clamp values to taste after visual review.

- [ ] **Step 2: Start the dev server and visually verify**

Run:
```bash
npm run dev
```

Open `http://localhost:3000`. Check:
- Profile pic appears as a circle to the left of the name
- Image fills the circle without distortion
- Layout holds on narrow viewport (mobile)
- No layout shift or broken image (check browser console for errors)

- [ ] **Step 3: Commit**

```bash
git add components/sidebar/Sidebar.tsx
git commit -m "feat: add circular profile pic to sidebar"
```
