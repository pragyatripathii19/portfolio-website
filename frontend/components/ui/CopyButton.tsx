"use client";

/**
 * CopyButton
 * Copies `value` to the clipboard and briefly swaps its label to "Copied".
 */

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

/** How long the "Copied" confirmation stays visible (ms). */
const CONFIRM_MS = 1600;

export default function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), CONFIRM_MS);
    } catch {
      // Clipboard API can be blocked (e.g. insecure context) — fail silently.
    }
  };

  return (
    <button
      onClick={copy}
      aria-label={`Copy ${value}`}
      className="relative whitespace-nowrap rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-ink transition-all hover:border-forest hover:text-forest"
    >
      {/* Cross-fade between the two labels. */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "copied" : "copy"}
          className="flex items-center gap-1"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
