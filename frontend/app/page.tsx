/**
 * Home page — the whole portfolio is a single scrolling page.
 *
 * Order follows what a recruiter needs, in sequence:
 *   who (Hero) → proof (Work) → track record (Experience) → toolkit (Skills)
 *   → credentials (Education, Recognition) → voice (Writing) → reach (Contact).
 * Every section uses the shared <Section/> shell (components/ui/Section.tsx),
 * numbered 01–07, and keeps secondary detail behind tabs / toggles / a carousel.
 * Content for each section comes from lib/content.ts.
 */

import Cursor from "@/components/layout/Cursor";
import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Recognition from "@/components/sections/Recognition";
import Skills from "@/components/sections/Skills";
import Work from "@/components/sections/Work";
import Writing from "@/components/sections/Writing";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Page-level chrome */}
      <ScrollProgress />
      <Cursor />
      <Nav />

      <main>
        <Hero />
        <Marquee />
        <Work />
        <Experience />
        <Skills />
        <Education />
        <Recognition />
        <Writing />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
