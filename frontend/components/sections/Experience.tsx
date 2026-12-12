"use client";

/**
 * Experience  (#experience)
 * One card per company, newest first.
 *  - A company with one position (ION) shows it in full.
 *  - A company with several positions (Ciena) shows them one after another
 *    on a vertical timeline. Each stint shows role, dates, summary and metric
 *    chips; its bullets fold behind a "Details" toggle to keep the page short.
 *
 * Bullets with a `link` point at a case study ("Case study ↑"); clicking one
 * also switches the Work tabs to it (see work/CaseStudyTabs).
 */

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import Logo from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";
import Rich from "@/components/ui/Rich";
import Section from "@/components/ui/Section";
import { experiences } from "@/lib/content";
import { EASE, STAGGER } from "@/lib/motion";
import type { Bullet, Experience as Company, Position } from "@/lib/types";

/** "▸" bullet; the arrow brightens on hover. */
function BulletItem({ bullet }: { bullet: Bullet }) {
  return (
    <p className="group/bullet flex gap-2 text-[0.88rem] leading-relaxed text-body">
      <span className="mt-0.5 shrink-0 text-forest opacity-50 transition-opacity duration-200 group-hover/bullet:opacity-100">▸</span>
      <span className="rich">
        <Rich text={bullet.text} />
        {bullet.link && (
          <a
            href={bullet.link}
            className="ml-2 whitespace-nowrap text-[0.78rem] font-semibold text-forest underline decoration-forest/40 underline-offset-2 hover:decoration-forest"
          >
            Case study ↑
          </a>
        )}
      </span>
    </p>
  );
}

function Bullets({ bullets }: { bullets: Bullet[] }) {
  return (
    <div className="space-y-1.5">
      {bullets.map((bullet, i) => (
        <BulletItem key={i} bullet={bullet} />
      ))}
    </div>
  );
}

/** Bullets hidden behind a "Details" toggle (used for older stints). */
function FoldedBullets({ bullets }: { bullets: Bullet[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div className="mt-3">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-forest-light"
      >
        {open ? "Hide details" : "Details"}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="pt-2">
              <Bullets bullets={bullets} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Role, optional date pill, summary, metric chips, then bullets (open or folded). */
function PositionBlock({ position, inTimeline }: { position: Position; inTimeline: boolean }) {
  return (
    <div>
      {inTimeline && (
        <span className="mb-2 inline-block rounded-full bg-sage px-2.5 py-0.5 text-xs font-semibold text-forest">{position.dates}</span>
      )}
      <h3 className="text-lg font-bold leading-snug text-ink">{position.role}</h3>
      <p className="mt-1 text-sm leading-snug text-muted">{position.summary}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {position.metrics.map((metric) => (
          <span key={metric} className="rounded-full border border-sage-line bg-sage px-2.5 py-1 text-xs font-semibold text-forest">
            {metric}
          </span>
        ))}
      </div>

      {inTimeline ? (
        <FoldedBullets bullets={position.bullets} />
      ) : (
        <div className="mt-4">
          <Bullets bullets={position.bullets} />
        </div>
      )}
    </div>
  );
}

/** Several positions at one company, one after another on a vertical rail (newest first). */
function Timeline({ positions }: { positions: Position[] }) {
  return (
    <ol className="relative ml-1.5 border-l-2 border-sage-line">
      {positions.map((position, i) => (
        <li key={position.dates} className={`relative pl-6 ${i > 0 ? "mt-5 border-t border-line pt-5" : ""}`}>
          {/* Dot on the rail: filled for the latest stint, hollow for earlier ones. */}
          <span
            className={`absolute -left-[7px] h-3 w-3 rounded-full border-2 border-forest ${i === 0 ? "bg-forest" : "bg-white"} ${
              i > 0 ? "top-[1.6rem]" : "top-1.5"
            }`}
            aria-hidden
          />
          <PositionBlock position={position} inTimeline />
        </li>
      ))}
    </ol>
  );
}

/** Company card: logo + location + overall period, then its position(s). */
function CompanyCard({ company, index }: { company: Company; index: number }) {
  const multiple = company.positions.length > 1;

  return (
    <Reveal delay={index * STAGGER} className="rounded-xl border border-line bg-white p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <div className="flex items-center gap-3">
          <Logo src={company.logo} alt={company.company} height={22} />
          <span className="text-sm text-muted">· {company.location}</span>
        </div>
        <span className="text-sm text-muted">{company.period}</span>
      </div>

      {multiple ? <Timeline positions={company.positions} /> : <PositionBlock position={company.positions[0]} inTimeline={false} />}
    </Reveal>
  );
}

export default function Experience() {
  return (
    <Section id="experience" number={2} label="Experience" title="Where I've worked">
      <div className="flex flex-col gap-5">
        {experiences.map((company, i) => (
          <CompanyCard key={company.company} company={company} index={i} />
        ))}
      </div>
    </Section>
  );
}
