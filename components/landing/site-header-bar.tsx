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
 * The fixed site header's <header> element. Its spacing never changes (content 31px from the
 * top, as in Figma, with 31px of room under it: 87px with the bottom line).
 *
 * Two states:
 *  - **Open** (the hero, and "How we help refine" until its card has gone by): no background,
 *    and it lets clicks through except on its links. Each part marked `data-tone-probe` (logo,
 *    nav links, "Contact Us") picks its own text color from what's directly under its center:
 *    the closest `data-header-tone` on that element. "light" gets `midnight` text. Anything else
 *    (the hero, dark sections, unmarked art) gets `mist`.
 *  - **Bar** (`data-outlined`), once the element marked `data-header-outline-after` (the "How we
 *    help refine" card) has scrolled up past the header's bottom edge, i.e. from that section's
 *    final light blue on: a solid `haze` background (the color the section ends on) with a 1px
 *    `mist/40` bottom line, `mist` text everywhere, and it takes clicks. Scrolling back up past
 *    that point returns to open.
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
      const after = document.querySelector("[data-header-outline-after]");
      const bar = !!after && after.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom;
      header.toggleAttribute("data-outlined", bar);

      for (const probe of header.querySelectorAll<HTMLElement>("[data-tone-probe]")) {
        const r = probe.getBoundingClientRect();
        if (!r.width) continue; // hidden (e.g. the nav below lg)
        // On the bar, text sits on haze, so it's always the light (mist) text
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
      className="pointer-events-none fixed inset-x-0 top-0 z-50 border-b border-transparent pb-[31px] pt-[31px] transition-colors duration-300 data-outlined:pointer-events-auto data-outlined:border-mist/40 data-outlined:bg-haze"
    >
      {children}
    </header>
  );
}
