"use client";

/**
 * Reveal
 * Wrapper that fades + un-blurs its children into place, either when scrolled
 * into view (default) or immediately on page load (`onMount`, used in the hero).
 *
 * Variants mirror the reference design:
 *  - hero     strong blur, rises 24px      (above-the-fold content)
 *  - section  light blur, rises 20px       (cards, headings)
 *  - bullet   slides in 10px from the left (list items)
 *  - right    slides in 30px from the right
 *
 * Any other <div> props (className, id, …) are passed straight through.
 */

import { motion, type HTMLMotionProps } from "framer-motion";
import { EASE } from "@/lib/motion";

type Variant = "hero" | "section" | "bullet" | "right";

const HIDDEN: Record<Variant, Record<string, number | string>> = {
  hero: { opacity: 0, filter: "blur(6px)", y: 24 },
  section: { opacity: 0, filter: "blur(3px)", y: 20 },
  bullet: { opacity: 0, filter: "blur(2px)", x: -10 },
  right: { opacity: 0, x: 30 },
};

const SHOWN = { opacity: 1, filter: "blur(0px)", x: 0, y: 0 };

type Props = HTMLMotionProps<"div"> & {
  variant?: Variant;
  /** Seconds to wait before animating (use for staggering siblings). */
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  onMount?: boolean;
};

export default function Reveal({ variant = "section", delay = 0, onMount = false, children, ...rest }: Props) {
  const trigger = onMount
    ? { animate: SHOWN }
    : { whileInView: SHOWN, viewport: { once: true, margin: "-60px" } };

  return (
    <motion.div
      initial={HIDDEN[variant]}
      {...trigger}
      transition={{ duration: variant === "bullet" ? 0.45 : 0.7, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
