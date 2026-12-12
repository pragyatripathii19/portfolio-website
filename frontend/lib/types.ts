/**
 * Shapes of the content objects in lib/content.ts.
 * Strings may contain **double asterisks** for bold (rendered by <Rich/>).
 */

import type { LucideIcon } from "lucide-react";

export type NavLink = { href: `#${string}`; label: string };

export type SocialLinks = {
  linkedin: string;
  github: string;
  kaggle: string;
  medium: string;
  capstone: string;
  /** GitHub repo for the IIT Madras cinema forecasting challenge. */
  cinema: string;
};

/** One bullet point; `link` (e.g. "#theme-discovery") adds a "case study →" link. */
export type Bullet = { text: string; link?: string };

/** One role held at a company (a company card can hold several). */
export type Position = {
  role: string;
  dates: string;
  /** One-line summary of the role, shown under the title. */
  summary: string;
  /** Short green metric chips, e.g. "−40% QA reporting". */
  metrics: string[];
  bullets: Bullet[];
};

/**
 * One company card in the Experience section. With several `positions`
 * (newest first) the card renders them on a timeline.
 */
export type Experience = {
  company: string;
  /** Path to the logo in /public, e.g. "/logos/ion.svg". */
  logo: string;
  location: string;
  /** Overall time at the company, shown top-right, e.g. "2024 – 2025 · 2 internships". */
  period: string;
  positions: Position[];
};

export type Education = {
  /** Path to the institution's logo/seal in /public. */
  logo: string;
  school: string;
  degree: string;
  /** Start / end month as "YYYY-MM". */
  start: string;
  end: string;
  /** Optional headline number, e.g. { value: "8.63", unit: "/10 CGPA" }. */
  stat?: { value: string; unit: string };
};

export type SkillGroup = {
  title: string;
  /** Short muted descriptor shown on the collapsed accordion row. */
  summary: string;
  /** Main specialism — gets the green treatment. */
  highlight: boolean;
  items: string[];
};

/** One article card in the Writing section. */
export type Post = {
  title: string;
  /** The article's own subtitle, shown small under the title. */
  subtitle?: string;
  /** Publication date as "MM/YYYY"; empty string hides it. */
  date: string;
  /** 2–3 sentences; supports **bold** and ==highlight== (see <Rich/>). Omit for a title-only card. */
  teaser?: string;
  /** Headline number shown as a green stamp on the card, e.g. "Rank 17 / 2,632". */
  stat?: string;
  /** Optional 16:9 cover image path in /public, e.g. "/writing/cinema.jpg". */
  image?: string;
  url: string;
  /** Drafts show only in `npm run dev`, never on the live site. */
  draft?: boolean;
};

export type Achievement = {
  /** Lucide icon component, e.g. `Trophy`. */
  icon: LucideIcon;
  title: string;
  meta: string;
  text: string;
  /** Which entry of profile.links to link to; hidden if that URL is empty. */
  linkKey?: keyof SocialLinks;
  linkLabel?: string;
};

/** Big project card in "Selected Work". */
export type CaseStudy = {
  /** Anchor id — Experience bullets link here ("#agentic-platform") to open this tab. */
  id: string;
  /** Short name on the Work tab, e.g. "Agentic AI platform". */
  tabLabel: string;
  tags: string[];
  headline: string;
  subhead: string;
  /** PROBLEM / APPROACH / OUTCOME table rows. */
  rows: { label: string; text: string }[];
  stats: { value: string; label: string }[];
  /** Tech stack chips — keep to 5 or fewer. */
  chips: string[];
  /** Step-by-step flow drawn in the card's right-hand column. */
  diagram: { title: string; steps: { icon: LucideIcon; label: string; note: string }[] };
};
