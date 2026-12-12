/**
 * Contact  (#contact)
 * The headline is the section title; below it three contact cards side by
 * side (email, LinkedIn, GitHub). The email row also gets a copy-to-clipboard
 * button. (Phone is resume-only.)
 */

import type { ReactNode } from "react";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import CopyButton from "@/components/ui/CopyButton";
import Reveal from "@/components/ui/Reveal";
import Section, { Accent } from "@/components/ui/Section";
import { contact, profile } from "@/lib/content";

/** "https://www.linkedin.com/in/x" → "linkedin.com/in/x" for display. */
const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

type RowProps = {
  icon: ReactNode;
  /** Text shown (and copied, if `copyable`). */
  value: string;
  /** Label of the action button. */
  action: string;
  href: string;
  copyable?: boolean;
};

/** One contact method: icon + value on top, action buttons below. */
function ContactRow({ icon, value, action, href, copyable = false }: RowProps) {
  const external = href.startsWith("http");

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-line bg-white p-5 transition-colors hover:border-sage-line">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex-shrink-0 text-forest">{icon}</span>
        <span className="truncate text-sm font-semibold text-ink">{value}</span>
      </div>
      <div className="flex flex-shrink-0 flex-wrap gap-2">
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="whitespace-nowrap rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-all hover:border-forest hover:text-forest"
        >
          {action}
        </a>
        {copyable && <CopyButton value={value} />}
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <Section
      id="contact"
      number={7}
      label="Contact"
      title={
        <>
          {contact.headline.before} <Accent>{contact.headline.strong}</Accent>
          {contact.headline.after}
        </>
      }
    >
      <Reveal className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <ContactRow icon={<Mail size={18} />} value={profile.email} action="Send a mail" href={`mailto:${profile.email}`} copyable />
        <ContactRow icon={<LinkedinIcon size={18} />} value={displayUrl(profile.links.linkedin)} action="Let's Connect" href={profile.links.linkedin} />
        <ContactRow icon={<GithubIcon size={18} />} value={displayUrl(profile.links.github)} action="View GitHub" href={profile.links.github} />
      </Reveal>
    </Section>
  );
}
