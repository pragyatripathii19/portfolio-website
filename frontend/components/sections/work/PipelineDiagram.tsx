/**
 * PipelineDiagram
 * Right-hand column of a case-study card: a vertical flow of steps joined by
 * a dashed line. Takes the place of the reference site's screenshot carousel,
 * since this work is internal and has no public screenshots.
 */

import Reveal from "@/components/ui/Reveal";
import { STAGGER } from "@/lib/motion";
import type { CaseStudy } from "@/lib/types";

export default function PipelineDiagram({ diagram }: { diagram: CaseStudy["diagram"] }) {
  return (
    <div className="flex h-full flex-col border-t border-line bg-paper p-6 sm:p-8 lg:border-l lg:border-t-0">
      {/* Header row */}
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-[0.6rem] font-bold uppercase tracking-widest text-forest">{diagram.title}</span>
        <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold text-muted">
          <span className="dot-green" /> Production
        </span>
      </div>

      {/* Steps, vertically centred in the column */}
      <div className="flex flex-1 flex-col justify-center">
        <div className="relative flex flex-col gap-4">
          {/* Dashed connector running behind the icon circles (centre = 20px) */}
          <span className="absolute bottom-5 left-[19px] top-5 w-px border-l-2 border-dashed border-sage-line" aria-hidden />

          {diagram.steps.map((s, i) => (
            <Reveal key={s.label} variant="bullet" delay={i * STAGGER}>
              <div className="group relative flex items-center gap-3">
                <span className="z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-sage-line bg-white text-forest transition-colors duration-200 group-hover:border-forest group-hover:bg-sage">
                  <s.icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-2 transition-colors duration-200 group-hover:border-forest">
                  <span className="block text-[0.82rem] font-semibold leading-tight text-ink">{s.label}</span>
                  <span className="block text-[0.7rem] leading-snug text-muted">{s.note}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
