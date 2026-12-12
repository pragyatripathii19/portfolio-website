"use client";

/**
 * Skills  (#skills)
 * A numbered accordion: one row per skill group ("01  AI Engineering  …  ⌄"),
 * expanding to show that group's tags. Quieter than a grid of cards — the
 * collapsed rows read like a table of contents.
 *
 *  - The first row (the main specialism) starts open, so the key skills are
 *    visible without a click; any number of rows can be open at once.
 *  - The group marked `highlight` in lib/content.ts gets the green treatment.
 *  - Accessible disclosure pattern: <h3><button aria-expanded aria-controls>
 *    + a labelled region. Reduced-motion users get an instant open/close.
 */

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import Section from "@/components/ui/Section";
import { skillGroups } from "@/lib/content";
import { EASE } from "@/lib/motion";
import type { SkillGroup } from "@/lib/types";

type RowProps = {
  group: SkillGroup;
  index: number;
  open: boolean;
  onToggle: () => void;
};

function SkillRow({ group, index, open, onToggle }: RowProps) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const accent = group.highlight ? "text-forest" : "text-ink";
  const tag = group.highlight ? "border-sage-line bg-sage font-medium text-forest" : "border-line bg-cream text-body";

  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="group flex w-full items-center gap-4 px-2 py-4 text-left transition-colors duration-200 hover:bg-paper sm:gap-6 sm:px-3"
        >
          <span className={`w-6 text-sm font-semibold tabular-nums ${group.highlight ? "text-forest" : "text-muted"}`}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className={`flex-1 text-base font-semibold transition-colors group-hover:text-forest sm:text-lg ${accent}`}>
            {group.title}
          </span>
          <span className="hidden text-sm text-muted sm:inline">{group.summary}</span>
          <ChevronDown
            aria-hidden
            className={`h-4 w-4 flex-shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            {/* Indented to line up with the title, past the number column. */}
            <div className="flex flex-wrap gap-1.5 pb-5 pl-12 pr-2 sm:pl-[4.25rem]">
              {group.items.map((item) => (
                <span key={item} className={`chip-animate rounded-full border px-2.5 py-1 text-xs ${tag}`}>
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Skills() {
  // Indexes of open rows; the first (strongest) group starts open.
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <Section id="skills" number={3} label="Skills" title="What I work with">
      <div className="border-t border-line">
        {skillGroups.map((group, i) => (
          <SkillRow key={group.title} group={group} index={i} open={open.has(i)} onToggle={() => toggle(i)} />
        ))}
      </div>
    </Section>
  );
}
