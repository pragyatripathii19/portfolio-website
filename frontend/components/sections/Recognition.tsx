/**
 * Recognition  (#recognition)
 * Awards and milestones as a 2×2 grid of compact cards (icon tile, title ·
 * meta, one line, optional link), strongest first.
 *
 * The Medium card steps aside once the Writing section has published posts,
 * so the same fact isn't shown twice.
 */

import ListRow from "@/components/ui/ListRow";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { achievements, profile, publishedPosts } from "@/lib/content";
import type { Achievement } from "@/lib/types";

function AchievementRow({ item }: { item: Achievement }) {
  const href = item.linkKey ? profile.links[item.linkKey] : "";

  return (
    <ListRow
      media={
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sage-line bg-sage text-forest">
          <item.icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
        </span>
      }
    >
      <p className="text-sm font-semibold text-ink">
        {item.title} <span className="font-normal text-muted">· {item.meta}</span>
      </p>
      <p className="mt-0.5 text-xs leading-relaxed text-muted">
        {item.text}
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 whitespace-nowrap font-semibold text-forest underline decoration-forest/40 underline-offset-2 hover:decoration-forest"
          >
            {item.linkLabel}
          </a>
        )}
      </p>
    </ListRow>
  );
}

export default function Recognition() {
  const hasWriting = publishedPosts().some((post) => !post.draft);
  const items = achievements.filter((item) => !(hasWriting && item.linkKey === "medium"));

  return (
    <Section id="recognition" number={5} label="Recognition" title="Awards & milestones">
      <Reveal>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((item) => (
            <AchievementRow key={item.title} item={item} />
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
