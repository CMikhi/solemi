/**
 * Bake the hero's cloud layers into images:
 * scripts/assets/clouds-{back,front}.svg → public/landing/clouds-{back,front}.webp
 *
 * Usage: node scripts/bake-clouds.mjs   (generate-clouds.py runs this for you)
 *
 * Why: the cloud SVGs get their look from heavy SVG filters (fractal noise, displacement maps,
 * large blurs). A browser re-runs those filters every time it redraws the image at a new pixel
 * density, which is what zooming does. Headless Chrome took ~13 s to draw both layers at retina
 * density and ~100 s at 300% zoom, so the page froze. This script runs the filters once, here, and
 * the site ships the result as an image, which costs almost nothing to scale. next/image serves
 * it as a ~10 KB AVIF.
 *
 * How:
 *  1. Render each SVG in headless Chrome (the renderer the clouds were tuned in) at 2× on a
 *     transparent page.
 *  2. Keep only the alpha and downsample it to 1×. The clouds are soft, so 1× looks the same as
 *     2× even on retina screens.
 *  3. Set the color to `mist` everywhere (the filters only output mist), so that only the alpha
 *     costs bytes, and save as lossless WebP. That's the master next/image converts from.
 *
 * Needs Google Chrome (set CHROME to its binary if it isn't at the default macOS path) and sharp
 * (installed with Next.js).
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHROME =
  process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const LAYERS = ["back", "front"];
/** Render scale before downsampling to 1×, for clean anti-aliasing. */
const SUPERSAMPLE = 2;
/** The brand's `mist` (#e8ecff). */
const MIST = { r: 0xe8, g: 0xec, b: 0xff };

const tmp = mkdtempSync(join(tmpdir(), "solemi-clouds-"));
try {
  for (const layer of LAYERS) {
    const svg = join(ROOT, "scripts/assets", `clouds-${layer}.svg`);
    const size = readFileSync(svg, "utf8").match(/<svg[^>]*\swidth="(\d+)"\s+height="(\d+)"/);
    if (!size) throw new Error(`${svg}: no width/height on the root <svg>`);
    const width = Number(size[1]);
    const height = Number(size[2]);

    const png = join(tmp, `${layer}.png`);
    execFileSync(
      CHROME,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--default-background-color=00000000",
        `--force-device-scale-factor=${SUPERSAMPLE}`,
        `--window-size=${width},${height}`,
        `--screenshot=${png}`,
        pathToFileURL(svg).href,
      ],
      { stdio: "ignore" },
    );

    const alpha = await sharp(png)
      .extractChannel(3)
      .resize(width, height)
      .toColourspace("b-w")
      .raw()
      .toBuffer();
    const out = join(ROOT, "public/landing", `clouds-${layer}.webp`);
    const info = await sharp({ create: { width, height, channels: 3, background: MIST } })
      .joinChannel(alpha, { raw: { width, height, channels: 1 } })
      .webp({ lossless: true, exact: true, effort: 6 })
      .toFile(out);
    console.log(`wrote ${relative(ROOT, out)} (${width}×${height}, ${Math.round(info.size / 1024)} KB)`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
