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
 * How: render each SVG in headless Chrome at 2× and save it as a high-quality WebP. That's the
 * master next/image converts from. Figma rounds the corners (rx="22"); this renders them square
 * instead, so the card can round them in CSS (and stretch the image without bending the corners).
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
const CARDS = ["costs", "routing", "week"];
const SCALE = 2;

const tmp = mkdtempSync(join(tmpdir(), "solemi-outcomes-"));
try {
  for (const card of CARDS) {
    const source = join(ROOT, "scripts/assets", `outcome-${card}.svg`);
    const markup = readFileSync(source, "utf8");
    const size = markup.match(/<svg[^>]*\swidth="(\d+)"\s+height="(\d+)"/);
    if (!size) throw new Error(`${source}: no width/height on the root <svg>`);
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
