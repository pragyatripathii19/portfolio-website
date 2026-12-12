/**
 * Education  (#education)
 * The two degrees as matching cards side by side (stacked on mobile):
 * seal, degree (+ CGPA where given), school, dates and "Completed".
 */

import { CircleCheck } from "lucide-react";
import ListRow from "@/components/ui/ListRow";
import Logo from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { education } from "@/lib/content";
import type { Education as Degree } from "@/lib/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2023-01" → "Jan 2023". */
const monthLabel = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};

function DegreeRow({ degree }: { degree: Degree }) {
  return (
    <ListRow media={<Logo src={degree.logo} alt={degree.school} height={36} />}>
      <p className="text-sm font-semibold text-ink">
        {degree.degree}
        {degree.stat && (
          <span className="font-normal text-muted">
            {" "}
            · <strong className="font-bold text-forest">{degree.stat.value}</strong> {degree.stat.unit}
          </span>
        )}
      </p>
      <p className="mt-0.5 text-xs leading-relaxed text-muted">{degree.school}</p>
      <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-muted">
        <span className="tabular-nums">
          {monthLabel(degree.start)} – {monthLabel(degree.end)}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-forest">
          <CircleCheck className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
          Completed
        </span>
      </p>
    </ListRow>
  );
}

export default function Education() {
  return (
    <Section id="education" number={4} label="Education" title="Where I studied">
      <Reveal>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {education.map((degree) => (
            <DegreeRow key={degree.school} degree={degree} />
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
