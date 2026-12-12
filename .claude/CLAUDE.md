# Project context for Claude Code

Pragya Tripathi's personal portfolio. It is a single static page aimed at recruiters.

- **Live:** https://pragyatripathi.vercel.app
- **Repo:** https://github.com/pragyatripathii19/portfolio-website (public)

This file is loaded automatically. Read the files below when the task touches their topic:

- @context/working-agreement.md: how Pragya wants Claude to work (git, commits, deploys, style). **Read first.**
- @context/project-history.md: what has been built, the design decisions and why, and what she rejected.
- @context/open-tasks.md: pending content and suggested next steps.

The repo's long-form docs, still the source of truth for their topics:

- `README.md`: layout and commands
- `docs/ARCHITECTURE.md`: folders, sections, components
- `docs/DESIGN-SYSTEM.md`: colours, type, motion, section shell
- `docs/CONTENT-GUIDE.md`: editorial and formatting rules for `frontend/lib/content.ts`
- `docs/DEPLOYMENT.md`: running and deploying

## Quick facts

- The app lives in `frontend/`. Stack: Next.js 16.5 (App Router, Turbopack, Cache Components), React 19, Tailwind v4 (`@theme` tokens in `app/globals.css`), framer-motion, lucide-react.
- Next 16 differs from older versions. Check `frontend/node_modules/next/dist/docs` before using an API you're not sure of (see `frontend/AGENTS.md`).
- **Nearly all site text lives in `frontend/lib/content.ts`**, typed by `frontend/lib/types.ts`. Components only render it.
- Commands, run from `frontend/`:
  - `npm run dev` serves on http://localhost:3000
  - `npm run lint`
  - `npm run build` type-checks and must pass before every push
- **Deploys:** Vercel is linked to the GitHub repo with root directory `frontend`. **Every push to `main` goes live**, so treat a push as a deploy.
- There is no backend, no database and no environment variables.
