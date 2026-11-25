"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, ChevronDown, Phone } from "@/components/icons";
import { SERVICES, TRADITIONAL_CARE, serviceHref } from "@/content/site";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const NAV = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Our services", href: "/services", dropdown: true },
  { label: "Areas we serve", href: "/area-of-service" },
  { label: "Caregiver jobs", href: "/careers" },
  { label: "Contact us", href: "/contact" },
];

const DROPDOWN_SERVICES = [...SERVICES, TRADITIONAL_CARE];

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

const navLinkClass = (active: boolean) =>
  cn(
    "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[0.875rem] font-semibold transition-colors xl:px-3.5",
    active ? "bg-primary/[0.07] text-primary" : "text-foreground/80 hover:bg-primary/5 hover:text-primary",
  );

const EASE = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Passive listener; React skips the re-render unless the boolean flips.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset UI state when the route changes
    setMobileOpen(false);
  }, [pathname]);

  // Lock scrolling behind the mobile menu; Escape closes it.
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-border/70 bg-white/75 backdrop-blur-lg transition-all duration-300">
        <div className={cn("mx-auto flex max-w-[1320px] items-center gap-4 px-4 transition-[height] duration-300 sm:px-6 lg:px-8", scrolled ? "h-16" : "h-[76px]")}>
          <Logo preload imgClassName={cn("transition-[height] duration-300", scrolled ? "h-12" : "h-[60px]")} />

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-0.5 lg:flex">
            {NAV.map((item) =>
              item.dropdown ? (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-haspopup="true"
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(navLinkClass(isActive(pathname, item.href)), "group-focus-within:bg-primary/[0.07] group-hover:bg-primary/[0.07]")}
                  >
                    {item.label}
                    <ChevronDown aria-hidden className="size-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full w-[20rem] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="rounded-2xl border border-primary/10 bg-white p-2 shadow-[0_24px_60px_-20px_hsl(175_55%_25%/0.35)]">
                      {DROPDOWN_SERVICES.map((s) => {
                        const href = serviceHref(s.slug);
                        const active = pathname === href;
                        return (
                          <li key={s.slug}>
                            <Link
                              href={href}
                              // Drop focus so `focus-within` doesn't hold the menu open after navigating.
                              onClick={(e) => e.currentTarget.blur()}
                              aria-current={active ? "page" : undefined}
                              className={cn(
                                "flex items-center gap-3 rounded-xl px-2.5 py-2 text-[0.9rem] font-semibold transition-colors",
                                active ? "bg-primary/[0.07] text-primary" : "text-foreground/80 hover:bg-primary/5 hover:text-primary",
                              )}
                            >
                              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/[0.07] text-primary ring-1 ring-primary/15">
                                <s.icon aria-hidden className="size-[1.05rem]" />
                              </span>
                              {s.title}
                            </Link>
                          </li>
                        );
                      })}
                      <li className="mt-1 border-t border-border/70 pt-1">
                        <Link
                          href="/services"
                          onClick={(e) => e.currentTarget.blur()}
                          className="flex items-center justify-between rounded-xl px-2.5 py-2 text-[0.85rem] font-bold text-primary transition-colors hover:bg-primary/5"
                        >
                          View all services
                          <ArrowRight aria-hidden className="size-4" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={navLinkClass(isActive(pathname, item.href))}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
            <a href={SITE.phoneHref} className="grid size-10 place-items-center rounded-full bg-primary/[0.07] text-primary transition-colors hover:bg-primary/15">
              <Phone aria-hidden className="size-[1.05rem]" />
              <span className="sr-only">Call {SITE.phone}</span>
            </a>
            <Link href="/contact" className="btn-primary hidden py-2.5 pl-2.5 pr-5 text-[0.9rem] sm:inline-flex">
              <span className="grid size-7 place-items-center rounded-full bg-white/20">
                <ArrowRight aria-hidden className="size-3.5" />
              </span>
              Get Started
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="rounded-full border border-border bg-white/50 p-2.5 text-foreground shadow-sm backdrop-blur-md transition hover:bg-white/80 lg:hidden"
            >
              <svg aria-hidden width={20} height={20} className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu: a frosted drawer from the right */}
      <AnimatePresence>
        {mobileOpen && (
          <div key="mobile-menu" className="fixed inset-0 z-[60] lg:hidden" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
            <m.div
              className="fixed inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={closeMobile}
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <m.div
              className="fixed inset-y-0 right-0 w-full max-w-sm overflow-y-auto overscroll-contain border-l border-white/40 bg-white/80 px-6 py-6 shadow-2xl backdrop-blur-2xl sm:max-w-md"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <div className="flex items-center justify-between border-b border-foreground/10 pb-6">
                <span className="text-lg font-black uppercase tracking-widest text-primary">Menu</span>
                <button
                  type="button"
                  onClick={closeMobile}
                  className="rounded-full border border-border bg-white/50 p-2 text-foreground backdrop-blur-md transition hover:border-primary hover:bg-primary hover:text-white"
                >
                  <span className="sr-only">Close menu</span>
                  <svg aria-hidden width={20} height={20} className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mt-6 flow-root">
                <div className="space-y-1 py-2">
                  {NAV.map((item) => {
                    const active = isActive(pathname, item.href);
                    const linkClass = cn(
                      "rounded-xl px-4 py-3.5 text-lg font-bold transition hover:bg-white/60",
                      active ? "bg-white/60 text-primary" : "text-foreground",
                    );
                    if (!item.dropdown) {
                      return (
                        <Link key={item.href} href={item.href} onClick={closeMobile} className={cn("block", linkClass)}>
                          {item.label}
                        </Link>
                      );
                    }
                    return (
                      <div key={item.href} className="flex flex-col">
                        <div className="flex items-center justify-between">
                          <Link href={item.href} onClick={closeMobile} className={cn("flex-grow", linkClass)}>
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setServicesOpen((o) => !o)}
                            aria-expanded={servicesOpen}
                            aria-controls="mobile-services"
                            aria-label="Toggle services list"
                            className="p-4 text-foreground transition hover:text-primary"
                          >
                            <ChevronDown aria-hidden className={cn("h-5 w-5 transition-transform duration-300", servicesOpen && "rotate-180")} />
                          </button>
                        </div>
                        <div
                          id="mobile-services"
                          className={cn("overflow-hidden transition-all duration-300", servicesOpen ? "mb-4 mt-2 max-h-[500px] opacity-100" : "invisible max-h-0 opacity-0")}
                        >
                          <div className="ml-6 space-y-1.5 border-l-2 border-primary/20 pl-6">
                            {DROPDOWN_SERVICES.map((s) => (
                              <Link
                                key={s.slug}
                                href={serviceHref(s.slug)}
                                onClick={closeMobile}
                                className={cn(
                                  "block rounded-xl px-4 py-2.5 text-base font-semibold transition-colors hover:bg-white/60 hover:text-primary",
                                  pathname === serviceHref(s.slug) ? "text-primary" : "text-foreground/80",
                                )}
                              >
                                {s.title}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 border-t border-foreground/10 pt-8">
                  <a
                    href={SITE.phoneHref}
                    className="flex w-full items-center justify-center rounded-2xl border border-primary/30 bg-primary/90 px-4 py-4 text-lg font-black tracking-wide text-white shadow-lg backdrop-blur-md transition hover:-translate-y-1 hover:bg-primary"
                  >
                    Call: {SITE.phone}
                  </a>
                </div>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
