"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

const Steps = createContext<{ active: number; select: (step: number) => void }>({
  active: 0,
  select: () => {},
});

/**
 * Pinned, scroll-driven "How we help refine" inbox. While the user scrolls through the tall
 * track, the sticky panel stays on screen and the active step moves forward, one email per
 * step, each with an equal share of the pinned scroll. Its <InboxRow> is marked and its
 * <StepPanel> shows in the reading pane.
 *
 * The rows are buttons too. Pinned, clicking one scrolls to where its step starts, so the scroll
 * position and the open email never disagree. Without pinning (`pinnable:` in globals.css:
 * phones, short screens, reduced motion) the track is no taller than the panel and a click
 * opens the email directly.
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
        // Not pinned: the rows' clicks pick the step.
        panel.style.removeProperty("--step-p");
        return;
      }
      const progress = Math.min(1, Math.max(0, -t.top / distance));
      const step = Math.min(steps - 1, Math.floor(progress * steps));
      // How far through the active step (0–1), for its row's progress line.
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

  const select = useCallback(
    (step: number) => {
      const track = trackRef.current;
      const panel = panelRef.current;
      if (!track || !panel) return;
      const t = track.getBoundingClientRect();
      const distance = t.height - panel.offsetHeight;
      if (distance <= 0) {
        setActive(step);
        return;
      }
      // Pinned: scroll to just inside the start of the step. The scroll handler then opens it.
      window.scrollTo({
        top: window.scrollY + t.top + (step / steps) * distance + 2,
        behavior: "smooth",
      });
    },
    [steps],
  );

  const value = useMemo(() => ({ active, select }), [active, select]);

  return (
    <Steps value={value}>
      <div ref={trackRef} className={className}>
        <div ref={panelRef} className={panelClassName}>
          {children}
        </div>
      </div>
    </Steps>
  );
}

/**
 * A step's row in the inbox list: a button that opens its email. The open row is tinted and,
 * while pinned, a line along its top edge fills as the user scrolls through the step
 * (`--step-p`, set by <HowWeHelpScroll>). Style the open state with `data-open:` (the button)
 * or `group-data-open/row:` (its contents).
 */
export function InboxRow({
  step,
  controls,
  children,
}: {
  step: number;
  /** id of the reading pane the row opens its email in */
  controls: string;
  children: ReactNode;
}) {
  const { active, select } = useContext(Steps);
  const open = active === step;
  return (
    <li className="border-t border-midnight/28">
      <button
        type="button"
        data-open={open || undefined}
        aria-current={open ? "step" : undefined}
        aria-controls={controls}
        onClick={() => select(step)}
        className="group/row relative flex w-full items-center gap-4.5 py-4.5 pl-9.5 pr-6 text-left transition-colors duration-300 hover:not-data-open:bg-sky/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-midnight data-open:bg-sky/20"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -top-px hidden h-0.5 origin-left scale-x-[var(--step-p,0)] bg-midnight opacity-0 transition-opacity duration-500 pinnable:block pinnable:group-data-open/row:opacity-100"
        />
        {children}
      </button>
    </li>
  );
}

/**
 * A step's content in the reading pane. Only the open step's panel shows, fading in.
 *
 * Stack them in one grid cell (`[grid-area:1/1]`). Pinned, every panel keeps its place there and
 * they cross-fade, so the pane keeps the height of the longest email and the window never
 * re-centers between steps. Elsewhere only the open panel takes space, so a short email
 * doesn't leave a gap under it.
 */
export function StepPanel({
  step,
  className = "",
  children,
}: {
  step: number;
  className?: string;
  children: ReactNode;
}) {
  const open = useContext(Steps).active === step;
  return (
    <div
      data-open={open || undefined}
      className={`hidden transition-opacity duration-300 data-open:block starting:opacity-0 motion-reduce:transition-none pinnable:invisible pinnable:block pinnable:opacity-0 pinnable:transition-[opacity,visibility] pinnable:data-open:visible pinnable:data-open:opacity-100 ${className}`}
    >
      {children}
    </div>
  );
}
