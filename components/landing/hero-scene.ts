/**
 * Hero scene geometry, in Figma frame units (landing-page-main is 1454 × 913.256).
 * Shared by hero.tsx (layout) and hero-scroll.tsx (headline clearance).
 */
export const FRAME_W = 1454;
export const FRAME_H = 913.256;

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
