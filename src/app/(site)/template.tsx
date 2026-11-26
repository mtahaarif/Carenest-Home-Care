"use client";

import { useEffect, useState, type ReactNode } from "react";

/** True once the first page has hydrated; later templates are client-side navigations. */
let hasHydrated = false;

/**
 * Re-mounts on every navigation (forward and back). The initial page load renders immediately (no
 * hidden content, so it never delays First/Largest Contentful Paint); later navigations fade the new
 * page in with the CSS `animate-fade-in` animation.
 */
export default function Template({ children }: { children: ReactNode }) {
  const [isInitialLoad] = useState(() => !hasHydrated);

  useEffect(() => {
    hasHydrated = true;
  }, []);

  if (isInitialLoad) return <>{children}</>;
  return <div className="animate-fade-in">{children}</div>;
}
