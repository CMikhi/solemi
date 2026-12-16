import Image from "next/image";
import { HeroScroll } from "./hero-scroll";
import { NightStars } from "./night-stars";
import { Skyline, SkylineBelowHero } from "./skyline";
import {
  CLOUD_LAYERS,
  CLOUDS_VB,
  FRAME_H,
  FRAME_W,
  START_DX,
  START_DY,
  SUN_D,
  SUN_END_TOP,
  SUN_LEFT,
  SUN_REST_TOP,
} from "./hero-scene";

/**
 * Hero. Figma: landing-page-pre-load (104:35) → hero-section (104:545) + headline (104:585).
 *
 * The hero is pinned (sticky) for an extra ~1.6 screens of scroll, driven by <HeroScroll>:
 *  1. On load the buildings and sun sit lower and a little left (Figma pre-load frame:
 *     offset −28, +368 in frame units), mostly out of view.
 *  2. Scrolling raises them to their resting position (Figma landing-page-main).
 *  3. The sun then rises out from behind the buildings and ends fully visible in the gap
 *     between the left and right building (just under half the screen), while the sky fades
 *     from night (ink → midnight) to a day sky (zenith → haze → sky blue). The night sky's
 *     stars (<NightStars>) fade out as the day sky comes in.
 *
 * Wispy clouds (scripts/generate-clouds.py, from Figma's blocked-in banks) sit behind the
 * buildings in two layers. They rise more slowly than the buildings (parallax) for depth.
 *
 * The scene frame keeps Figma's 1454 × 913 proportions. It covers the panel (scales with
 * width or height, at least 1000px wide), is anchored to the bottom and cropped around the center.
 * Skyline: scripts/generate-skyline.py (opaque faces, so the sun passes behind them).
 */
const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;

// Pre-load offset of the buildings + sun group, as a share of the frame (translate % uses own box).
const START_X = pct(START_DX, FRAME_W);
const START_Y = pct(START_DY, FRAME_H);

// Sun geometry lives in hero-scene.ts. It peeks up from the gap at rest and ends fully visible in it.
const SUN_RISE = pct(SUN_REST_TOP - SUN_END_TOP, SUN_D); // translate % of the sun's own height

// Rendered width of the cloud images, for next/image's `sizes`. They're CLOUDS_VB.w / FRAME_W of the
// frame, which is max(panel width, panel height × FRAME_W / FRAME_H, 1000px), and the panel fills the viewport.
const vw = (CLOUDS_VB.w / FRAME_W) * 100;
const vh = (CLOUDS_VB.w / FRAME_H) * 100;
const CLOUDS_SIZES = `max(${vw.toFixed(1)}vw, ${vh.toFixed(1)}vh, ${Math.round(vw * 10)}px)`;

export function Hero() {
  return (
    <>
      <HeroScroll
        // Track = panel height + 1.6 screens of scroll. Built from the panel's own height (keep the
        // 560px in sync with its min-h), so zooming in until the panel hits its minimum doesn't eat into
        // the scroll and rush the animation.
        className="relative h-[calc(max(100svh,560px)_+_160svh)] motion-reduce:h-auto"
        panelClassName="sticky top-0 isolate h-svh min-h-[560px] overflow-hidden bg-linear-to-b from-ink to-midnight [container-type:size] motion-reduce:[--hero-a:1] motion-reduce:[--hero-b:1] motion-reduce:[--hero-l:1]"
      >
        {/* Day sky, faded in as the sun rises: deep blue overhead (keeps the nav and headline
            readable), lightening to the brand sky blue from 70% down */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-linear-to-b from-zenith via-haze via-30% to-sky to-70% will-change-[opacity]"
          style={{ opacity: "var(--hero-l, 0)" }}
        />

        {/* Night stars: above the sky, behind the buildings and sun */}
        <NightStars className="-z-15" />

        {/* Scene frame (1454 × 913 Figma coordinates) */}
        <div
          aria-hidden="true"
          data-hero-frame
          className="pointer-events-none absolute left-1/2 -z-10 aspect-[1454/913] w-[max(100%,calc(100cqh*1454/913),1000px)] -translate-x-1/2"
          // Anchored to the bottom, and lowered on short, wide screens so the sun clears the headline
          style={{ bottom: "calc(var(--scene-drop, 0px) * -1)" }}
        >
          {/* Clouds: behind the buildings and sun, rising slower than the buildings. They thin out
              just above the hero's bottom edge (the frame hangs --scene-drop below it), so the sky
              between the buildings is plain `sky` where it meets the sky below the hero. */}
          <div className="absolute inset-0 mask-b-from-[calc(90%-var(--scene-drop,0px))] mask-b-to-[calc(100%-var(--scene-drop,0px))]">
            {CLOUD_LAYERS.map((layer) => (
              <div
                key={layer.src}
                className="absolute inset-0 will-change-transform"
                style={{
                  transform: `translate(calc(${pct(-START_DX * layer.parallax, FRAME_W)} * var(--hero-a, 0)), calc(${pct(-START_DY * layer.parallax, FRAME_H)} * var(--hero-a, 0)))`,
                  opacity: `calc(${layer.night} + ${layer.day - layer.night} * var(--hero-l, 0))`,
                }}
              >
                <Image
                  src={layer.src}
                  alt=""
                  width={CLOUDS_VB.w}
                  height={CLOUDS_VB.h}
                  sizes={CLOUDS_SIZES}
                  loading="eager"
                  // Faint at first, so let the buildings and sun load first
                  fetchPriority="low"
                  className="absolute max-w-none"
                  style={{
                    left: pct(CLOUDS_VB.x, FRAME_W),
                    top: pct(CLOUDS_VB.y, FRAME_H),
                    width: pct(CLOUDS_VB.w, FRAME_W),
                    height: pct(CLOUDS_VB.h, FRAME_H),
                  }}
                />
              </div>
            ))}
          </div>

          {/* Buildings + sun move together in phase 1 */}
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `translate(calc(${START_X} * (1 - var(--hero-a, 0))), calc(${START_Y} * (1 - var(--hero-a, 0))))`,
            }}
          >
            {/* Sun: behind the buildings, rises out of the gap in phase 2 */}
            <Image
              src="/landing/sun.svg"
              alt=""
              width={309}
              height={309}
              loading="eager"
              className="absolute h-auto max-w-none will-change-transform"
              style={{
                left: pct(SUN_LEFT, FRAME_W),
                top: pct(SUN_REST_TOP, FRAME_H),
                width: pct(SUN_D, FRAME_W),
                transform: `translateY(calc(${SUN_RISE} * var(--hero-b, 0) * -1))`,
              }}
            />
            {/* Skyline: wider than the frame, so the sideways slide never shows an edge. It runs on
                below the frame, clipped here (see skyline.tsx). */}
            <Skyline loading="eager" fetchPriority="high" />
          </div>
        </div>

        <div className="px-6">
          <h1
            data-hero-headline
            // 175px from the top, as in Figma (the fixed site header overlays the hero; its row
            // ends at 48px)
            className="mx-auto mt-[175px] max-w-[758px] text-center text-display text-mist"
          >
            We help rewire your company to grow.
          </h1>
        </div>
      </HeroScroll>

      {/* Below the hero: its buildings and sky carry on and fade into the dark band of "How we
          help refine", then some room before that section starts */}
      <div aria-hidden="true" className="bg-nightfall">
        <SkylineBelowHero />
        <div className="h-16 lg:h-[120px]" />
      </div>
    </>
  );
}
