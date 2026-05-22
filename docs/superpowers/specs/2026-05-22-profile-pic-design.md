# Profile Picture — Design Spec

**Date:** 2026-05-22
**Status:** Approved

## Goal

Display a circular profile photo to the left of the name heading in the sidebar.

## Changes

### 1. Move image file

`profilePic.jpeg` (project root) → `public/images/profilePic.jpeg`

Next.js serves everything under `public/` as static assets. `public/images/` is the conventional location for site images.

### 2. Update Sidebar component

**File:** `components/sidebar/Sidebar.tsx`

Wrap the `<h1>` name heading in a `flex items-center gap-5` container and prepend a `next/image` `<Image>` component:

- Size: `w-20 h-20` (80×80 px)
- Shape: `rounded-full overflow-hidden`
- Fit: `object-cover`
- Alt: person's name (pulled from `PROFILE.name`)
- Src: `/images/profilePic.jpeg`

No other files need changing.

## Non-goals

- Responsive size adjustments beyond what Tailwind flex handles naturally
- Border/ring styling (can be added later if desired)
