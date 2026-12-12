/**
 * ListRow — compact card used by Education and Recognition so both look alike:
 *   [seal / icon]  Title · meta
 *                  secondary line(s)
 */

import type { ReactNode } from "react";

export default function ListRow({ media, children }: { media: ReactNode; children: ReactNode }) {
  return (
    <li className="flex gap-3.5 rounded-xl border border-line bg-white p-5 transition-colors duration-200 hover:border-sage-line">
      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center">{media}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </li>
  );
}
