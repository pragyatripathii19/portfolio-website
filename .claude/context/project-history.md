# Project history and design decisions

This is a summary of the build so far, written December 2026, so a new session knows why things look the way they do.

## Origin

- The site started as an adaptation of the reference design in `docs/reference.txt` (a Vercel-hosted portfolio), filled with Pragya's resume.
- Later it borrowed two ideas from justinschueler.com: a **numbered Skills accordion** and **Writing cards**.

## Page order (sections numbered by the `Section` shell)

Hero → Marquee → 01 Work → 02 Experience → 03 Skills → 04 Education → 05 Recognition → 06 Writing → 07 Contact

| Section | Component | Notes |
|---|---|---|
| Hero | `sections/Hero.tsx` | Portrait (`public/pragya.png`), rotating stamp, "IIT Madras" chip with a BadgeCheck icon. |
| Marquee | `sections/Marquee.tsx` | Scrolling list of skills with Lucide icons. |
| 01 Work | `sections/Work.tsx`, `work/CaseStudyTabs.tsx` | **Tabs**, her choice: "Agentic AI platform" and "Theme discovery".<br>One case study shows at a time. The underline is animated with `layoutId`, and arrow/Home/End keys move between tabs.<br>Hidden anchor ids `#agentic-platform` and `#theme-discovery` let links from Experience open the right tab. |
| 02 Experience | `sections/Experience.tsx` | ION card with its bullets open. One Ciena card holds **both internships stacked vertically** on a timeline, each with a "Details" fold.<br>She explicitly wanted them stacked rather than side by side, because stacking reads as more experience. |
| 03 Skills | `sections/Skills.tsx` | Numbered accordion. AI Engineering starts open. |
| 04 Education | `sections/Education.tsx` | Two degree cards (IIT Madras BSc in Data Science & Applications; GGSIPU B.Tech IT with an 8.63/10 CGPA).<br>**Both degrees are completed.** Seals come from the logo registry. |
| 05 Recognition | `sections/Recognition.tsx` | 2×2 grid of awards built on `ui/ListRow.tsx`, e.g. Kaggle forecasting Rank 17/2,632 and Best Capstone.<br>The Medium item hides automatically once a post is published. |
| 06 Writing | `sections/Writing.tsx` | **Swipeable scroll-snap carousel**, her choice, with ‹ › buttons.<br>Five Medium posts (Data Science Collective); each card has a stat pill, subtitle and clamped teaser. |
| 07 Contact | `sections/Contact.tsx` | Three cards: email (with copy), LinkedIn, GitHub. |

## Things tried and rejected

Don't reintroduce these:

- An education timeline/overlap chart. She found it "unnecessary".
- Education and Recognition merged into one "Credentials" section. She said they "look weird together".
- Ciena internships side by side. She wants them stacked.
- Emojis as icons. Replaced with Lucide.
- Tilted, "paper" Writing cards. These clipped inside the carousel and were removed.
- Mixed heading sizes across sections. This was unified into the `Section` shell, and the page went from about 6,300px to about 4,700px tall.

## Infrastructure timeline (2026-12-12)

1. The repo was created on GitHub. The first commit holds only README.md; 19 logical commits followed.
2. The site was deployed on Vercel (Hobby plan) by importing the GitHub repo, with root directory `frontend`.
3. The production domain was set to `pragyatripathi.vercel.app`. The older `portfolio-website-omega-one-10.vercel.app` alias still works.
