/**
 * Container
 * Centres content at the site's max width (1100px) with responsive side padding.
 * Every section uses this so the page edges line up.
 */

import type { ReactNode } from "react";

export default function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}
