import type { CSSProperties } from "react";
import { FRAME_H, FRAME_W } from "./hero-scene";

/**
 * Night-sky stars for the hero: tiny dots, not star shapes. They sit behind the buildings and
 * the sun (the opaque building faces hide any behind them) and fade out as the sky turns to day
 * (driven by --hero-l from <HeroScroll>).
 *
 * Positions come from a fixed seed, so the field is identical on every render. Stars thin out
 * toward the horizon, like a real sky. About a third twinkle (motion-safe only).
 *
 * The twinkling stars are split across a few layers, and each layer blinks as a whole. Animating
 * the opacity of whole layers runs on the GPU. Animating ~50 individual circles would repaint the
 * sky every frame, forever, at every zoom level. Each layer has its own period, so the layers
 * drift in and out of step and never visibly pulse together.
 */

const COUNT = 150;
const SEED = 20261214;
/** Stars are fully gone once the day sky is this far faded in (0–1). */
const FADE_OUT_BY = 0.55;
/** Twinkle layers: period and starting offset, in seconds. */
const TWINKLE = [
  { period: 4.3, offset: 0 },
  { period: 5.1, offset: 1.9 },
  { period: 6.2, offset: 3.7 },
];

type Star = { x: number; y: number; r: number; o: number; layer?: number };

// Small deterministic PRNG (mulberry32)
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (n: number) => Math.round(n * 10) / 10;

const STARS: Star[] = (() => {
  const rand = random(SEED);
  return Array.from({ length: COUNT }, () => {
    const bright = rand() < 0.12;
    const twinkles = rand() < 0.35;
    return {
      x: round(rand() * FRAME_W),
      // Skewed toward the top. Nothing below 80% of the sky, which buildings cover anyway.
      y: round(Math.pow(rand(), 1.5) * FRAME_H * 0.8),
      r: round(bright ? 1.1 + rand() * 0.5 : 0.5 + rand() * 0.45),
      o: round(bright ? 0.85 + rand() * 0.15 : 0.35 + rand() * 0.4),
      layer: twinkles ? Math.floor(rand() * TWINKLE.length) : undefined,
    };
  });
})();

const STEADY = STARS.filter((s) => s.layer === undefined);
const TWINKLING = TWINKLE.map((_, i) => STARS.filter((s) => s.layer === i));

function StarLayer({
  stars,
  className = "",
  style,
}: {
  stars: Star[];
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox={`0 0 ${FRAME_W} ${FRAME_H}`}
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 size-full ${className}`}
      style={style}
    >
      {stars.map((s, i) => (
        // Brightness is fill-opacity, so the layer's twinkle can animate `opacity` on top of it
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="currentColor" fillOpacity={s.o} />
      ))}
    </svg>
  );
}

export function NightStars({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 text-mist will-change-[opacity] ${className}`}
      style={{ opacity: `calc(1 - var(--hero-l, 0) / ${FADE_OUT_BY})` }}
    >
      <StarLayer stars={STEADY} />
      {TWINKLE.map((t, i) => (
        <StarLayer
          key={i}
          stars={TWINKLING[i]}
          className="motion-safe:animate-twinkle"
          style={{ animationDuration: `${t.period}s`, animationDelay: `-${t.offset}s` }}
        />
      ))}
    </div>
  );
}
