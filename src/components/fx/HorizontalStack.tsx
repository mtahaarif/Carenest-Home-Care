"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useScrollVar } from "@/components/fx/scroll-var";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

/**
 * Desktop: section pins; each card slides in from the right and stacks over the previous one
 * with a fanned offset. Mobile / reduced motion: a simple grid.
 *
 * The section's scroll progress is written to `--p` (see scroll-var.ts) and every card position,
 * the step counter and the progress bar are computed from it in CSS: no per-frame React work.
 */
export function HorizontalStack({
  items,
  header,
  className,
  cardWidth = 380,
  offset = 80,
  cardHeight = 440,
}: {
  items: ReactNode[];
  header?: ReactNode;
  className?: string;
  cardWidth?: number;
  offset?: number;
  cardHeight?: number;
}) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const ref = useRef<HTMLElement>(null);
  // p = 0 when the section's top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
  useScrollVar(ref, 0, 1);
  const total = items.length;
  const segment = 1 / Math.max(1, total - 1);

  if (!isDesktop || reduceMotion) {
    return (
      <section ref={ref} className={cn("relative py-24", className)}>
        <div className="container">{header}</div>
        <div className="container mt-12 grid gap-5 sm:grid-cols-2">
          {items.map((item, i) => (
            <div key={i} style={{ minHeight: cardHeight * 0.8 }}>
              {item}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className={cn("relative", className)} style={{ height: `${total * 70 + 30}vh` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="container grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            {header}
            <div className="mt-10 flex items-center gap-4">
              {/* Step counter: every number is stacked; only the one matching the progress is shown. */}
              <span className="relative inline-grid text-5xl font-extrabold tabular-nums tracking-tighter text-foreground">
                {items.map((_, i) => (
                  <span
                    key={i}
                    aria-hidden={i > 0}
                    className="col-start-1 row-start-1 transition-opacity duration-200"
                    // 1 for the step nearest the progress, 0 otherwise (a step function; the transition softens the swap).
                    style={{ opacity: `clamp(0, (0.5 - max(var(--p, 0) * ${total - 1} - ${i}, ${i} - var(--p, 0) * ${total - 1})) * 1000, 1)` }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                ))}
              </span>
              <span className="h-px w-16 bg-foreground/20" />
              <span className="text-lg font-semibold text-muted-foreground">{String(total).padStart(2, "0")}</span>
            </div>
            <div className="mt-6 h-1 w-56 overflow-hidden rounded-full bg-foreground/10">
              <div className="h-full origin-left rounded-full bg-gradient-to-r from-primary to-accent" style={{ transform: "scaleX(var(--p, 0))" }} />
            </div>
          </div>
          <div className="relative" style={{ height: cardHeight, width: cardWidth + offset * (total - 1) }}>
            {items.map((item, i) => {
              // k: 0 → 1 while this card slides from off-screen right to its fanned slot.
              const style: CSSProperties =
                i === 0
                  ? { zIndex: 0 }
                  : ({
                      zIndex: i,
                      "--k": `clamp(0, (var(--p, 0) - ${(i - 1) * segment}) / ${segment}, 1)`,
                      transform: `translateX(calc(100vw + (${i * offset}px - 100vw) * var(--k))) rotate(calc(10deg - 10deg * var(--k)))`,
                    } as CSSProperties);
              return (
                <div key={i} style={style} className="absolute left-0 top-0 h-full will-change-transform">
                  <div style={{ width: cardWidth }} className="h-full">
                    {item}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
