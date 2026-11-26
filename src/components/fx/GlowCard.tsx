"use client";

import { useRef, type ComponentProps, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

interface GlowCardProps extends ComponentProps<"div"> {
  /** Adds a subtle 3D tilt that follows the pointer. */
  tilt?: boolean;
}

/**
 * Card with a pointer-tracked glowing border + soft inner spotlight (see `glow-card` utility).
 * The pointer position and tilt are written as CSS variables; CSS does the rendering and easing.
 */
export function GlowCard({ className, children, tilt = false, onPointerMove, onPointerLeave, style, ...props }: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (tilt) {
        el.style.setProperty("--rx", `${((y - rect.height / 2) / rect.height) * -8}deg`);
        el.style.setProperty("--ry", `${((x - rect.width / 2) / rect.width) * 8}deg`);
      }
    }
    onPointerMove?.(e);
  };

  const handleLeave = (e: PointerEvent<HTMLDivElement>) => {
    ref.current?.style.removeProperty("--rx");
    ref.current?.style.removeProperty("--ry");
    onPointerLeave?.(e);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={tilt ? { transform: "perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))", ...style } : style}
      className={cn("glow-card", tilt && "transition-transform duration-300 ease-out", className)}
      {...props}
    >
      {children}
    </div>
  );
}
