"use client";

/**
 * Writing  (#writing)
 * Medium posts in a single swipeable row (CSS scroll-snap). ‹ › buttons next
 * to the heading scroll by one card and dim at either end; the row's edges
 * fade out. Each card: green stat stamp, serif title, subtitle, a 3-line
 * teaser and a "Read on Medium" link. Posts without a teaser show title +
 * link only; posts with an `image` get a cover.
 *
 * Renders nothing until lib/content.ts has a published (non-draft) post —
 * drafts are visible only in `npm run dev`.
 */

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Rich from "@/components/ui/Rich";
import Section from "@/components/ui/Section";
import { publishedPosts, writingIntro } from "@/lib/content";
import type { Post } from "@/lib/types";

function PostCard({ post }: { post: Post }) {
  return (
    <article
      data-card
      className="group relative flex w-[78vw] max-w-[330px] flex-shrink-0 snap-start flex-col rounded-xl border border-line bg-white p-6 transition-colors duration-200 hover:border-sage-line sm:w-[330px]"
    >
      {post.image && (
        <div className="relative -mx-2 -mt-2 mb-5 aspect-video overflow-hidden rounded-lg">
          <Image src={post.image} alt="" fill sizes="330px" className="object-cover saturate-[0.8] transition duration-300 group-hover:saturate-100" />
        </div>
      )}

      {post.stat && (
        <span className="mb-4 self-start rounded-full bg-forest px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-white">{post.stat}</span>
      )}
      {post.draft && (
        <span className="mb-3 self-start rounded-full bg-amber-100 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-amber-800">
          Draft · dev only
        </span>
      )}

      <h3 className="font-serif text-[1.3rem] font-normal leading-tight text-ink">{post.title}</h3>
      {post.subtitle && <p className="mt-2 text-xs leading-snug text-muted">{post.subtitle}</p>}
      {post.date && <p className="mt-1 text-xs font-semibold tabular-nums text-muted">{post.date}</p>}

      {post.teaser && (
        <p className="rich mt-4 line-clamp-3 text-sm leading-relaxed text-body">
          <Rich text={post.teaser} />
        </p>
      )}

      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto self-start pt-5 text-[0.78rem] font-semibold text-forest underline decoration-forest/40 underline-offset-2 hover:decoration-forest"
      >
        Read on Medium ↗
      </a>
    </article>
  );
}

/** Round ‹ / › button. */
function ArrowButton({ dir, disabled, onClick }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous articles" : "Next articles"}
      className="btn-scale flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink hover:border-forest hover:text-forest disabled:pointer-events-none disabled:opacity-35"
    >
      <Icon className="h-4 w-4" aria-hidden />
    </button>
  );
}

export default function Writing() {
  const posts = publishedPosts();
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  // Track whether we're at either end, to dim the arrows.
  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  /** Scroll by one card (width + gap). */
  const scrollByCard = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };

  if (posts.length === 0) return null;

  return (
    <Section
      id="writing"
      number={6}
      label="Writing"
      title="Notes & essays"
      intro={<Rich text={writingIntro} />}
      aside={
        <div className="hidden gap-2 sm:flex">
          <ArrowButton dir="prev" disabled={edges.start} onClick={() => scrollByCard(-1)} />
          <ArrowButton dir="next" disabled={edges.end} onClick={() => scrollByCard(1)} />
        </div>
      }
    >
      <div
        ref={track}
        onScroll={update}
        tabIndex={0}
        role="region"
        aria-label="Articles — scroll sideways for more"
        className="carousel-fade -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-2 outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-forest/40 [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((post) => (
          <PostCard key={post.title} post={post} />
        ))}
      </div>
    </Section>
  );
}
