# Pragya Tripathi — Portfolio

Personal portfolio website for Pragya Tripathi (Data Scientist, ION Group · IIT Madras).
A single-page site built with **Next.js 16 + React 19 + Tailwind CSS 4 + Framer Motion**, styled after the
reference design listed in [`docs/reference.txt`](docs/reference.txt).

## Repository layout

```
website/
├── frontend/          Next.js app — the entire website (see frontend/README.md)
│   ├── app/           Routes, root layout, global CSS & design tokens
│   ├── components/
│   │   ├── layout/    Page chrome: Nav, Footer, Cursor, ScrollProgress
│   │   ├── sections/  One file per page section (Hero, Work, Experience, …)
│   │   └── ui/        Small reusable building blocks (Reveal, Container, …)
│   ├── lib/           content.ts (ALL site text), types.ts, motion.ts
│   └── public/        Static files served as-is (photo, resume PDF, favicon)
├── docs/              Project documentation
│   ├── ARCHITECTURE.md   How the code is organised and why
│   ├── CONTENT-GUIDE.md  How to update text, links, photo and resume
│   ├── DESIGN-SYSTEM.md  Colours, fonts, animations
│   ├── DEPLOYMENT.md     Running locally and publishing
│   └── reference.txt     Link to the design inspiration
└── assets/            Original source files (full-size portrait, resume PDF)
```

> **No backend:** the site is fully static — there is no server code, database or API.
> If a feature like a contact form is added later, put it in a new `backend/` folder
> (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#adding-a-backend-later)).

## Quick start

```bash
cd frontend
npm install      # first time only
npm run dev      # http://localhost:3000
```

| Command          | What it does                                  |
| ---------------- | --------------------------------------------- |
| `npm run dev`    | Local dev server with hot reload              |
| `npm run build`  | Production build (also type-checks)           |
| `npm run start`  | Serve the production build                    |
| `npm run lint`   | ESLint                                        |

## Updating the site

Almost every change is a one-file edit to **`frontend/lib/content.ts`** — see
[docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md).
