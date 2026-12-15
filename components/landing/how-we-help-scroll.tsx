"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const ActiveStep = createContext(0);

/**
 * Pinned, scroll-driven "How we help refine" card. While the user scrolls through the tall
 * track, the sticky panel stays on screen and the active step moves forward. Each step gets
 * an equal share of the pinned scroll. Every <StepFold> for the active step opens: its
 * paragraph on the left and its email in the inbox.
 *
 * Pinning only happens on `pinnable:` screens (globals.css). Elsewhere the track is no taller
 * than the panel, so this does nothing and CSS shows every step open.
 */
export function HowWeHelpScroll({
  steps,
  className = "",
  panelClassName = "",
  children,
}: {
  steps: number;
  className?: string;
  panelClassName?: string;
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    if (!track || !panel) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const t = track.getBoundingClientRect();
      const distance = t.height - panel.offsetHeight;
      if (distance <= 0) {
        // not pinned
        panel.style.removeProperty("--step-p");
        return;
      }
      const progress = Math.min(1, Math.max(0, -t.top / distance));
      const step = Math.min(steps - 1, Math.floor(progress * steps));
      // How far through the active step (0–1), for its progress line.
      panel.style.setProperty("--step-p", Math.min(1, progress * steps - step).toFixed(4));
      setActive(step);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    schedule();
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(track);
    window.addEventListener("scroll", schedule, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
    };
  }, [steps]);

  return (
    <ActiveStep value={active}>
      <div ref={trackRef} className={className}>
        <div ref={panelRef} className={panelClassName}>
          {children}
        </div>
      </div>
    </ActiveStep>
  );
}

/**
 * Content that belongs to one step. On pinnable screens it's open only while its step is
 * active, and it grows and fades in (and out). Everywhere else it stays open.
 */
export function StepFold({ step, children }: { step: number; children: ReactNode }) {
  const open = useContext(ActiveStep) === step;
  return (
    <div
      data-open={open || undefined}
      className="group grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out pinnable:grid-rows-[0fr] pinnable:data-open:grid-rows-[1fr]"
    >
      <div className="min-h-0 overflow-hidden transition-opacity duration-500 ease-out pinnable:opacity-0 pinnable:group-data-open:opacity-100">
        {children}
      </div>
    </div>
  );
}

/**
 * A step's list item. It's `group/step` with `data-open` while its step is active, so its
 * heading and marker can style themselves with `pinnable:group-data-open/step:`.
 */
export function StepItem({
  step,
  className = "",
  children,
}: {
  step: number;
  className?: string;
  children: ReactNode;
}) {
  const open = useContext(ActiveStep) === step;
  return (
    <li data-open={open || undefined} className={`group/step ${className}`}>
      {children}
    </li>
  );
}
