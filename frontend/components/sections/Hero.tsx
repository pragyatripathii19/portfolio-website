"use client";

/**
 * Hero  (#about)
 * First screen of the site — answers "who is this?" at a glance.
 * Two columns on desktop:
 *   left  – status badge, headline, focus-area pills, degrees (with seals), CTA buttons
 *           and a two-sentence intro.
 *   right – floating photo "stamp" with a credential chip and a rotating seal.
 * On mobile the photo stacks above the text.
 *
 * Every left-column row fades in on page load, staggered top to bottom.
 */

import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";
import Rich from "@/components/ui/Rich";
import RotatingStamp from "@/components/ui/RotatingStamp";
import { hero, profile } from "@/lib/content";
import { EASE, STAGGER } from "@/lib/motion";

/** Entrance delay for the n-th row of the text column. */
const step = (n: number) => n * STAGGER;

function HeroText() {
  return (
    <div className="order-2 lg:order-1">
      {/* Status badge */}
      <Reveal variant="hero" onMount delay={step(1)}>
        <span className="inline-flex items-center gap-2 rounded-full border border-forest bg-sage px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-forest">
          <span className="dot-green" />
          {hero.badge}
        </span>
      </Reveal>

      {/* Headline — last word in italic serif green, popping in slightly later */}
      <Reveal variant="hero" onMount delay={step(2)}>
        <h1 className="mt-5 font-black leading-[0.95] tracking-[-0.04em] text-ink" style={{ fontSize: "clamp(2.1rem, 6vw, 4rem)" }}>
          {hero.headline[0]}
          <br />
          {hero.headline[1]}{" "}
          <motion.span
            className="inline-block font-serif font-normal italic text-forest"
            initial={{ opacity: 0, y: 12, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease: EASE }}
          >
            {hero.accent}
          </motion.span>
        </h1>
      </Reveal>

      {/* Focus areas — first pill dark, the rest green */}
      <Reveal variant="hero" onMount delay={step(3)} className="mt-5 flex flex-wrap items-center gap-2">
        {hero.pills.map((pill, i) => (
          <span key={pill} className={`rounded-full px-4 py-2 text-sm font-semibold text-white ${i === 0 ? "bg-ink" : "bg-forest"}`}>
            {pill}
          </span>
        ))}
      </Reveal>

      {/* Degrees — school in bold, degree in body colour */}
      <Reveal variant="hero" onMount delay={step(4)}>
        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[1.05rem] font-semibold leading-snug text-body">
          {hero.credentials.map((c, i) => (
            // Each degree stays on one line; on phones they stack, so the separator is hidden.
            <span key={c.school} className="inline-flex items-center whitespace-nowrap">
              {i > 0 && <span className="mr-2 hidden text-sage-line sm:inline">·</span>}
              <Logo src={c.logo} alt="" height={20} className="mr-1.5" />
              <strong className="text-ink">{c.school}</strong>&nbsp;— {c.degree}
            </span>
          ))}
        </p>
      </Reveal>

      {/* Calls to action */}
      <Reveal variant="hero" onMount delay={step(5)} className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row">
        <a
          href="#work"
          className="btn-scale flex min-h-[44px] items-center justify-center rounded-full bg-ink px-6 py-3 text-center text-sm font-semibold text-white hover:bg-forest sm:inline-flex"
        >
          View My Work
        </a>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-scale flex min-h-[44px] items-center justify-center rounded-full border border-ink px-6 py-3 text-center text-sm font-semibold text-ink hover:border-forest hover:text-forest sm:inline-flex"
        >
          View Resume
        </a>
      </Reveal>

      {/* Short intro with a green rule on the left */}
      <Reveal variant="hero" onMount delay={step(6)} className="mb-4 mt-6 border-l-2 border-forest/40 pl-4">
        <p className="rich text-justify text-[0.88rem] leading-relaxed text-body">
          <Rich text={hero.intro} />
        </p>
      </Reveal>
    </div>
  );
}

function HeroPhoto() {
  return (
    <motion.div
      className="order-1 flex justify-center lg:order-2"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
    >
      <div className="relative" style={{ width: "clamp(180px, 40vw, 320px)", height: "clamp(180px, 40vw, 320px)" }}>
        {/* Tilted, floating frame with dashed border */}
        <div className="stamp-float relative h-full w-full overflow-hidden rounded-lg border-[3px] border-dashed border-forest bg-sage">
          <Image
            src={profile.photo}
            alt={profile.name}
            fill
            sizes="(max-width: 768px) 40vw, 320px"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
            style={{ objectPosition: "50% 28%" }} // keep the face centred in the square crop
          />

          {/* Top-left credential chip */}
          <div className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-forest px-2 py-1 text-[0.55rem] font-bold text-white">
            <BadgeCheck className="h-3 w-3" strokeWidth={2.25} aria-hidden />
            {hero.photoChip}
          </div>
        </div>

        {/* Rotating seal overlapping the bottom-left corner */}
        <div className="absolute -bottom-5 -left-5 z-20">
          <RotatingStamp text={hero.stampText} center={profile.initials} />
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="about" className="flex min-h-[88vh] flex-col justify-center pb-6 pt-20 lg:pb-0 lg:pt-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
          <HeroText />
          <HeroPhoto />
        </div>
      </Container>
    </section>
  );
}
