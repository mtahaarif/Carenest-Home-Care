"use client";

import { useEffect, useState, type ReactNode } from "react";
import { m } from "motion/react";

/** True once the first page has hydrated; later templates are client-side navigations. */
let hasHydrated = false;

/**
 * Re-mounts on every navigation. The initial page load renders immediately (no hidden content,
 * so it never delays First/Largest Contentful Paint); subsequent navigations fade the new page in.
 */
export default function Template({ children }: { children: ReactNode }) {
  const [isInitialLoad] = useState(() => !hasHydrated);

  useEffect(() => {
    hasHydrated = true;
  }, []);

  if (isInitialLoad) return <>{children}</>;

  return (
    <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, ease: "easeOut" }}>
      {children}
    </m.div>
  );
}
