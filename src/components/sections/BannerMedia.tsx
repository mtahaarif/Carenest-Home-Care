"use client";

import { useCallback, useEffect, useState } from "react";
import { Img as Image, srcSetOf } from "@/components/ui/img";
import { ChevronLeft, ChevronRight } from "@/components/icons";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useUserEngaged } from "@/hooks/use-user-engaged";
import type { SiteImage } from "@/lib/images";
import { cn } from "@/lib/utils";

export interface BannerImage {
  image: SiteImage;
  /** Tailwind object-position class, e.g. "object-[70%_center]". */
  position?: string;
}

interface BannerMediaProps {
  images: BannerImage[];
  /** Milliseconds per slide when there is more than one image. */
  interval?: number;
  controls?: boolean;
  className?: string;
}

/**
 * Full-bleed banner background: slow Ken Burns zoom, CSS scroll parallax (`banner-parallax`), cross-fading slideshow
 * (when given several images) and a left-to-right wash so copy stays legible. All motion is CSS: the incoming slide
 * fades in over the outgoing one, which is removed once the cross-fade has finished.
 */
/** Banner height: BANNER_VH% of the viewport + BANNER_EXTRA_PX (keep in sync with the `h-banner` utility in globals.css). */
const BANNER_VH = 80;
const BANNER_EXTRA_PX = 100;
/** Peak Ken Burns zoom (keep in sync with `@keyframes ken-burns` in globals.css). */
const ZOOM = 1.06;

/** Below this width the photo sits under the 70–90% opaque mobile wash (see the `lg:hidden` wash below). */
const WASHED_MAX_WIDTH = 1023;
/** Share of the drawn resolution requested under the wash: the softening is invisible beneath it. */
const WASHED_SCALE = 0.3;

/**
 * `sizes` for a cover-cropped banner photo: it is drawn at whichever is larger, the full viewport width
 * or the banner height × the photo's aspect ratio (tall phone banners crop landscape photos wide).
 * On phones and tablets the photo shows through a 70–90% opaque legibility wash, so 30% of that resolution
 * looks identical; it keeps the LCP image at ~30–70 KB even on 3× screens (instead of the 200 KB 1920w file).
 */
function bannerSizes(aspect: number) {
  const size = (scale: number) => {
    const k = aspect * ZOOM * scale;
    return `max(${Math.ceil(100 * ZOOM * scale)}vw, calc(${Math.ceil(BANNER_VH * k)}vh + ${Math.ceil(BANNER_EXTRA_PX * k)}px))`;
  };
  return `(max-width: ${WASHED_MAX_WIDTH}px) ${size(WASHED_SCALE)}, ${size(1)}`;
}

export function BannerMedia({ images, interval = 6500, controls = false, className }: BannerMediaProps) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [{ index, prev, moved }, setSlides] = useState<{ index: number; prev: number | null; moved: boolean }>({ index: 0, prev: null, moved: false });
  const [hidden, setHidden] = useState(false);
  const engaged = useUserEngaged();
  // Autoplay starts after the first interaction so the initial render settles fast.
  const paused = hidden || !engaged;
  const multi = images.length > 1;
  const sizesFor = (b: BannerImage) => bannerSizes(b.image.src.width / b.image.src.height);

  const show = useCallback((to: (i: number) => number) => setSlides((s) => (to(s.index) === s.index ? s : { index: to(s.index), prev: s.index, moved: true })), []);
  const go = useCallback((dir: 1 | -1) => show((i) => (i + dir + images.length) % images.length), [show, images.length]);

  // Drop the outgoing slide once the incoming one has fully faded in over it.
  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setSlides((s) => ({ ...s, prev: null })), 1400);
    return () => clearTimeout(t);
  }, [prev]);

  useEffect(() => {
    if (!multi || paused || reduceMotion) return;
    const t = setTimeout(() => go(1), interval);
    return () => clearTimeout(t);
  }, [index, multi, paused, reduceMotion, interval, go]);

  // Download and decode the next slide ahead of time so it cross-fades in fully loaded.
  useEffect(() => {
    if (!multi || !engaged) return;
    const next = images[(index + 1) % images.length];
    const img = new window.Image();
    img.sizes = bannerSizes(next.image.src.width / next.image.src.height);
    img.srcset = srcSetOf(next.image.src);
    img.decode().catch(() => {});
  }, [index, multi, engaged, images]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const current = images[index];

  return (
    <div className={cn("absolute inset-0 -z-10 overflow-hidden", className)}>
      <div className="banner-parallax absolute inset-0">
        {prev !== null && (
          <div key={images[prev].image.src.name} className="absolute inset-0">
            <Image
              src={images[prev].image.src}
              alt=""
              sizes={sizesFor(images[prev])}
              placeholder="empty"
              className={cn("absolute inset-0 h-full w-full object-cover", images[prev].position ?? "object-center")}
            />
          </div>
        )}
        <div
          key={current.image.src.name}
          // Every slide after the first fades in with a gentle zoom (a stronger one stretches the photo past its native pixels).
          style={moved ? { animation: `fade-in 1.4s ease-in-out both, ken-burns ${interval / 1000 + 2}s linear both` } : undefined}
          className="absolute inset-0"
        >
          {/* The first slide is the LCP element: preload it at high priority. */}
          <Image
            src={current.image.src}
            alt={current.image.alt}
            sizes={sizesFor(current)}
            preload={!moved && index === 0}
            loading={!moved && index === 0 ? "eager" : "lazy"}
            fetchPriority={!moved && index === 0 ? "high" : "auto"}
            placeholder="blur"
            className={cn("absolute inset-0 h-full w-full object-cover", current.position ?? "object-center")}
          />
        </div>
      </div>

      {/* Legibility washes: vertical on mobile, from the left on desktop, and a fade into the page below. */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background/70 lg:hidden" />
      <div className="absolute inset-0 hidden bg-banner-wash lg:block" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />

      {multi && controls && (
        // Large screens only: on narrower ones the controls would overlap the banner copy.
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 hidden lg:block">
          <div className="container flex justify-end">
            <div className="pointer-events-auto flex items-center gap-3 rounded-full glass py-1.5 pl-4 pr-1.5">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Banner slides">
                {images.map((img, i) => (
                  <button
                    key={img.image.src.name}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show slide ${i + 1}`}
                    onClick={() => show(() => i)}
                    className={cn("relative h-1.5 overflow-hidden rounded-full bg-foreground/15 transition-all duration-500", i === index ? "w-10" : "w-4 hover:bg-foreground/30")}
                  >
                    {i === index && (
                      // scaleX (composited) rather than width, which would relayout every frame.
                      <span
                        key={`${index}-${paused}`}
                        className="absolute inset-0 origin-left rounded-full bg-primary"
                        style={reduceMotion || paused ? undefined : { animation: `grow-x ${interval}ms linear both` }}
                      />
                    )}
                  </button>
                ))}
              </div>
              <span className="w-12 text-center text-xs font-bold tabular-nums text-foreground/70">
                {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </span>
              <button onClick={() => go(-1)} aria-label="Previous slide" className="grid h-9 w-9 place-items-center rounded-full bg-white/80 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button onClick={() => go(1)} aria-label="Next slide" className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
