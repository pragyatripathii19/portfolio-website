# Running & deploying

## Requirements

- Node.js 20.9 or newer (developed on Node 24)
- npm

## Run locally

```bash
cd frontend
npm install      # first time, or after dependencies change
npm run dev
```

Open <http://localhost:3000>. Keep the terminal open while you browse, and press `Ctrl+C` to stop.
If port 3000 is busy, Next.js picks the next free port and prints it.

## Check before publishing

```bash
npm run lint     # code style
npm run build    # type-check + production build; must finish without errors
npm run start    # preview the production build at http://localhost:3000
```

## Deploy to Vercel (recommended)

1. Push the repository to GitHub.
2. On vercel.com → **Add New Project** → import the repo.
3. Set **Root Directory** to `frontend`. The framework preset (Next.js) is detected automatically.
4. Deploy. Every later push to the main branch redeploys automatically.

There are no environment variables to set.

## Other hosts

Any host that runs Node can serve it with `npm run build && npm run start`.
