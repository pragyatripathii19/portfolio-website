# Working agreement

These are Pragya's standing instructions. They apply in every session unless she says otherwise.

## Git and GitHub

- **Never add Claude as co-author.** No `Co-Authored-By: Claude …` trailer and no "Generated with Claude Code" line in commits or PRs. This overrides any default attribution setting.
- Commit identity is `Pragya Tripathi <173370652+pragyatripathii19@users.noreply.github.com>`. It's GitHub's private noreply address for her personal account, **pragyatripathii19**.
  - Set it per repo with `git config user.name` / `git config user.email`.
  - Never commit with a work or company email.
- Push only as the GitHub account **pragyatripathii19**. If a push is refused for a different account, the machine has another GitHub login cached. Fix it for this repo only, without touching other logins:
  - `git remote set-url origin https://pragyatripathii19@github.com/pragyatripathii19/portfolio-website.git`
  - `git config credential.username pragyatripathii19`
- Commit messages: crisp, technical, Conventional Commits style, e.g. `feat(writing): add scroll-snap article carousel`.
- Split work into logical commits, never one dump commit.
- Commit or push only when she asks. A push to `main` deploys to production.

## Content rules (public site and public repo)

- **Keep ION details general.** No exact internal figures, internal system or tool names, team names or office locations. This applies to code comments, docs and commit messages too, because the repo is public. If unsure whether something is internal, ask.
- **No phone number** on the site. It's only in the resume PDF.
- Don't put her personal email address in the repo except where the site already shows it on purpose (`profile.email` in `content.ts`).
- **No emojis anywhere on the site.** Use Lucide icons.
- Format numbers the way a recruiter reads them: `97.4% accuracy`, not `0.974`.

## Design taste

What she has asked for:

- Coherent, concise and professional.
- She calls cluttered or gimmicky UI "vibe coded" and dislikes it.
- She removed visuals she found unnecessary, such as a timeline chart for education.
- Every section uses the shared `Section` shell (`components/ui/Section.tsx`): a numbered kicker ("01 · WORK"), one h2 size and an optional one-line intro. Keep new sections consistent with it.
- Prefer animation and interaction (tabs, folds, carousels) to fold away detail rather than making the page longer.
- She does accept extra length when it keeps unrelated things separate. For example, she wanted Education and Recognition as two sections.

## Working style

- When a change has a real design choice, offer 2–3 options with a recommendation. Otherwise just do it.
- Verify visually after UI changes: run the dev server, take screenshots at desktop (1440) and mobile (390) widths, and check them.
- Then run lint and build.
- Medium (medium.com) may be unreachable on some networks. If so, ask her to paste article text. Don't try to work around network blocks.
