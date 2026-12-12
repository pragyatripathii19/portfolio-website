# Architecture

## Overview

The portfolio is a **static, single-page Next.js app** (App Router). At build time Next.js pre-renders the page to
HTML; in the browser, a few client components add interactivity (animations, scroll-spy, copy buttons, custom
cursor). There is no server-side logic, API or database.

```
lib/content.ts ──► components/sections/* ──► app/page.tsx ──► static HTML
   (data)              (presentation)          (composition)
```

## Principles

1. **Content is separate from presentation.** Every visible string, number and link lives in
   `frontend/lib/content.ts`. Components never hard-code copy, so updating the site doesn't mean touching JSX.
2. **Typed content.** `lib/types.ts` defines the shape of each content block, so a typo or missing field
   fails the build instead of silently breaking the page.
3. **One design system.** Colours are Tailwind theme tokens defined once in `app/globals.css`
   (`text-ink`, `bg-forest`, `border-line`, …). See [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).
4. **Small, single-purpose components**, grouped by role (below). Each file opens with a comment describing
   what it renders.
5. **Server components by default.** Only files that need browser APIs or state start with `"use client"`.

## Folder structure (`frontend/`)

| Path                          | Responsibility                                                              |
| ----------------------------- | --------------------------------------------------------------------------- |
| `app/layout.tsx`              | HTML shell, fonts (`next/font`), SEO metadata                               |
| `app/page.tsx`                | Composes the page: lists sections in display order                          |
| `app/globals.css`             | Design tokens, base styles, reusable effect classes, reduced-motion rules   |
| `components/layout/`          | Page-level chrome shared by all sections: `Nav`, `Footer`, `Cursor`, `ScrollProgress` |
| `components/sections/`        | One component per page section; `work/` holds the case-study sub-parts      |
| `components/ui/`              | Generic building blocks with no content of their own                       |
| `lib/content.ts`              | All site content                                                            |
| `lib/types.ts`                | TypeScript types for the content                                            |
| `lib/motion.ts`               | Shared animation constants (`EASE`, `STAGGER`)                              |
| `public/`                     | Static files served from `/` (photo, resume, favicon, `logos/`)             |

### UI building blocks

| Component        | Purpose                                                               |
| ---------------- | --------------------------------------------------------------------- |
| `Container`      | Max-width (1100px) wrapper with responsive padding                    |
| `Reveal`         | Fade/blur-in on scroll (or on mount); variants `hero/section/bullet`  |
| `ListRow`        | Compact icon/seal + text card shared by Education and Recognition     |
| `Section`        | The shell every section uses: numbered kicker + h2 + one-line intro + optional aside; also exports `SubLabel`, `Accent` |
| `Rich`           | Renders `**bold**` and `==highlight==` markers from content strings   |
| `RotatingStamp`  | Spinning circular badge on the hero photo                             |
| `CopyButton`     | Copy-to-clipboard with "Copied" confirmation                          |
| `BrandIcons`     | Inline SVG logos (LinkedIn, GitHub, Kaggle, Medium)                   |
| `Logo`           | Organisation logo from `public/logos` at a fixed height (`lib/logos.ts`) |

### Client vs server components

Client (`"use client"`): `Nav`, `Footer`, `Cursor`, `ScrollProgress`, `Hero`, `Reveal`, `CopyButton`. Everything else renders on the server and ships no JavaScript of its own.

## Page sections (in order)

The order follows what a recruiter needs: **who → proof → track record → toolkit → credentials → contact**.
Each fact appears once, in the section that explains it best (big numbers live in the case studies;
Experience links to them rather than repeating them).

| Section               | File                          | Anchor        |
| --------------------- | ----------------------------- | ------------- |
| Hero                  | `sections/Hero.tsx`           | `#about`      |
| Keyword ticker        | `sections/Marquee.tsx`        | –             |
| 01 Work (tabs)        | `sections/Work.tsx` → `work/CaseStudyTabs.tsx` | `#work` (+ `#<case-study-id>` opens a tab) |
| 02 Experience         | `sections/Experience.tsx`     | `#experience` |
| 03 Skills             | `sections/Skills.tsx`         | `#skills`     |
| 04 Education          | `sections/Education.tsx`      | `#education`  |
| 05 Recognition        | `sections/Recognition.tsx`    | `#recognition` |
| 06 Writing (carousel) | `sections/Writing.tsx`        | `#writing` (hidden until a post is published) |
| 07 Contact            | `sections/Contact.tsx`        | `#contact`    |

To add a section: create `components/sections/NewSection.tsx`, add its data to `lib/content.ts` (and a type to
`lib/types.ts`), then place it in `app/page.tsx`. If it should appear in the navbar, give the `<section>` an `id`
and add it to `navLinks` in `content.ts`.

## Adding a backend later

The site currently needs no backend. If one becomes necessary (e.g. a contact form that sends email, a
view counter), there are two options:

- **Small needs:** Next.js [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) in
  `frontend/app/api/…` — no extra service to deploy.
- **Larger needs:** a separate service in a top-level `backend/` folder (e.g. FastAPI), deployed on its own,
  with its URL passed to the frontend through an environment variable.
