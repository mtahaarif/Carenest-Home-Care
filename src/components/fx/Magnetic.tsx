"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

/** Wraps an element so it drifts toward the pointer while hovered (mouse only; a CSS transition eases it). */
export function Magnetic({ children, className, strength = 0.3 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (e.pointerType !== "mouse" || !el) return;
    const rect = el.getBoundingClientRect();
    el.style.translate = `${(e.clientX - (rect.left + rect.width / 2)) * strength}px ${(e.clientY - (rect.top + rect.height / 2)) * strength}px`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.translate = "";
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} className={cn("inline-block transition-[translate] duration-300 ease-out", className)}>
      {children}
    </div>
  );
}
