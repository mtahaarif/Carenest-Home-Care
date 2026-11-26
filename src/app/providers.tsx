"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useEngagementWatcher } from "@/hooks/use-user-engaged";

/** Site-wide client providers. Auth (Supabase) and toasts are scoped to the pages that use them. */
export function Providers({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEngagementWatcher();

  // Hydration is done: let the reveal runtime start fading whole sections (see reveal-runtime.ts).
  useEffect(() => {
    (window as Window & { __revealSections?: () => void }).__revealSections?.();
  }, []);

  // Start each newly visited page at the top.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return children;
}
