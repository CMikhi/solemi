"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { FRAME_H, SUN_END_TOP } from "./hero-scene";

/** Share of the pinned scroll spent raising the buildings. The sun's solo rise uses the rest. */
const BUILDINGS_PHASE = 0.45;
/** Minimum space between the headline and the risen sun. */
const HEADLINE_GAP = 24;

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Pinned, scroll-driven hero. While the user scrolls through the tall track, the sticky panel
 * stays on screen and this component writes the animation state as CSS custom properties:
 *
 *   --hero-a      0 → 1  buildings (and the sun with them) rise from the pre-load position
 *   --hero-b      0 → 1  the sun rises on its own, out of the gap between the buildings
 *   --hero-l      0 → 1  the sky lightens
 *   --scene-drop  px     lowers the whole scene on short, wide screens so the risen sun
 *                        stays at least HEADLINE_GAP below the headline (0 when there's
 *                        room). Set on <html>, not the panel, so anything below the hero that
 *                        lines up with the scene can follow it (see skyline.tsx).
 *
 * Children use the variables in their styles, so they can stay server components.
 * With prefers-reduced-motion the track collapses and the panel shows the final state.
 * The panel's motion-reduce classes set the variables to 1.
 */
export function HeroScroll({
  className = "",
  panelClassName = "",
  children,
}: {
  className?: string;
  panelClassName?: string;
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    if (!track || !panel) return;

    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const measure = () => {
      const frame = panel.querySelector<HTMLElement>("[data-hero-frame]");
      const headline = panel.querySelector<HTMLElement>("[data-hero-headline]");
      if (!frame || !headline) return;
      const p = panel.getBoundingClientRect();
      const h = headline.getBoundingClientRect();
      // The frame is bottom-anchored, so its undropped top is panel height − frame height.
      const frameHeight = frame.offsetHeight;
      const sunEndTop = p.height - frameHeight + frameHeight * (SUN_END_TOP / FRAME_H);
      const minTop = h.bottom - p.top + HEADLINE_GAP;
      root.style.setProperty("--scene-drop", `${Math.max(0, minTop - sunEndTop)}px`);
    };

    const update = () => {
      raf = 0;
      if (reduceMotion.matches) {
        for (const v of ["--hero-a", "--hero-b", "--hero-l"]) panel.style.removeProperty(v);
        return;
      }
      const t = track.getBoundingClientRect();
      const distance = t.height - panel.offsetHeight;
      const progress = distance > 0 ? clamp01(-t.top / distance) : 1;
      const a = smooth(clamp01(progress / BUILDINGS_PHASE));
      const b = smooth(clamp01((progress - BUILDINGS_PHASE) / (1 - BUILDINGS_PHASE)));
      panel.style.setProperty("--hero-a", a.toFixed(4));
      panel.style.setProperty("--hero-b", b.toFixed(4));
      panel.style.setProperty("--hero-l", (0.3 * a + 0.7 * b).toFixed(4));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const remeasure = () => {
      measure();
      schedule();
    };

    remeasure();
    document.fonts?.ready.then(remeasure);
    const resizeObserver = new ResizeObserver(remeasure);
    resizeObserver.observe(panel);
    window.addEventListener("scroll", schedule, { passive: true });
    reduceMotion.addEventListener("change", remeasure);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      reduceMotion.removeEventListener("change", remeasure);
      root.style.removeProperty("--scene-drop");
    };
  }, []);

  return (
    <section ref={trackRef} className={className}>
      <div ref={panelRef} className={panelClassName}>
        {children}
      </div>
    </section>
  );
}
