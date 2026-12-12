"use client";

/**
 * ScrollProgress
 * A 2px green bar fixed to the top of the viewport whose width tracks how far
 * the visitor has scrolled through the page (styled by `.scroll-progress`).
 */

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setPercent(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <div className="scroll-progress" style={{ width: `${percent}%` }} />;
}
