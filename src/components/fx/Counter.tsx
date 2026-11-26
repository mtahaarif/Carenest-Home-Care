"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/use-in-view";

const easeOutQuint = (t: number) => 1 - (1 - t) ** 5;

/** Counts up from `from` to `value` each time it scrolls into view. */
export function Counter({ value, from = 0, prefix = "", suffix = "", duration = 1.8, className }: { value: number; from?: number; prefix?: string; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, "0px 0px -15% 0px");

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    const write = (v: number) => (el.textContent = `${prefix}${Math.round(v)}${suffix}`);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      write(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      write(from + (value - from) * easeOutQuint(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, from, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
