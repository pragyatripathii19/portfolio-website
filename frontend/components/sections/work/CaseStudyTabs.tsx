"use client";

/**
 * CaseStudyTabs
 * Shows one case study at a time behind a tab bar, so the Work section stays
 * one screen tall. The underline slides between tabs (shared layoutId) and
 * panels crossfade.
 *
 * Deep links: Experience bullets link to "#<study.id>". A hidden anchor with
 * each id sits at the top of the tabs (so the browser scrolls here), and a
 * document click listener + `hashchange` switch to the matching tab.
 *
 * Accessible tabs pattern: role=tablist/tab/tabpanel, roving tabindex,
 * ←/→/Home/End move between tabs.
 */

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { caseStudies } from "@/lib/content";
import { EASE } from "@/lib/motion";
import CaseStudyCard from "./CaseStudyCard";

export default function CaseStudyTabs() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Open the tab named by a "#<study-id>" link (from Experience) or URL hash.
  useEffect(() => {
    const openFromHash = (hash: string) => {
      const i = caseStudies.findIndex((s) => `#${s.id}` === hash);
      if (i >= 0) setActive(i);
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (link) openFromHash(link.getAttribute("href") ?? "");
    };
    const onHashChange = () => openFromHash(window.location.hash);

    openFromHash(window.location.hash);
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = caseStudies.length - 1;
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const wrapped = (next + caseStudies.length) % caseStudies.length;
    setActive(wrapped);
    tabRefs.current[wrapped]?.focus();
  };

  const study = caseStudies[active];

  return (
    <div className="relative">
      {/* Scroll targets for "#agentic-platform"-style links */}
      {caseStudies.map((s) => (
        <span key={s.id} id={s.id} className="absolute -top-24" aria-hidden />
      ))}

      <div role="tablist" aria-label="Case studies" className="mb-5 flex gap-6 border-b border-line">
        {caseStudies.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`relative -mb-px pb-3 text-sm font-semibold transition-colors sm:text-base ${
                selected ? "text-ink" : "text-muted hover:text-forest"
              }`}
            >
              <span className="mr-2 text-xs tabular-nums text-forest">{String(i + 1).padStart(2, "0")}</span>
              {s.tabLabel}
              {selected && (
                <motion.span
                  layoutId={`${baseId}-underline`}
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-forest"
                  transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASE }}
                />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={study.id}
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          <CaseStudyCard study={study} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
