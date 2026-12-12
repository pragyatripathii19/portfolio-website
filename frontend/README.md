# Frontend

The Next.js app for the portfolio. Project overview and docs are at the repo root:
[../README.md](../README.md) and [../docs/](../docs/).

```bash
npm install
npm run dev      # http://localhost:3000
```

```
app/
  layout.tsx          fonts + SEO metadata
  page.tsx            section order
  globals.css         design tokens, base styles, effect classes
components/
  layout/             Nav, Footer, Cursor, ScrollProgress
  sections/           Hero, Marquee, Work, Experience, Skills, Education, Recognition, Writing, Contact
    work/             CaseStudyTabs, CaseStudyCard, PipelineDiagram
  ui/                 Container, Section, ListRow, Reveal, Logo, Rich, RotatingStamp,
                      CopyButton, BrandIcons
lib/
  content.ts          ← edit this to change any text, link or number
  types.ts            content types
  motion.ts           shared animation constants
public/               photo, resume PDF, favicon
```
