/**
 * ============================================================================
 *  SITE CONTENT — the single source of truth for every word on the page.
 * ============================================================================
 *  Edit this file to update the portfolio; components only read from it.
 *
 *  Editorial rules (keep the page clean for recruiters)
 *   • Each fact appears ONCE, in the place it explains best. Big numbers live
 *     in the case studies; Experience links to them instead of repeating them.
 *   • Show, don't claim: prefer a result ("−40% QA reporting time") over an
 *     adjective ("strong communicator").
 *   • ION work is described in general terms (no exact internal figures or
 *     internal tool / team names).
 *
 *  Tips
 *   • Wrap text in **double asterisks** to make it bold.
 *   • Leave a link as "" to hide it everywhere it would appear.
 *   • Files referenced here (photo, resume) live in /public.
 *   • Types for each block are in lib/types.ts.
 * ============================================================================
 */

import {
  Binary,
  BrainCircuit,
  ChartColumn,
  ChartScatter,
  Boxes,
  Compass,
  Container,
  Database,
  DatabaseZap,
  FileCode2,
  Layers,
  Lightbulb,
  Link2,
  Medal,
  MessageSquareText,
  Network,
  PenLine,
  Server,
  Sigma,
  Sparkles,
  Tag,
  Target,
  TrendingUp,
  Trophy,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Achievement, CaseStudy, Education, Experience, NavLink, Post, SkillGroup, SocialLinks } from "./types";

// ---------------------------------------------------------------------------
// Profile & links
// ---------------------------------------------------------------------------

export const profile = {
  name: "Pragya Tripathi",
  initials: "PT",
  role: "Data Scientist",
  location: "New Delhi, India",
  email: "pragyatripathii19@gmail.com",
  // Phone number is intentionally not published here — it's in the resume PDF.
  resume: "/Pragya_Tripathi_Resume_2026.pdf",
  photo: "/pragya.png",
  links: {
    linkedin: "https://www.linkedin.com/in/pragyatripathi19",
    github: "https://github.com/pragyatripathii19",
    kaggle: "https://www.kaggle.com/pragyatripathiii23",
    medium: "https://medium.com/@pragyatripathii19",
    capstone: "https://github.com/pragyatripathii19/BusinessDataManagementProject_IITM",
    cinema: "https://github.com/pragyatripathii19/Cinema-Audience-Forecasting-challenge--IITM-Sept-25",
  } satisfies SocialLinks,
};

/** Year shown in the footer copyright line. */
export const copyrightYear = 2026;

/** Navbar links — each href must match a section id on the page. */
export const navLinks: NavLink[] = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

// ---------------------------------------------------------------------------
// Hero (top of page) — answers "who is this?" in one glance
// ---------------------------------------------------------------------------

export const hero = {
  badge: "Data Scientist @ ION Group",
  /** Two headline lines; `accent` is appended in green italic serif. */
  headline: ["I build AI systems", "that turn data into"],
  accent: "decisions.",
  /** Focus areas — the keywords a recruiter should take away. First one is dark. */
  pills: ["Agentic AI", "NLP at Scale", "ML & Statistics"],
  /** Degrees shown under the pills, each with its institution's seal. */
  credentials: [
    { school: "IIT Madras", degree: "BSc Data Science", logo: "/logos/iitm.svg" },
    { school: "GGSIPU", degree: "B.Tech IT", logo: "/logos/ggsipu.svg" },
  ],
  intro:
    "I design end-to-end data and AI systems — from **multi-agent analytics platforms** to **unsupervised NLP pipelines** over millions of customer texts. Currently a Data Scientist at **ION Group**, with a dual degree from **IIT Madras** and **GGSIPU**.",
  photoChip: "IIT Madras",
  stampText: "DATA SCIENTIST · AI BUILDER · IIT MADRAS · ",
};

// ---------------------------------------------------------------------------
// Keyword strip under the hero — mainstream skills a recruiter searches for
// ---------------------------------------------------------------------------

/** Icons are Lucide line icons (monochrome, inherit the text colour). */
export const marquee: { icon: LucideIcon; label: string }[] = [
  { icon: FileCode2, label: "Python" },
  { icon: Database, label: "SQL" },
  { icon: Zap, label: "PySpark" },
  { icon: Layers, label: "Databricks" },
  { icon: TrendingUp, label: "Machine Learning" },
  { icon: MessageSquareText, label: "NLP" },
  { icon: BrainCircuit, label: "LLMs" },
  { icon: Link2, label: "LangChain" },
  { icon: Network, label: "Multi-Agent Systems" },
  { icon: Server, label: "FastAPI" },
  { icon: Container, label: "Docker" },
  { icon: ChartColumn, label: "Power BI" },
];

// ---------------------------------------------------------------------------
// Selected work / case studies (#work) — the proof, shown right after the hero
// ---------------------------------------------------------------------------

export const workIntro =
  "Two systems I designed and built end-to-end at ION — on real customer data, used by real stakeholders.";

export const caseStudies: CaseStudy[] = [
  {
    id: "agentic-platform",
    tabLabel: "Agentic AI platform",
    tags: ["Agentic AI", "Analytics", "Sole Developer"],
    headline: "What if anyone could **ask** company data a question — in **plain English**?",
    subhead: "An enterprise analytics platform where five AI agents plan, query, analyse and visualise — and remember who they're working with.",
    rows: [
      { label: "Problem", text: "Customer insight sat behind SQL, dashboards and analyst queues — slow for anyone who can't write queries." },
      { label: "Approach", text: "An orchestrated multi-agent design with dynamic planning: specialised agents for retrieval, SQL, statistics, charts and insights, plus a persistent memory layer." },
      { label: "Outcome", text: "Business users explore customer data themselves — quick answers or deep-dive analyses — instead of queueing for analysts. Demoed to senior management." },
    ],
    stats: [
      { value: "5", label: "specialised agents" },
      { value: "Solo", label: "developer & owner" },
      { value: "2", label: "analysis modes" },
    ],
    chips: ["LangChain", "Open-weight LLMs", "FastAPI", "Databricks SQL", "Docker"],
    diagram: {
      title: "Agent Orchestration",
      steps: [
        { icon: Compass, label: "Planner", note: "dynamic plan · sequential or parallel" },
        { icon: DatabaseZap, label: "Data Retrieval", note: "schema-aware context" },
        { icon: Database, label: "SQL Execution", note: "warehouse + in-memory engines" },
        { icon: Sigma, label: "Statistical Analysis", note: "tests · trends · segments" },
        { icon: ChartColumn, label: "Visualisation", note: "auto-chosen charts" },
        { icon: Lightbulb, label: "Insight Generation", note: "+ persistent user memory" },
      ],
    },
  },
  {
    id: "theme-discovery",
    tabLabel: "Theme discovery",
    tags: ["NLP", "Unsupervised ML", "LLM Labelling"],
    headline: "How do you find **themes** in **1M+** customer texts when nobody tells you what to look for?",
    subhead: "A taxonomy-free pipeline that discovers themes on its own — and flags what's genuinely new in each yearly batch.",
    rows: [
      { label: "Problem", text: "Customer feedback at scale with no predefined categories — manual tagging can't keep up or catch emerging topics." },
      { label: "Approach", text: "Sentence embeddings → UMAP → HDBSCAN, LLM-generated theme labels, and configurations chosen by clustering metrics (0.50 Silhouette, 0.64 Davies-Bouldin)." },
      { label: "Outcome", text: "Teams get an evolving map of what customers talk about, with genuinely new themes flagged automatically as each batch arrives." },
    ],
    stats: [
      { value: "13", label: "customer signals" },
      { value: "10–50", label: "themes per signal set" },
      { value: "11→8.7%", label: "novelty rate" },
    ],
    chips: ["Sentence Embeddings", "UMAP", "HDBSCAN", "Nearest-Neighbour Search", "LLM Labelling"],
    diagram: {
      title: "Theme Discovery Pipeline",
      steps: [
        { icon: MessageSquareText, label: "Customer Text", note: "13 signals" },
        { icon: Binary, label: "Sentence Embeddings", note: "semantic vectors" },
        { icon: ChartScatter, label: "UMAP", note: "dimensionality reduction" },
        { icon: Boxes, label: "HDBSCAN", note: "no preset cluster count" },
        { icon: Tag, label: "LLM Labelling", note: "human-readable themes" },
        { icon: Sparkles, label: "Novelty Detection", note: "incremental, batch to batch" },
      ],
    },
  },
];

// ---------------------------------------------------------------------------
// Experience (#experience) — one card per role, newest first
// ---------------------------------------------------------------------------

export const experiences: Experience[] = [
  {
    company: "ION Group",
    logo: "/logos/ion.svg",
    location: "Noida",
    period: "Jan 2026 – Present",
    positions: [
      {
        role: "Data Scientist",
        dates: "Jan 2026 – Present",
        summary: "Own data-science projects end-to-end, from problem framing to stakeholder demos.",
        metrics: ["Sole developer & product owner", "Agentic AI", "NLP"],
        bullets: [
          { text: "Built an **agentic AI analytics platform** that answers natural-language questions over enterprise customer data", link: "#agentic-platform" },
          { text: "Built an **unsupervised theme-discovery pipeline** for large-scale customer feedback", link: "#theme-discovery" },
          { text: "Co-modelled **customer risk & health** with a PhD data scientist; built the **Power BI** dashboards stakeholders use to track it" },
        ],
      },
    ],
  },
  {
    company: "Ciena",
    logo: "/logos/ciena.svg",
    location: "Gurugram",
    period: "2024 – 2025 · 2 internships",
    // Newest first — rendered as a timeline inside one card.
    positions: [
      {
        role: "Software Engineer Intern",
        dates: "Jun – Aug 2025",
        summary: "Regression-testing infrastructure for the Routing & Switching division.",
        metrics: ["−40% QA reporting time", "+70% test visibility"],
        bullets: [
          { text: "Built **live dashboards and backend automation** for log parsing and regression aggregation" },
          { text: "Integrated with **Jenkins CI/CD** and Linux VMs for large-scale regression cycles" },
        ],
      },
      {
        role: "Embedded Engineer Intern",
        dates: "Jun – Aug 2024",
        summary: "Network automation for XGSPON networks serving hyperscale data centres.",
        metrics: ["−60% manual effort", "−35% CPU load"],
        bullets: [
          { text: "Automated **SSH-console session management** across 16 ONU connections" },
          { text: "Added real-time **monitoring, filtering and termination** logic" },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Skills (#skills) — three tight groups, no duplicates
// ---------------------------------------------------------------------------

/** Numbered accordion rows, strongest first. The first row starts open. */
export const skillGroups: SkillGroup[] = [
  {
    title: "AI Engineering",
    summary: "LLM apps, agents & tooling",
    highlight: true,
    items: ["LLM Applications", "Multi-Agent Systems", "Prompt Engineering", "Tool Calling", "LangChain", "FastAPI"],
  },
  {
    title: "ML & Statistics",
    summary: "Modelling, NLP & evaluation",
    highlight: false,
    items: ["Supervised & Unsupervised ML", "NLP & Clustering", "Feature Engineering", "Model Evaluation", "Statistical Analysis", "EDA"],
  },
  {
    title: "Languages & Data",
    summary: "Python, SQL & the data stack",
    highlight: false,
    items: ["Python", "SQL", "PySpark", "Databricks", "PostgreSQL", "Power BI"],
  },
];

// ---------------------------------------------------------------------------
// Education & recognition
// ---------------------------------------------------------------------------

/**
 * Both degrees. `start` / `end` ("YYYY-MM", from the resume) drive the
 * dates shown in the Credentials section.
 */
export const education: Education[] = [
  {
    logo: "/logos/iitm.svg",
    school: "Indian Institute of Technology, Madras",
    degree: "BSc, Data Science & Applications",
    start: "2023-01",
    end: "2026-09",
  },
  {
    logo: "/logos/ggsipu.svg",
    school: "Maharaja Surajmal Institute of Technology, GGSIPU",
    degree: "B.Tech, Information Technology",
    start: "2022-11",
    end: "2026-06",
    stat: { value: "8.63", unit: "/ 10 CGPA" },
  },
];

/** Ordered by how much a recruiter will care, strongest first. */
export const achievements: Achievement[] = [
  {
    icon: Trophy,
    title: "Best Capstone Project · IIT Madras",
    meta: "Top 9 of 700+",
    text: "Business Data Management — applying analytics to a real-world business problem.",
    linkKey: "capstone",
    linkLabel: "View on GitHub ↗",
  },
  {
    icon: Target,
    title: "Kaggle Forecasting Challenge · IIT Madras",
    meta: "Rank 17 of 2,632",
    text: "Forecasting daily cinema audiences across 800+ theatres with time-series features and tuned Gradient Boosting.",
    linkKey: "cinema",
    linkLabel: "View on GitHub ↗",
  },
  {
    icon: Medal,
    title: "Kaggle Silver & Bronze Medals",
    meta: "Image Matching Challenge 2025",
    text: "Beginner-friendly EDA notebooks · 5,000+ views, 250+ upvotes.",
    linkKey: "kaggle",
    linkLabel: "View on Kaggle ↗",
  },
  {
    icon: Lightbulb,
    title: "LLM Automation Prototype · ION",
    meta: "Innovation Sprint",
    text: "Co-built a prototype for a real workflow pain point; presented to a global FX business team.",
  },
  {
    icon: PenLine,
    title: "Writer on Medium",
    meta: "3,000+ views",
    text: "Data science, growth and poetry.",
    linkKey: "medium",
    linkLabel: "Read on Medium ↗",
  },
];

// ---------------------------------------------------------------------------
// Writing (#writing)
// ---------------------------------------------------------------------------

export const writingIntro =
  "Published in **Data Science Collective** on Medium — practical notes on ML, analysis and starting out in data science.";

/**
 * Medium posts shown as paper cards, in the order a recruiter should read them
 * (most technical first). Teasers, subtitles and stats come from the article
 * text in references/top_data_science_articles_collection.md.
 *
 * TODO(Pragya):
 *  - `date` is empty (Medium is blocked on the work laptop) — fill in "MM/YYYY";
 *    an empty date simply isn't shown.
 *  - EDA post: add subtitle / teaser / stat when ready (left blank on request).
 *  - Cover images: save one per post into frontend/public/writing/ and set
 *    `image: "/writing/<file>.jpg"` — the card shows it automatically.
 * Mark a post `draft: true` to hide it from the live site.
 */
export const writing: Post[] = [
  {
    title: "Sentiment Classification: Why Classic Models Still Matter",
    subtitle: "A comparative look at classic and modern approaches to sentiment classification",
    date: "",
    stat: "97.4% accuracy",
    teaser:
      "Before you reach for BERT or RoBERTa, pause. On 70,000+ tweets and 33,000+ restaurant reviews, ==classic models like Extra Trees and SVC matched or beat transformers== — at a fraction of the compute.",
    url: "https://medium.com/data-science-collective/sentiment-classification-why-classic-models-still-matter-fac42b13d2a2",
  },
  {
    title: "Lights, Camera, Prediction: Forecasting Cinema Audiences with Machine Learning",
    subtitle: "A machine learning challenge hosted by IIT Madras",
    date: "",
    stat: "Rank 17 / 2,632",
    teaser:
      "==Finished 17th out of 2,632 participants== in a three-month IIT Madras Kaggle challenge — forecasting daily audiences across 800+ theatres with lag and rolling features and tuned Gradient Boosting.",
    url: "https://medium.com/data-science-collective/lights-camera-prediction-forecasting-cinema-audiences-with-machine-learning-ae752f417fa0",
  },
  {
    title: "From Student to Data Scientist: How I Helped a Business Make Data-Driven Decisions",
    subtitle: "A real-world case study: turning raw data into insights that shaped a company's strategy",
    date: "",
    stat: "Top 9 of 700+",
    teaser:
      "For my IIT Madras capstone I partnered with a B2B fire-safety company — ==segmenting customers, forecasting seasonal demand and mapping market visibility==. Awarded Best Capstone Project.",
    url: "https://medium.com/data-science-collective/from-student-to-data-scientist-how-i-helped-a-business-make-data-driven-decisions-2b0b4a54d1aa",
  },
  {
    title: "What They Don’t Tell You About Your First Data Science Job",
    subtitle: "On ownership, ambiguity, and finding your voice in industry",
    date: "",
    stat: "6 lessons",
    teaser:
      "Out of 159 selected candidates, 10 were hired as Data Scientists. ==The real job was not what I expected. Not harder. Just different.== Notes on ownership, ambiguity and keeping it simple.",
    url: "https://medium.com/data-science-collective/what-they-dont-tell-you-about-your-first-data-science-job-bee4148c0c6c",
  },
  {
    // Left blank for now — add subtitle, teaser and stat when ready.
    title: "EDA Made Simple: How to Explore Any Database Like a Pro!",
    date: "",
    url: "https://medium.com/data-science-collective/eda-made-simple-how-to-explore-any-database-like-a-pro-aaa6251266aa",
  },
];

/** Posts that should render: published ones, plus drafts in development. */
export function publishedPosts(): Post[] {
  const showDrafts = process.env.NODE_ENV === "development";
  return writing.filter((post) => !post.draft || showDrafts);
}

// ---------------------------------------------------------------------------
// Contact (#contact)
// ---------------------------------------------------------------------------

export const contact = {
  headline: { before: "Got a problem that needs", strong: "data", after: "? Let's talk." },
};
