# Content guide

Everything you see on the site comes from **`frontend/lib/content.ts`**. Edit it, save, and the dev server
reloads automatically. The file is split into labelled blocks that match the page sections.

## Editorial rules

The page is written for a recruiter skimming for 10 seconds. Keep it that way:

1. **Say each fact once**, where it's best explained. Numbers belong in the case-study stats; Experience
   bullets link to the case study (`link: "#theme-discovery"`) instead of repeating them.
2. **Show, don't claim.** A result ("−40% QA reporting time") beats an adjective ("strong communicator").
3. **Keep it short:** case-study subheads are one sentence, at most 5 tech chips per card, at most 3 bullets per role.
4. **Keep ION details general**: no exact internal figures, internal tool names or team names.
5. **No phone number on the site.** It's in the resume PDF.

## Formatting rules

- **Bold:** wrap words in double asterisks — `"Cut QA time by **40%**"`.
- **Highlight:** wrap words in double equals — `"==the line you'd quote=="` — for a sage highlighter stroke.
- **Hide a link:** set it to `""` in `profile.links`; every place that uses it (Recognition, footer) hides it.
- **Icons** are [Lucide](https://lucide.dev/icons) components, not emoji: import the icon at the top of
  `content.ts` (e.g. `Trophy`) and use it as `icon: Trophy`. Keep the site emoji-free.
- **Organisation logos** live in `frontend/public/logos/` and are registered (aspect ratio, optional
  optical `scale`, source URL) in `frontend/lib/logos.ts`. Current files come from Wikipedia /
  Wikimedia Commons; check any new SVG for `<script>` or `on…=` handlers before adding it.
- Run `npm run build` after big edits: the build type-checks the file and tells you if a field is missing.

## Common edits

| I want to…                                | Edit                                                       |
| ----------------------------------------- | ---------------------------------------------------------- |
| Change email / social links               | `profile` (top of file)                                    |
| Change the headline, badge or focus areas | `hero.headline`, `hero.accent`, `hero.badge`, `hero.pills` |
| Add a job at a new company                | add an object to `experiences` (`logo`, `period`, `positions: [...]`) |
| Add another role at the same company      | add a `Position` to that company's `positions` (newest first) — 2+ positions render as a timeline |
| Point a bullet at a case study            | `{ text: "...", link: "#case-study-id" }`                  |
| Add / remove skills                       | `skillGroups` (each row needs a short `summary`; first row starts open), `marquee` |
| Add a stat stamp / cover to a post        | in `writing`: `stat: "Rank 17 / 2,632"`; save a 16:9 image to `frontend/public/writing/` and set `image: "/writing/<file>.jpg"` |
| Publish a Medium post                     | fill a `writing` entry and delete `draft: true` — drafts show only in `npm run dev`; the section and its Medium-card swap appear once one post is published |
| Edit a degree                             | `education`: `start` / `end` as `"YYYY-MM"` drive the timeline (overlap is computed); optional `detail` row or `stat` |
| Add an achievement                        | `achievements` (`linkKey` points at a key in `profile.links`) |
| Edit a case study                         | `caseStudies`                                              |
| Change navbar items                       | `navLinks` (href must match a section `id`)                |
| Update the copyright year                 | `copyrightYear`                                            |

## Photo and resume

Files in `frontend/public/` are served from the site root.

- **Photo:** replace `frontend/public/pragya.png` (keep the name, or update `profile.photo`). Any size works;
  Next.js resizes it automatically. If the face is off-centre in the square frame, adjust `objectPosition`
  in `components/sections/Hero.tsx`.
- **Resume:** replace `frontend/public/Pragya_Tripathi_Resume_2026.pdf`, or drop in a new file and update
  `profile.resume`. Both "View Resume" buttons use it.

The untouched originals are kept in the top-level `assets/` folder.

## Page title & search preview

The browser-tab title and the text shown when the link is shared are in `frontend/app/layout.tsx`
(`metadata`).
