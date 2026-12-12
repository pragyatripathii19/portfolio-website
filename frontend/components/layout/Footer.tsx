"use client";

/**
 * Footer
 * Copyright line plus a row of tiny "postage stamp" social links that drop in
 * at slight angles and straighten on hover. Links with an empty URL in
 * lib/content.ts are hidden automatically.
 */

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { GithubIcon, KaggleIcon, LinkedinIcon, MediumIcon } from "@/components/ui/BrandIcons";
import { copyrightYear, profile } from "@/lib/content";
import { STAGGER } from "@/lib/motion";

/** Resting tilt (deg) of each stamp, in order. */
const TILTS = [-6, -3, -5, -2];

/** Row of 4 tiny dashes that mimic a stamp's perforated edge. */
function Perforation() {
  return (
    <div className="flex gap-[1px] px-[2px]">
      {[0, 1, 2, 3].map((k) => (
        <div key={k} className="h-[2px] flex-1 rounded-full bg-[#F0EDE8]" />
      ))}
    </div>
  );
}

type StampProps = { href: string; color: string; tilt: number; label: string; index: number; children: ReactNode };

function Stamp({ href, color, tilt, label, index, children }: StampProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="relative block w-[22px] select-none"
      initial={{ opacity: 0, y: 16, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ y: -3, rotate: 0, scale: 1.15 }}
      viewport={{ once: true }}
      transition={{ delay: index * STAGGER, type: "spring", stiffness: 300, damping: 18 }}
    >
      <div className="pt-[2px]">
        <Perforation />
      </div>
      {/* Stamp paper (off-white) around a brand-coloured face. */}
      <div className="mx-[1px] border-x border-[#E4E0D8] bg-[#FAF8F4]">
        <div className="flex items-center justify-center p-[3px] text-white" style={{ background: color }}>
          {children}
        </div>
      </div>
      <div className="pb-[2px]">
        <Perforation />
      </div>
    </motion.a>
  );
}

export default function Footer() {
  const stamps = [
    { href: profile.links.linkedin, color: "#0A66C2", label: "LinkedIn", icon: <LinkedinIcon size={12} /> },
    { href: profile.links.github, color: "#24292E", label: "GitHub", icon: <GithubIcon size={12} /> },
    { href: profile.links.kaggle, color: "#20BEFF", label: "Kaggle", icon: <KaggleIcon size={12} /> },
    { href: profile.links.medium, color: "#000000", label: "Medium", icon: <MediumIcon size={12} /> },
  ].filter((s) => s.href);

  return (
    <footer className="py-6 sm:py-8">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between border-t border-line pt-6">
          <p className="text-xs text-muted">
            © {copyrightYear} {profile.name}
          </p>
          <div className="flex items-center gap-2 sm:gap-3">
            {stamps.map((s, i) => (
              <Stamp key={s.label} href={s.href} color={s.color} tilt={TILTS[i % TILTS.length]} label={s.label} index={i}>
                {s.icon}
              </Stamp>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
