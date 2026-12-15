"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The closest `data-header-tone` under a point, ignoring the header itself. Unmarked = dark. */
function toneAt(header: HTMLElement, x: number, y: number) {
  const below = document.elementsFromPoint(x, y).find((el) => !header.contains(el));
  return below?.closest<HTMLElement>("[data-header-tone]")?.dataset.headerTone === "light"
    ? "light"
    : "dark";
}

/**
 * The fixed site header's <header> element. Its spacing never changes: 24px above and below
 * its 24px content row, 72px in all (Figma has 31px above; trimmed so the bar is slimmer).
 *
 * Two states:
 *  - **Open** (the very top of the page): no background, and it lets clicks through except on
 *    its links. Each part marked `data-tone-probe` (logo, nav links, "Contact Us") picks its own
 *    text color from what's directly under its center: the closest `data-header-tone` on that
 *    element. "light" gets `midnight` text. Anything else (the hero, dark sections, unmarked art)
 *    gets `mist`.
 *  - **Bar** (`data-scrolled`, as soon as the page is scrolled at all): a solid `night` bar that
 *    fades in, `mist` text everywhere, and it takes clicks.
 *
 * Probes get `data-tone`, and style themselves with `data-[tone=light]:`.
 */
export function SiteHeaderBar({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const bar = window.scrollY > 0;
      header.toggleAttribute("data-scrolled", bar);

      for (const probe of header.querySelectorAll<HTMLElement>("[data-tone-probe]")) {
        const r = probe.getBoundingClientRect();
        if (!r.width) continue; // hidden (e.g. the nav below lg)
        // On the bar, text sits on dark navy, so it's always the light (mist) text
        const tone = bar ? "dark" : toneAt(header, r.left + r.width / 2, r.top + r.height / 2);
        if (probe.dataset.tone !== tone) probe.dataset.tone = tone;
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <header
      ref={ref}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 py-6 transition-colors duration-300 data-scrolled:pointer-events-auto data-scrolled:bg-night"
    >
      {children}
    </header>
  );
}
