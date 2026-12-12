/**
 * Root layout — wraps every page.
 * Loads the two Google fonts (self-hosted by next/font, exposed as CSS
 * variables consumed in globals.css) and defines SEO / social metadata.
 */

import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";

/** Main typeface for all text. */
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

/** Accent serif, used in italics for single highlighted words ("ship.", "data"). */
const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Pragya Tripathi — Data Scientist | AI Engineer | IIT Madras",
  description:
    "Data Scientist at ION Group building agentic AI and NLP systems. IIT Madras (BSc Data Science) · B.Tech IT, GGSIPU.",
  openGraph: {
    title: "Pragya Tripathi — Data Scientist",
    description: "Data Scientist who builds AI systems. Multi-agent analytics, NLP at scale. IIT Madras.",
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
