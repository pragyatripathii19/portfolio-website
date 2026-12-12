/**
 * Work  (#work)
 * The two case studies, one at a time behind tabs (see work/CaseStudyTabs).
 */

import Section from "@/components/ui/Section";
import { workIntro } from "@/lib/content";
import CaseStudyTabs from "./work/CaseStudyTabs";

export default function Work() {
  return (
    <Section id="work" number={1} label="Work" title="Problems I solved with data & AI" intro={workIntro}>
      <CaseStudyTabs />
    </Section>
  );
}
