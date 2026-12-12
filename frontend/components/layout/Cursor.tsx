"use client";

/**
 * Cursor
 * Custom mouse cursor: a small green dot that follows the pointer exactly,
 * plus a ring that trails behind it and grows over links / buttons.
 *
 * Only activates on devices with a precise pointer (mouse / trackpad); touch
 * devices keep their default behaviour. Adding `has-cursor` to <body> hides
 * the native cursor (see globals.css).
 */

import { useEffect, useRef } from "react";

/** How quickly the ring catches up with the dot each frame (0–1). */
const RING_FOLLOW = 0.18;
/** Ring scale while hovering something clickable. */
const HOVER_SCALE = 1.6;

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.body.classList.add("has-cursor");

    const pointer = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let hovering = false;
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      hovering = !!(e.target as HTMLElement).closest("a, button, [role=button]");
    };

    // Animation loop: move the dot directly, ease the ring towards the pointer.
    const tick = () => {
      ringPos.x += (pointer.x - ringPos.x) * RING_FOLLOW;
      ringPos.y += (pointer.y - ringPos.y) * RING_FOLLOW;
      if (dot.current) dot.current.style.transform = `translate(${pointer.x - 3}px, ${pointer.y - 3}px)`;
      if (ring.current) {
        ring.current.style.transform = `translate(${ringPos.x - 16}px, ${ringPos.y - 16}px) scale(${hovering ? HOVER_SCALE : 1})`;
        ring.current.style.backgroundColor = hovering ? "rgba(61,92,53,0.08)" : "transparent";
      }
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  const base = "pointer-events-none fixed left-0 top-0 z-[10000] hidden rounded-full [@media(pointer:fine)]:block";
  return (
    <>
      <div ref={dot} className={`${base} h-1.5 w-1.5 bg-forest`} />
      <div ref={ring} className={`${base} h-8 w-8 border border-forest/50 transition-[background-color] duration-200`} />
    </>
  );
}
