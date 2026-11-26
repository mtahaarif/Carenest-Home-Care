"use client";

import { useEffect, useRef, useState } from "react";
import { Img as Image } from "@/components/ui/img";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeading } from "@/components/fx/SectionHeading";
import { Button } from "@/components/ui/button";
import { SERVICES, serviceHref } from "@/content/site";
import { useInView } from "@/hooks/use-in-view";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

const AUTO_MS = 5000;

/**
 * Expanding image panels: one service is open at a time; the rest collapse to slim
 * labelled columns (rows on mobile). Auto-advances until the visitor interacts.
 */
export function CareShowcase() {
  const [active, setActive] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, "-20% 0px");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const autoplay = inView && !interacting && !reduceMotion;

  useEffect(() => {
    if (!autoplay) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % SERVICES.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [active, autoplay]);

  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our services"
            title={
              <>
                The care <span className="accent-word text-primary">we offer</span>
              </>
            }
            description="From companion care to specialized memory support, we offer services that adapt to your family's unique needs."
          />
          <Reveal delay={0.2}>
            <Button asChild variant="outline" size="lg">
              <Link href="/services">
                View all services <ArrowUpRight />
              </Link>
            </Button>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <div
            ref={ref}
            onMouseEnter={() => setInteracting(true)}
            onMouseLeave={() => setInteracting(false)}
            onFocusCapture={() => setInteracting(true)}
            onBlurCapture={() => setInteracting(false)}
            className="flex flex-col gap-3 lg:h-[620px] lg:flex-row"
          >
            {SERVICES.map((s, i) => {
              const open = i === active;
              return (
                <div
                  key={s.slug}
                  onMouseEnter={() => setActive(i)}
                  style={{ flexGrow: open ? 7 : 1 }}
                  className={cn(
                    "group relative min-w-0 overflow-hidden lg:basis-0 rounded-[2rem] bg-ink transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    open ? "h-[26rem] lg:h-auto" : "h-[5.5rem] lg:h-auto",
                  )}
                >
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    sizes="(min-width: 1024px) 60vw, 92vw"
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover transition-all duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)]",
                      open ? "scale-100 opacity-100" : "scale-110 opacity-60 grayscale-[40%]",
                    )}
                  />
                  <div className={cn("absolute inset-0 transition-colors duration-700", open ? "bg-gradient-to-t from-ink via-ink/35 to-transparent" : "bg-ink/55")} />

                  {/* Auto-advance progress */}
                  {open && (
                    <div className="absolute inset-x-6 top-5 h-[3px] overflow-hidden rounded-full bg-white/20">
                      {/* scaleX (composited) rather than width, which would relayout every frame for 5 s. */}
                      <div
                        key={`${active}-${autoplay}`}
                        className="h-full origin-left rounded-full bg-accent"
                        style={autoplay ? { animation: `grow-x ${AUTO_MS}ms linear both` } : undefined}
                      />
                    </div>
                  )}

                  {/* Collapsed label */}
                  {!open && (
                    <button
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-label={`Show ${s.title}`}
                      className="absolute inset-0 flex items-center gap-4 px-6 text-left text-white lg:flex-col lg:justify-between lg:px-0 lg:py-7"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl glass-dark text-accent transition-transform duration-500 group-hover:scale-110">
                        <s.icon className="h-5 w-5" />
                      </span>
                      <span className="flex-1 text-lg font-bold lg:flex-none lg:rotate-180 lg:whitespace-nowrap lg:[writing-mode:vertical-rl]">{s.title}</span>
                      <span className="text-xs font-bold text-white/50">0{i + 1}</span>
                    </button>
                  )}

                  {/* Expanded content */}
                  {open && (
                    <div key={s.slug} className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
                      <div className="flex animate-rise items-center gap-3 [animation-delay:250ms]">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl glass-dark text-accent">
                          <s.icon className="h-6 w-6" />
                        </span>
                        <span className="eyebrow text-white/70">Service 0{i + 1}</span>
                      </div>
                      <h3 className="mt-5 animate-rise text-3xl font-bold leading-tight [animation-delay:320ms] md:text-5xl">{s.title}</h3>
                      <p className="mt-3 max-w-md animate-rise text-base text-white/80 [animation-delay:390ms] md:text-lg">{s.description}</p>
                      <div className="mt-7 animate-rise [animation-delay:460ms]">
                        <Link
                          href={serviceHref(s.slug)}
                          className="group/link inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-semibold text-ink transition-colors hover:bg-accent"
                        >
                          Explore {s.title}
                          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover/link:rotate-45">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
