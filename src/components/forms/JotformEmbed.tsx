"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const JOTFORM_ORIGIN = /^https:\/\/([a-z0-9-]+\.)*jotform\.com$/;

/**
 * Jotform form in a lazily loaded iframe (nothing downloads until it nears the viewport).
 * Jotform forms post `setHeight:<px>:<formId>` to the parent page; we size the iframe to fit
 * so it never scrolls internally. Only messages from jotform.com are trusted.
 */
export function JotformEmbed({ formId, title, className, minHeight = 720 }: { formId: string; title: string; className?: string; minHeight?: number }) {
  const ref = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const frame = ref.current;
      if (!frame || e.source !== frame.contentWindow || !JOTFORM_ORIGIN.test(e.origin) || typeof e.data !== "string") return;
      const [command, value] = e.data.split(":");
      if (command === "setHeight") {
        const height = Number.parseInt(value, 10);
        if (height > 0) frame.style.height = `${height}px`;
      } else if (command === "scrollIntoView") {
        frame.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={ref}
      id={`JotFormIFrame-${formId}`}
      title={title}
      src={`https://form.jotform.com/${formId}`}
      loading="lazy"
      allow="fullscreen"
      className={cn("block w-full border-0", className)}
      style={{ height: minHeight }}
    />
  );
}
