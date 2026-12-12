"use client";

/**
 * Nav
 * Fixed top navigation bar.
 *  - Transparent at the top of the page; gains a blurred cream background
 *    once the visitor scrolls.
 *  - Highlights the link of the section currently in view (scroll-spy).
 *  - Collapses to a hamburger menu below the `lg` breakpoint.
 */

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/BrandIcons";
import { navLinks, profile } from "@/lib/content";

/** A section counts as "active" once its top passes this many px from the viewport top. */
const SPY_OFFSET = 140;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      // The last section whose top is above the offset is the active one
      // (none while the visitor is still on the hero).
      let current = "";
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el && el.getBoundingClientRect().top <= SPY_OFFSET) current = link.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        solid ? "border-b border-line bg-cream/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1100px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo: monogram + name */}
        <a href="#about" className="group flex items-center gap-2.5">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-sm bg-forest font-serif text-[0.95rem] italic text-cream transition-opacity duration-200 group-hover:opacity-80">
            {profile.initials}
          </div>
          <span className="text-base font-semibold text-ink">{profile.name}</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link pb-0.5 text-[0.95rem] font-medium text-body transition-colors duration-200 hover:text-ink ${
                active === link.href ? "active" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop call-to-action buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-scale rounded-full border border-ink px-5 py-2.5 text-sm font-semibold text-ink transition-all hover:bg-ink hover:text-white"
          >
            View Resume
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-scale inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-light"
          >
            <LinkedinIcon size={15} className="flex-shrink-0" />
            Let&apos;s Connect
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button className="p-2 text-ink lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="border-t border-line px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 font-medium text-ink hover:bg-sage"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex gap-3">
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-full border border-ink py-2.5 text-center text-sm font-semibold text-ink">
              View Resume
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-full bg-forest py-2.5 text-center text-sm font-semibold text-white">
              Let&apos;s Connect
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
