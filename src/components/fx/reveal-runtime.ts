/**
 * Scroll-reveal runtime, inlined in <head> by the root layout (see <Reveal>).
 *
 * It runs before the page is parsed, so it neither waits for nor depends on React: it flags <html>
 * with `data-reveal-js` (which arms the hidden state in globals.css) and, once the DOM is ready,
 * marks `[data-reveal]` elements, `[data-reveal-group]` children and every top-level `<section>` of
 * `<main>` (flagged `data-reveal-section`) as `data-revealed` when they
 * scroll into view (8% visible), which plays a CSS fade. When an element leaves the viewport entirely
 * the flag is removed again, so it fades back in every time it re-enters, scrolling down or back up.
 * Sections are only flagged once React has hydrated (`<Providers>` calls `window.__revealSections`),
 * so the server HTML still matches; sections already on screen at that point, or when a new page
 * mounts, are shown at once, so the hero is never hidden. A MutationObserver picks up elements added later by client-side
 * navigation or interactive sections.
 *
 * Without JavaScript, with reduced motion, or without IntersectionObserver nothing is hidden, and
 * if setting up fails the flag is removed so content can never stay invisible.
 *
 * Keep it plain ES5 with no `//` comments: it is collapsed onto one line.
 */
const runtime = `(function () {
  var d = document, root = d.documentElement;
  if (!("IntersectionObserver" in window) || !("WeakSet" in window) || !window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.setAttribute("data-reveal-js", "");

  var seen = new WeakSet(), sectionsOn = false;
  var SELECTOR = "[data-reveal],[data-reveal-group]";

  function mark(el, delay) {
    el.style.animationDelay = delay > 0 ? delay + "s" : "";
    var duration = el.getAttribute("data-reveal-duration");
    if (duration) el.style.animationDuration = duration + "s";
    el.setAttribute("data-revealed", "");
  }

  function items(group) {
    var all = group.querySelectorAll("[data-reveal-item]"), own = [];
    for (var i = 0; i < all.length; i++) if (all[i].closest("[data-reveal-group]") === group) own.push(all[i]);
    return own;
  }

  function show(el) {
    var delay = parseFloat(el.getAttribute("data-reveal-delay") || "0");
    if (!el.hasAttribute("data-reveal-group")) return mark(el, delay);
    var stagger = parseFloat(el.getAttribute("data-reveal-stagger") || "0.08");
    var own = items(el);
    for (var i = 0; i < own.length; i++) mark(own[i], delay + stagger * i);
    el.setAttribute("data-revealed", "");
  }

  function hide(el) {
    el.removeAttribute("data-revealed");
    el.removeAttribute("data-reveal-instant");
    if (!el.hasAttribute("data-reveal-group")) return;
    var own = items(el);
    for (var i = 0; i < own.length; i++) own[i].removeAttribute("data-revealed");
  }

  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i], el = e.target;
      if (!e.isIntersecting) {
        if (el.hasAttribute("data-revealed")) hide(el);
      } else if (!el.hasAttribute("data-revealed") && (e.intersectionRatio >= 0.08 || e.boundingClientRect.height * 0.08 > innerHeight)) {
        show(el);
      }
    }
  }, { threshold: [0, 0.08] });

  function inView(el) {
    var r = el.getBoundingClientRect();
    return r.top < innerHeight && r.bottom > 0;
  }

  function scan() {
    var i, el, els = d.querySelectorAll(SELECTOR);
    for (i = 0; i < els.length; i++) {
      if (!seen.has(els[i])) {
        seen.add(els[i]);
        io.observe(els[i]);
      }
    }
    if (!sectionsOn) return;
    els = d.querySelectorAll("main section");
    for (i = 0; i < els.length; i++) {
      el = els[i];
      if (seen.has(el) || (el.parentElement && el.parentElement.closest("section,[data-reveal]")) || el.hasAttribute("data-reveal")) continue;
      seen.add(el);
      el.setAttribute("data-reveal-section", "");
      if (inView(el)) {
        el.setAttribute("data-reveal-instant", "");
        el.setAttribute("data-revealed", "");
      }
      io.observe(el);
    }
  }

  var queued = false;
  function queueScan() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      scan();
    });
  }

  window.__revealSections = function () {
    sectionsOn = true;
    queueScan();
  };

  function start() {
    try {
      scan();
      new MutationObserver(queueScan).observe(d.body, { childList: true, subtree: true });
    } catch (err) {
      root.removeAttribute("data-reveal-js");
    }
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", start);
  else start();
})();`;

/** Collapsed onto one line: the script ships inline in every page. */
export const REVEAL_SCRIPT = runtime.replace(/\n\s*/g, " ");
