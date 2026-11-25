"use client";

import { useRef, type CSSProperties } from "react";
import { useScrollVar } from "@/components/fx/scroll-var";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked word-by-word reveal. Words listed in `highlight` get the accent treatment.
 * The paragraph receives one `--p` variable; each word's opacity/offset is computed in CSS (`text-reveal-word`).
 */
export function TextReveal({ text, className, highlight = [] }: { text: string; className?: string; highlight?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  // p = 0 when the top reaches 85% of the viewport, 1 when the bottom reaches 45%.
  useScrollVar(ref, 0.85, 0.45);
  const words = text.split(" ");
  const w = 1 / words.length;

  return (
    <p ref={ref} className={cn("flex flex-wrap", className)}>
      {words.map((word, i) => {
        const clean = word.replace(/[^\w']/g, "").toLowerCase();
        return (
          <span key={i} className={highlight.includes(clean) ? "accent-word text-primary" : undefined}>
            <span className="text-reveal-word" style={{ "--s": (i * w).toFixed(4), "--w": w.toFixed(4) } as CSSProperties}>
              {word}&nbsp;
            </span>
          </span>
        );
      })}
    </p>
  );
}
