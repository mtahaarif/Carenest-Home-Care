"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LazyMotion, MotionConfig } from "motion/react";

const loadMotionFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

function RouteScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

/**
 * Lazily loaded animation features (LazyMotion, strict: only the light `m` components are allowed),
 * reduced-motion aware config and scroll reset on navigation. Scrolling itself is native.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <RouteScrollReset />
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
