/**
 * Page scroll progress bar, driven entirely by a CSS scroll timeline (`scroll-progress` in
 * globals.css): no JavaScript, runs off the main thread. Hidden where scroll timelines are unsupported.
 */
export function ScrollProgress() {
  return <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary via-primary-light to-accent" />;
}
