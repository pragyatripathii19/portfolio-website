/**
 * Section — the one shell every page section uses, so they all look alike:
 *
 *   01 · WORK                                   [aside, e.g. carousel arrows]
 *   Problems I solved with data & AI            ← h2, same size everywhere
 *   One-line intro (optional)
 *   …children
 *
 * Rules (see docs/DESIGN-SYSTEM.md): same vertical padding, same label and
 * title sizes, at most one line of intro. Sub-headings inside a section use
 * <SubLabel>.
 */

import type { ReactNode } from "react";
import Container from "./Container";
import Reveal from "./Reveal";

type Props = {
  id: string;
  /** Position on the page, shown as "01". */
  number: number;
  /** Short kicker, e.g. "Work". */
  label: string;
  title: ReactNode;
  /** One line at most. */
  intro?: ReactNode;
  /** Right-aligned controls next to the title (e.g. carousel arrows). */
  aside?: ReactNode;
  children: ReactNode;
};

export default function Section({ id, number, label, title, intro, aside, children }: Props) {
  return (
    <section id={id} className="py-12 sm:py-16">
      <Container>
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
              <span className="tabular-nums">{String(number).padStart(2, "0")}</span>
              <span className="mx-2 text-sage-line">·</span>
              {label}
            </p>
            <h2 className="font-black tracking-tight text-ink" style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)", lineHeight: 1.15 }}>
              {title}
            </h2>
            {intro && <p className="rich mt-2 text-base text-body">{intro}</p>}
          </div>
          {aside && <div className="flex-shrink-0">{aside}</div>}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}

/** Small muted sub-heading inside a section, e.g. "Education" / "Recognition". */
export function SubLabel({ children }: { children: ReactNode }) {
  return <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">{children}</h3>;
}

/** Serif-italic green accent for one word in a title, e.g. "…needs <Accent>data</Accent>?". */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="font-serif font-normal italic text-forest">{children}</span>;
}
