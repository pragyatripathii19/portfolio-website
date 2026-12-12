# Open tasks

## Waiting on Pragya (content)

- **Medium post dates:** all `writing[].date` values in `content.ts` are `""`.
- **Cover images** for the Writing cards. Save them in `frontend/public/writing/` and set `image: "/writing/<file>.jpg"`.
- **The "EDA Made Simple" post:** it only has a title and URL. She asked to leave its teaser, subtitle and stat blank until she provides them.

## Suggested next steps (offered, not yet approved)

- **Link preview card:** add `metadataBase: new URL("https://pragyatripathi.vercel.app")` and an Open Graph image (name, title, photo) in `frontend/app/layout.tsx`. Shared links on LinkedIn and WhatsApp currently show no image.
- **Vercel Web Analytics:** she'd enable it in the dashboard, then add the `@vercel/analytics` `<Analytics />` component to the root layout.
- **Check Vercel auto-deploy:** the dashboard showed a "Connect Git Repository" recommendation. Confirm that Project → Settings → Git shows the repo connected.
- **Smaller ideas, mentioned but not requested:** show the Ciena bullets open by default, and trim the hero.

## Known caveats

- Intermediate commits in the initial history aren't guaranteed to build on their own. Only `main` HEAD is.
- `frontend/tsconfig.tsbuildinfo` and `next-env.d.ts` are gitignored and regenerate on build.
