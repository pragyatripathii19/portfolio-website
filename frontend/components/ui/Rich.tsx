/**
 * Rich
 * Renders a plain string with two lightweight markups, so content in
 * lib/content.ts can carry emphasis without writing JSX:
 *   **bold**        → <strong>
 *   ==highlight==   → <mark class="highlight"> (sage highlighter stroke)
 *
 * Colour of the bold text comes from the parent: wrap in `.rich` (light
 * backgrounds) or `.rich-dark` (dark backgrounds) — see globals.css.
 *
 * @example <Rich text="Cut QA time by **40%** — ==and nobody noticed==" />
 */

import { Fragment } from "react";

const TOKENS = /(\*\*[^*]+\*\*|==[^=]+==)/g;

export default function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKENS).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("==") && part.endsWith("==")) {
          return (
            <mark key={i} className="highlight">
              {part.slice(2, -2)}
            </mark>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
