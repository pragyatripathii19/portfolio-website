/**
 * CaseStudyCard
 * One project card, shown as a tab panel by <CaseStudyTabs/>. Layout:
 *   left  – tags, question-style headline, one-line subhead,
 *           PROBLEM / APPROACH / OUTCOME table, big stats, tech chips
 *   right – <PipelineDiagram/> (moves below on mobile)
 */

import Rich from "@/components/ui/Rich";
import type { CaseStudy } from "@/lib/types";
import PipelineDiagram from "./PipelineDiagram";

/** Breadcrumb-style tag row: "Agentic AI / Analytics / Sole Developer". */
function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
      {tags.map((tag, i) => (
        <span key={tag} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-faint">/</span>}
          {tag}
        </span>
      ))}
    </div>
  );
}

/** Two-column table with zebra striping; labels in small mono caps. */
function SummaryTable({ rows }: { rows: CaseStudy["rows"] }) {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-line">
      {rows.map((row, i) => (
        <div
          key={row.label}
          className={`flex gap-3 px-4 py-2.5 ${i < rows.length - 1 ? "border-b border-line" : ""} ${i % 2 === 0 ? "bg-paper" : "bg-white"}`}
        >
          <span className="w-16 shrink-0 pt-0.5 font-mono text-[0.58rem] font-bold uppercase tracking-widest text-forest">{row.label}</span>
          <span className="text-[0.83rem] leading-snug text-body">{row.text}</span>
        </div>
      ))}
    </div>
  );
}

export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px]">
        <div className="p-6 sm:p-8 lg:p-10">
          <Tags tags={study.tags} />

          {/* **bold** words in the headline render in green */}
          <h3 className="mt-3 font-black leading-tight tracking-tight text-ink [&_strong]:text-forest" style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)" }}>
            <Rich text={study.headline} />
          </h3>
          <p className="mt-2 text-base leading-snug text-body">{study.subhead}</p>

          <SummaryTable rows={study.rows} />

          {/* Headline stats */}
          <div className="mt-5 flex flex-wrap gap-5">
            {study.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-black text-forest" style={{ fontSize: "clamp(1.25rem, 3vw, 1.75rem)" }}>
                  {stat.value}
                </div>
                <div className="mt-0.5 text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tech stack chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {study.chips.map((chip) => (
              <span key={chip} className="chip-animate rounded-full border border-line px-2.5 py-1 text-sm text-body">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <PipelineDiagram diagram={study.diagram} />
      </div>
    </div>
  );
}
