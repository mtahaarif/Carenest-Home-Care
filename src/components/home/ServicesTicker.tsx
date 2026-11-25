import { Marquee } from "@/components/fx/Marquee";
import { TICKER_ITEMS } from "@/content/site";

/** Full-width band under the hero: an endless, slow ticker of the care we provide. Pauses on hover. */
export function ServicesTicker() {
  return (
    <section aria-label="Services we offer" className="border-y border-primary/20 bg-ticker py-4">
      <Marquee duration={60} fade={false} trackClassName="gap-8 pr-8">
        {TICKER_ITEMS.map((item) => (
          <span key={item} className="flex items-center gap-8 whitespace-nowrap text-2xl font-semibold text-ink sm:text-3xl">
            {item}
            <span aria-hidden className="size-2 rounded-full bg-primary" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
