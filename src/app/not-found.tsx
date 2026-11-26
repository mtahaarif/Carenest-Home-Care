"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Phone } from "@/components/icons";
import { Aurora } from "@/components/fx/Aurora";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

export default function NotFound() {
  const pathname = usePathname();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", pathname);
  }, [pathname]);

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-background px-5">
      <Aurora />
      <div className="relative text-center">
        <p className="animate-rise text-[9rem] font-extrabold leading-none tracking-tighter text-gradient sm:text-[14rem]">404</p>
        <div className="animate-rise [animation-delay:300ms]">
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            Oops! Page <span className="accent-word text-primary">not found</span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">The page you&apos;re looking for has moved or no longer exists. Let&apos;s get you back home.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild variant="hero" size="lg">
              <Link href="/">
                <ArrowLeft /> Return to Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={SITE.phoneHref}>
                <Phone /> {SITE.phone}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
