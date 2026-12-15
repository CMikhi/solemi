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
 *  - **Open** (the very top of the page, no menu open): no background, and it lets clicks
 *    through except on its links. Each part marked `data-tone-probe` (logo, nav links, "Contact
 *    Us") picks its own text color from what's directly under its center: the closest
 *    `data-header-tone` on that element. "light" gets `midnight` text. Anything else (the hero,
 *    dark sections, unmarked art) gets `mist`.
 *  - **Bar** (as soon as the page is scrolled at all, `data-scrolled`, or while a nav menu is
 *    open, straight from CSS `:has(:popover-open)`): a solid `night` bar, the same color as the
 *    menu, that fades in, `mist` text everywhere, and it takes clicks.
 *
 * Probes get `data-tone`, and style themselves with `data-[tone=light]:`.
 *
 * Nav menus are native popovers (<ServicesMenu>). This closes one when one of its links is
 * followed, and when the screen gets too narrow for the nav (below lg).
 */
export function SiteHeaderBar({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const scrolled = window.scrollY > 0;
      header.toggleAttribute("data-scrolled", scrolled);
      const bar = scrolled || header.querySelector(":popover-open") !== null;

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

    const onClick = (event: MouseEvent) => {
      const menu = (event.target as Element).closest("a")?.closest<HTMLElement>("[popover]");
      if (menu?.matches(":popover-open")) menu.hidePopover();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWidth = () => {
      if (wide.matches) return;
      for (const menu of header.querySelectorAll<HTMLElement>(":popover-open")) menu.hidePopover();
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // A menu opening or closing changes the bar. `toggle` doesn't bubble: listen while capturing.
    header.addEventListener("toggle", schedule, true);
    header.addEventListener("click", onClick);
    wide.addEventListener("change", onWidth);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      header.removeEventListener("toggle", schedule, true);
      header.removeEventListener("click", onClick);
      wide.removeEventListener("change", onWidth);
    };
  }, []);

  return (
    <header
      ref={ref}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 py-6 transition-colors duration-300 data-scrolled:pointer-events-auto data-scrolled:bg-night has-[:popover-open]:pointer-events-auto has-[:popover-open]:bg-night"
    >
      {children}
    </header>
  );
}
