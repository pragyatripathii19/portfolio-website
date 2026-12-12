# Design system

The visual language is adapted from the reference site in [reference.txt](reference.txt): a warm cream
"graph paper" background, near-black ink, a single forest-green accent and soft, springy motion.

## Colours

Defined once in `frontend/app/globals.css` (`@theme`) and used as Tailwind classes — `text-ink`, `bg-forest/25`,
`border-line`, etc. Change a hex value there to re-theme the whole site.

| Token          | Hex       | Used for                                   |
| -------------- | --------- | ------------------------------------------ |
| `ink`          | `#1A1A14` | Headings, primary text, dark surfaces      |
| `body`         | `#4A4A3A` | Paragraph text                             |
| `muted`        | `#8A8A78` | Dates, meta text                           |
| `faint`        | `#C3C3B8` | Inline separators                          |
| `forest`       | `#3D5C35` | Brand accent: buttons, labels, highlights  |
| `forest-light` | `#4F7542` | Accent hover                               |
| `sage`         | `#EDF2EB` | Soft accent backgrounds (chips, roadmap)   |
| `sage-line`    | `#C3D4BF` | Soft accent borders                        |
| `line`         | `#E2DDD4` | Default borders and dividers               |
| `cream`        | `#F5F2EB` | Page background                            |
| `paper`        | `#FAFAF8` | Alternate card background                  |

## Typography

| Role            | Font                        | Notes                                        |
| --------------- | --------------------------- | -------------------------------------------- |
| Everything      | **DM Sans** 300–900         | Headings 800–900, tight `-0.03em` tracking   |
| Accent words    | **DM Serif Display** italic | One word per heading, in `forest` green      |
| Labels / code   | System monospace            | Terminal line, case-study table labels       |

Fonts are self-hosted at build time via `next/font` (no request to Google at runtime).

## Layout

- Content width: **1100px** max (`<Container>`), padding `16 / 24 / 32px` by breakpoint.
- **Every section uses `<Section>`** (`components/ui/Section.tsx`): same padding (`py-12 sm:py-16`), a numbered
  kicker (`01 · WORK`), an h2 at one size (`clamp(1.6rem, 3vw, 2.25rem)`) and at most one line of intro.
  Sub-headings inside a section use `<SubLabel>`; one word per title may use `<Accent>` (green serif italic).
- **Keep it short:** secondary detail goes behind an interaction — tabs (Work), a "Details" fold
  (older roles), an accordion (Skills), a carousel (Writing) — rather than making the page longer.
- No dark boxes; no one-off visuals that only one section uses.
- Cards: white, `border-line`, 12–14px radius.

## Motion

All timings use the same easing curve, `EASE = [0.22, 1, 0.36, 1]`, from `lib/motion.ts`.

| Effect                       | Where                       | Implementation                 |
| ---------------------------- | --------------------------- | ------------------------------ |
| Fade + un-blur on scroll     | Most blocks                 | `<Reveal>` (Framer Motion)     |
| Card lift + corner dots      | Cards                       | `.card-lift` (CSS)             |
| Button scale                 | Buttons                     | `.btn-scale` (CSS)             |
| Floating photo / spinning seal | Hero                      | `.stamp-float`, `.badge-rotate`|
| Infinite ticker              | Under hero                  | `.marquee-track`               |
| Active nav underline         | Navbar                      | `.nav-link`                    |
| Custom cursor                | Mouse devices only          | `<Cursor>`                     |
| Numbered accordion           | Skills                      | `<Skills>` (Framer Motion height) |
| Highlighter marks            | `==text==` in content       | `.highlight`                   |
| Case-study tabs              | Work                        | `<CaseStudyTabs>` (sliding underline, crossfade) |
| Details fold                 | Older roles in Experience   | `FoldedBullets` in `Experience.tsx` |
| Swipe carousel               | Writing                     | CSS scroll-snap + `.carousel-fade` edge mask |

Visitors with "reduce motion" turned on in their OS get no looping animations
(`prefers-reduced-motion` block in `globals.css`).
