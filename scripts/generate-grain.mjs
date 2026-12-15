/**
 * Generate the film-grain texture: public/textures/grain.png
 *
 * Usage: node scripts/generate-grain.mjs
 *
 * A small tile of gray noise centered on 50% gray. Laid over a surface with `mix-blend-overlay`,
 * 50% gray changes nothing, so it only adds speckle and never shifts the surface's color. The
 * outcome cards use it on their backdrops and glass. Seeded, so every run writes the same file.
 *
 * Needs sharp (installed with Next.js).
 */
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
/** Tile size in pixels. Shown at the same size in CSS px (`bg-size-[128px]`). */
const SIZE = 128;
/** How far the noise strays from 50% gray (0–127). The CSS opacity sets the final strength. */
const SPREAD = 90;

/** mulberry32: small seeded PRNG */
function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const next = random(20261215);
const pixels = Buffer.alloc(SIZE * SIZE);
for (let i = 0; i < pixels.length; i++) {
  // Sum of two uniforms: a soft bell curve, so most specks are faint
  const n = next() + next() - 1; // -1…1
  pixels[i] = Math.round(128 + n * SPREAD);
}

const out = join(ROOT, "public/textures/grain.png");
const info = await sharp(pixels, { raw: { width: SIZE, height: SIZE, channels: 1 } })
  .png({ compressionLevel: 9 })
  .toFile(out);
console.log(`wrote ${relative(ROOT, out)} (${SIZE}×${SIZE}, ${Math.round(info.size / 1024)} KB)`);
