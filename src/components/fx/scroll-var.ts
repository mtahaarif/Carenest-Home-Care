"use client";

import { useEffect, type RefObject } from "react";

/**
 * One passive scroll listener for every scroll-linked element on the page. Each registered element
 * gets a `--p` CSS variable (0 → 1 as it crosses its range); CSS derives the visual effect from it.
 * Only elements near the viewport are measured (IntersectionObserver), reads are batched before
 * writes in a single animation frame, and nothing runs while the page is not scrolling.
 */
interface Entry {
  /** Viewport fraction the element's top edge must reach for p = 0 (1 = bottom of the viewport). */
  start: number;
  /** Viewport fraction the element's bottom edge must reach for p = 1 (0 = top of the viewport). */
  end: number;
  last: number;
}

const entries = new Map<HTMLElement, Entry>();
const active = new Set<HTMLElement>();
let observer: IntersectionObserver | null = null;
let frame = 0;

function update() {
  frame = 0;
  const vh = window.innerHeight;
  const next: [HTMLElement, number][] = [];
  for (const el of active) {
    const e = entries.get(el)!;
    const r = el.getBoundingClientRect();
    const span = e.start * vh - e.end * vh + r.height;
    const p = Math.min(1, Math.max(0, (e.start * vh - r.top) / (span || 1)));
    if (Math.abs(p - e.last) > 0.001) next.push([el, (e.last = p)]);
  }
  for (const [el, p] of next) el.style.setProperty("--p", p.toFixed(4));
}

const schedule = () => {
  if (!frame) frame = requestAnimationFrame(update);
};

function ensureListeners() {
  if (observer) return;
  observer = new IntersectionObserver(
    (list) => {
      for (const it of list) {
        if (it.isIntersecting) active.add(it.target as HTMLElement);
        else active.delete(it.target as HTMLElement);
      }
      schedule();
    },
    { rootMargin: "20% 0px" },
  );
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
}

/** Writes scroll progress to `--p` on the referenced element (skipped with reduced motion). */
export function useScrollVar(ref: RefObject<HTMLElement | null>, start: number, end: number) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ensureListeners();
    entries.set(el, { start, end, last: -1 });
    observer!.observe(el);
    return () => {
      observer?.unobserve(el);
      entries.delete(el);
      active.delete(el);
    };
  }, [ref, start, end]);
}
