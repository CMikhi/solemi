/**
 * Bake the "What our clients see" card backdrops into images:
 * scripts/assets/outcome-{costs,routing,week}.svg → public/landing/outcome-{costs,routing,week}.webp
 *
 * Usage: node scripts/bake-outcome-backdrops.mjs
 *
 * The SVGs are Figma's exports of each card's "Gradient backdrop" (node 104:776), unchanged:
 * a gradient plus three heavily blurred color blooms. Like the hero clouds (see bake-clouds.mjs),
 * they must not be served as SVG, because browsers re-run the blur filters on every zoom step.
 *
 * Figma draws them in blue, purple and green. The site uses the brand palette, so each card gets
 * one brand color over the brand's darks (`CARDS`): Figma's shapes and blurs, our colors.
 *
 * How: swap the colors, then render each SVG in headless Chrome at 2× and save it as a
 * high-quality WebP. That's the master next/image converts from. Figma rounds the corners
 * (rx="22"); this renders them square instead, so the card can round them in CSS (and stretch the
 * image without bending the corners).
 *
 * Needs Google Chrome (set CHROME to its binary if it isn't at the default macOS path) and sharp
 * (installed with Next.js).
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHROME =
  process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SCALE = 2;

/** Brand colors, as in app/globals.css */
const MIDNIGHT = "#111735";
const TWILIGHT = "#3c345b";
const HAZE = "#547195";
const SKY = "#83b0d9";
const DUSK = "#785c8d";
const SUNSET = "#fe8309";
const SUN = "#f9c74a";
const MIST = "#e8ecff";

/**
 * Each card's color swaps: Figma's color → the brand color that replaces it. Every Figma color
 * must be found, so a changed export fails loudly instead of keeping a stray color.
 */
const CARDS = {
  // "Lower expenses": sky
  costs: {
    "#142A53": MIDNIGHT, // gradient, top left → bottom right
    "#34658B": HAZE,
    "#5877A3": HAZE,
    "#83D9DC": SKY, // bloom, top left
    "#13284B": MIDNIGHT, // shade, middle
    "#B3D4E9": MIST, // light at the right edge
  },
  // "Growing your team": dusk
  routing: {
    "#231A4C": MIDNIGHT,
    "#554796": TWILIGHT,
    "#776AA9": DUSK,
    "#B698F4": DUSK, // bloom, top middle
    "#A6C5F6": MIST, // light at the left edge
    "#282052": MIDNIGHT, // shade, right
  },
  // "Save your team time": the logo's sun, sunset orange → sun yellow
  week: {
    "#102F3C": MIDNIGHT,
    "#296B6A": TWILIGHT,
    "#4A9386": TWILIGHT,
    "#ABDB9E": SUN, // bloom, top right
    "#68D6CD": SUNSET, // at the left edge
    "#123642": MIDNIGHT, // shade, middle
  },
};

const tmp = mkdtempSync(join(tmpdir(), "solemi-outcomes-"));
try {
  for (const [card, swaps] of Object.entries(CARDS)) {
    const source = join(ROOT, "scripts/assets", `outcome-${card}.svg`);
    let markup = readFileSync(source, "utf8");
    const size = markup.match(/<svg[^>]*\swidth="(\d+)"\s+height="(\d+)"/);
    if (!size) throw new Error(`${source}: no width/height on the root <svg>`);
    for (const [from, to] of Object.entries(swaps)) {
      const pattern = new RegExp(`"${from}"`, "gi");
      if (!pattern.test(markup)) throw new Error(`${source}: color ${from} not found`);
      markup = markup.replaceAll(pattern, `"${to}"`);
    }
    // Square corners: drop the rounding from the <rect>s (the fill and the clip path), not from
    // the blurred <ellipse>s, whose rx is their size
    const svg = join(tmp, `${card}.svg`);
    writeFileSync(svg, markup.replaceAll(/(<rect\b[^>]*?)\srx="[\d.]+"/g, "$1"));
    const width = Number(size[1]);
    const height = Number(size[2]);

    const png = join(tmp, `${card}.png`);
    execFileSync(
      CHROME,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--default-background-color=00000000",
        `--force-device-scale-factor=${SCALE}`,
        `--window-size=${width},${height}`,
        `--screenshot=${png}`,
        pathToFileURL(svg).href,
      ],
      { stdio: "ignore" },
    );

    const out = join(ROOT, "public/landing", `outcome-${card}.webp`);
    const info = await sharp(png)
      .resize(width * SCALE, height * SCALE, { fit: "fill" })
      .webp({ quality: 92, alphaQuality: 100, effort: 6 })
      .toFile(out);
    console.log(
      `wrote ${relative(ROOT, out)} (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB)`,
    );
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
