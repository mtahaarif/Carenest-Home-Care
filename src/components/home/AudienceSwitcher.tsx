"use client";

import { useState } from "react";
import { Img as Image } from "@/components/ui/img";
import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { Reveal } from "@/components/fx/Reveal";
import { Button } from "@/components/ui/button";
import { CAREGIVER_BENEFITS, FAMILY_BENEFITS } from "@/content/site";
import { IMAGES } from "@/lib/site";
import { cn } from "@/lib/utils";

const AUDIENCES = {
  families: {
    tab: "For Families",
    kicker: "You stay in control",
    title: (
      <>
        Great care starts with <span className="accent-word text-accent">trust.</span>
      </>
    ),
    body: "We believe great care starts with trust, and trust starts with choice. That is why you are in control.",
    items: FAMILY_BENEFITS,
    image: IMAGES.teaConversation,
    alt: "Grandmother and granddaughter enjoying tea together",
    cta: { label: "Get Started", href: "/contact" },
  },
  caregivers: {
    tab: "For Caregivers",
    kicker: "Already caring for someone?",
    title: (
      <>
        Get <span className="accent-word text-accent">paid</span> for it.
      </>
    ),
    body: "You are already doing the work, so let us help you get compensated. When you join Carenest, you get more than a job. You get a partner who supports you every step of the way.",
    items: CAREGIVER_BENEFITS,
    image: IMAGES.patientCare,
    alt: "Caregiver providing medication assistance to elderly patient",
    cta: { label: "Become a Caregiver", href: "/careers" },
  },
} as const;

type Audience = keyof typeof AUDIENCES;

export function AudienceSwitcher() {
  const [active, setActive] = useState<Audience>("families");
  const a = AUDIENCES[active];

  return (
    <section className="py-12 md:py-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink-gradient p-6 text-ink-foreground grain sm:p-10 lg:p-14">
          <div className="absolute inset-0 bg-dots-light opacity-50" aria-hidden />

          <Reveal className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <h2 className="text-3xl font-bold md:text-5xl">
              Built for <span className="accent-word text-accent">everyone</span> in the circle of care
            </h2>
            {/* Equal-width tabs, so one pill can slide between them with a CSS transform. */}
            <div role="tablist" aria-label="Choose audience" className="relative grid shrink-0 grid-cols-2 rounded-full glass-dark p-1.5">
              <span
                aria-hidden
                className={cn(
                  "absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  active === "caregivers" && "translate-x-full",
                )}
              />
              {(Object.keys(AUDIENCES) as Audience[]).map((key) => (
                <button
                  key={key}
                  role="tab"
                  aria-selected={active === key}
                  onClick={() => setActive(key)}
                  className={cn("relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300", active === key ? "text-ink" : "text-ink-foreground/70 hover:text-ink-foreground")}
                >
                  {AUDIENCES[key].tab}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="relative mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Keyed by audience: switching re-mounts both columns, which replays their CSS entrances. */}
            <div key={`${active}-img`} className="relative aspect-[4/3] animate-clip-in overflow-hidden rounded-[2rem]">
              <div className="absolute inset-0 animate-settle">
                <Image src={a.image.src} alt="" sizes="(min-width: 1024px) 45vw, 90vw" className="h-full w-full object-cover" />
              </div>
            </div>

            <div key={`${active}-copy`}>
              <p className="eyebrow animate-rise text-accent">{a.kicker}</p>
              <h3 className="mt-4 animate-rise text-4xl font-bold leading-tight [animation-delay:60ms] md:text-5xl">{a.title}</h3>
              <p className="mt-5 animate-rise text-lg leading-relaxed text-ink-foreground/70 [animation-delay:120ms]">{a.body}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {a.items.map((it, n) => (
                  <li key={it} style={{ animationDelay: `${180 + n * 60}ms` }} className="flex animate-rise items-start gap-3 rounded-2xl glass-dark p-4 text-sm font-medium">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
              <div style={{ animationDelay: `${180 + a.items.length * 60}ms` }} className="mt-9 animate-rise">
                <Button asChild variant="accent" size="xl">
                  <Link href={a.cta.href}>
                    {a.cta.label} <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
