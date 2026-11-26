import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "@/components/icons";
import { SERVICES, TRADITIONAL_CARE, serviceHref } from "@/content/site";
import { SITE } from "@/lib/site";
import { Logo } from "./Logo";

const COMPANY_LINKS = [
  { label: "About us", href: "/about" },
  { label: "All services", href: "/services" },
  { label: "Areas we serve", href: "/area-of-service" },
  { label: "Careers", href: "/careers" },
  { label: "Caregiver job opening", href: "/careers/caregiver" },
  { label: "Contact us", href: "/contact" },
];

const MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`;

const headingClass = "font-display text-base font-bold tracking-normal text-primary";
const listClass = "mt-3.5 space-y-2 text-[0.9rem] sm:mt-4 sm:space-y-2.5 sm:text-[0.95rem]";
const linkClass = "transition-colors hover:text-primary";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-primary/15 bg-footer text-[0.95rem] text-foreground/70">
      <div className="container grid grid-cols-2 gap-x-6 gap-y-9 pb-10 pt-12 sm:gap-x-10 sm:pb-12 sm:pt-16 lg:grid-cols-[1.35fr_1fr_1fr_1.25fr] lg:gap-12">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-4 lg:block">
            <div className="inline-flex shrink-0 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-primary/10 lg:p-2.5">
              <Logo alt="Back to the Carenest Home Care homepage" sizes="100px" imgClassName="h-14 lg:h-20" />
            </div>
            <p className="font-display text-lg font-bold leading-tight text-primary lg:mt-5">Carenest Home Care</p>
          </div>
          <p className="mt-3 max-w-md leading-relaxed lg:mt-2 lg:max-w-xs">
            Personalized in-home care tailored to your family&apos;s needs across Cook, Lake, and DuPage counties.
          </p>
          <p className="mt-4 font-display text-[0.95rem] font-bold text-[hsl(36_70%_36%)]">Home care, your way.</p>
        </div>

        <div>
          <h2 className={headingClass}>Care services</h2>
          <ul className={listClass}>
            {[...SERVICES, TRADITIONAL_CARE].map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s.slug)} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={headingClass}>Company</h2>
          <ul className={listClass}>
            {COMPANY_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h2 className={headingClass}>Contact</h2>
          <address className="not-italic">
            <ul className="mt-4 space-y-3">
              <li>
                <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer" className={`flex gap-3 ${linkClass}`}>
                  <MapPin aria-hidden className="mt-0.5 size-[1.1rem] shrink-0 text-primary" />
                  {SITE.address}
                </a>
              </li>
              <li>
                <a href={SITE.phoneHref} className={`flex gap-3 ${linkClass}`}>
                  <Phone aria-hidden className="mt-0.5 size-[1.1rem] shrink-0 text-primary" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={SITE.emailHref} className={`flex gap-3 ${linkClass}`}>
                  <Mail aria-hidden className="mt-0.5 size-[1.1rem] shrink-0 text-primary" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={`flex gap-3 ${linkClass}`}>
                  <Instagram aria-hidden className="mt-0.5 size-[1.1rem] shrink-0 text-primary" />
                  Instagram
                </a>
              </li>
            </ul>
          </address>
        </div>
      </div>

      <div className="container">
        <div className="flex flex-col gap-2 border-t border-primary/15 py-6 text-[0.85rem] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-foreground">Serving Cook, Lake &amp; DuPage counties, Illinois</p>
          <p>© {new Date().getFullYear()} Carenest Homecare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
