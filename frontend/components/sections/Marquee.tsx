/**
 * Marquee
 * Full-width ticker of tools/skills under the hero. The list is rendered twice
 * back-to-back and the track slides by -50%, so the loop is seamless
 * (see `.marquee-track` in globals.css). Hovering pauses it.
 */

import { marquee } from "@/lib/content";

export default function Marquee() {
  const items = [...marquee, ...marquee];

  return (
    <div className="overflow-hidden border-y border-line bg-cream/60 py-3">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span
            key={i}
            className="mx-5 inline-flex select-none items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-body"
            aria-hidden={i >= marquee.length} // screen readers only read the first copy
          >
            <item.icon className="h-3.5 w-3.5 text-forest" strokeWidth={2} aria-hidden />
            {item.label}
            <span className="ml-3 text-sage-line">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
