/**
 * Logo
 * Renders an organisation logo from /public/logos at a fixed height, with the
 * width derived from the file's aspect ratio and an optional optical-size
 * correction (see lib/logos.ts).
 * SVGs are served as-is (`unoptimized`) — Next's image optimiser is for photos.
 */

import Image from "next/image";
import { LOGOS } from "@/lib/logos";

type Props = {
  src: string;
  /** Organisation name — read by screen readers in place of the logo. */
  alt: string;
  /** Rendered height in px. */
  height: number;
  className?: string;
};

export default function Logo({ src, alt, height, className = "" }: Props) {
  const { aspect = 1, scale = 1 } = LOGOS[src] ?? {};
  const h = Math.round(height * scale);
  return <Image src={src} alt={alt} width={Math.round(h * aspect)} height={h} unoptimized className={`object-contain ${className}`} />;
}
