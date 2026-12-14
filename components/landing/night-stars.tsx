import { FRAME_H, FRAME_W } from "./hero-scene";

/**
 * Night-sky stars for the hero: tiny dots, not star shapes. They sit behind the buildings and
 * the sun (the opaque building faces hide any behind them) and fade out as the sky turns to day
 * (driven by --hero-l from <HeroScroll>).
 *
 * Positions come from a fixed seed, so the field is identical on every render. Stars thin out
 * toward the horizon, like a real sky. About a third twinkle (motion-safe only).
 */

const COUNT = 150;
const SEED = 20261214;
/** Stars are fully gone once the day sky is this far faded in (0–1). */
const FADE_OUT_BY = 0.55;

type Star = { x: number; y: number; r: number; o: number; delay?: number };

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
      delay: twinkles ? round(rand() * 6) : undefined,
    };
  });
})();

export function NightStars({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${FRAME_W} ${FRAME_H}`}
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 size-full text-mist ${className}`}
      style={{ opacity: `calc(1 - var(--hero-l, 0) / ${FADE_OUT_BY})` }}
    >
      {STARS.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="currentColor"
          // Base brightness on fill-opacity, so the twinkle can animate `opacity` on top of it
          fillOpacity={s.o}
          className={s.delay === undefined ? undefined : "motion-safe:animate-twinkle"}
          style={s.delay === undefined ? undefined : { animationDelay: `-${s.delay}s` }}
        />
      ))}
    </svg>
  );
}
