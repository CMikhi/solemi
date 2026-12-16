/**
 * Hero scene geometry, in Figma frame units (landing-page-main is 1454 × 913.256).
 * Shared by hero.tsx (layout), hero-scroll.tsx (headline clearance) and skyline.tsx.
 */
export const FRAME_W = 1454;
export const FRAME_H = 913.256;

/**
 * The buildings (public/landing/skyline.svg, from scripts/generate-skyline.py), in frame units.
 * Drawn 80 past each side of the frame, so the hero's sideways slide never shows an edge, and on
 * below the frame's bottom (y 913) down to y 1233, fading into the band under the hero. The hero
 * shows the top, the band the rest (see skyline.tsx).
 */
export const SKYLINE = { x: -80, w: 1620, h: 1233 };

/** Pre-load offset of the buildings + sun (Figma landing-page-pre-load, node 104:35). */
export const START_DX = -28;
export const START_DY = 368;

/**
 * Cloud layers (scripts/generate-clouds.py): solid `mist` banks with ragged edges, drawn in
 * pre-load frame coordinates inside viewBox CLOUDS_VB. As the buildings rise, each layer rises by `parallax` × the buildings'
 * travel, which makes the clouds read as farther away. Opacity goes from `night` to `day` as
 * the sky lightens.
 *
 * The images are baked from filter-heavy SVGs (scripts/bake-clouds.mjs). Never point these at
 * the SVGs: browsers re-run the filters on every zoom step, which froze the page.
 */
export const CLOUDS_VB = { x: -300, y: 100, w: 2060, h: 1200 };
export const CLOUD_LAYERS = [
  { src: "/landing/clouds-back.webp", parallax: 0.3, night: 0.06, day: 0.3 },
  { src: "/landing/clouds-front.webp", parallax: 0.55, night: 0.09, day: 0.42 },
] as const;

/**
 * Largest sun that fits fully in the gap between the left building's side edge and the right
 * building's left edge (x 896) at the end of the animation, with a 6-unit margin, and where
 * it's centered.
 */
const SUN_FIT_D = 188.95;
const SUN_CENTER_X = 795.53;
const SUN_END_CENTER_Y = 584.47;

/** Sun size as a share of the largest fit. Below 1 just adds room on both sides. */
export const SUN_SCALE = 0.85;

export const SUN_D = SUN_FIT_D * SUN_SCALE;
export const SUN_LEFT = SUN_CENTER_X - SUN_D / 2;
/** Where the sun's top sits when the buildings come to rest: the original Figma sun's top. */
export const SUN_REST_TOP = 737;
/**
 * Extra rise past the fitted center, in frame units (≈ px at 1454 wide). Rising higher only adds
 * room from the buildings. The limit is the headline: keep the sun's top
 * below it on a 1454 × 913 screen, where the headline ends around 373.
 */
export const SUN_EXTRA_RISE = 100;
/** Where the sun's top ends up after rising. */
export const SUN_END_TOP = SUN_END_CENTER_Y - SUN_D / 2 - SUN_EXTRA_RISE;
