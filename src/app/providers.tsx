"use client";

import { useEffect, type ReactNode } from "react";
import { MotionProvider } from "@/components/fx/MotionProvider";
import { useEngagementWatcher } from "@/hooks/use-user-engaged";

/** Site-wide client providers. Auth (Supabase) and toasts are scoped to the pages that use them. */
export function Providers({ children }: { children: ReactNode }) {
  useEngagementWatcher();
  // Hydration is done: let the reveal runtime start fading whole sections (see reveal-runtime.ts).
  useEffect(() => {
    (window as Window & { __revealSections?: () => void }).__revealSections?.();
  }, []);
  return (
    <MotionProvider>
      {children}
    </MotionProvider>
  );
}
