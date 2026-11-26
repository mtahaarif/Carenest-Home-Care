"use client";

import { useRef, type ReactNode } from "react";
import { useScrollVar } from "@/components/fx/scroll-var";
import { cn } from "@/lib/utils";

/**
 * Vertically stacking sticky cards: each card pins under the previous one and earlier
 * cards shrink slightly as the stack builds up. The container's scroll progress (`--p`) drives
 * each card's scale in CSS, so scrolling never re-renders React.
 */
export function StackingCards({ items, className, top = 120, gap = 26 }: { items: ReactNode[]; className?: string; top?: number; gap?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  // p = 0 when the container's top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
  useScrollVar(ref, 0, 1);
  const total = items.length;

  return (
    <div ref={ref} className={cn("relative", className)}>
      {items.map((item, i) => {
        const shrink = (total - 1 - i) * 0.045;
        const from = i / total;
        return (
          <div key={i} className={cn("sticky", i < total - 1 && "mb-[18vh]")} style={{ top: top + i * gap }}>
            <div
              className="will-change-transform"
              style={{ transformOrigin: "50% 0%", transform: shrink ? `scale(calc(1 - ${shrink} * clamp(0, (var(--p, 0) - ${from}) / ${1 - from}, 1)))` : undefined }}
            >
              {item}
            </div>
          </div>
        );
      })}
    </div>
  );
}
