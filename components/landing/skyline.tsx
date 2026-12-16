import Image, { type ImageProps } from "next/image";
// Imported rather than linked by path, so its URL carries a hash of the file: a browser can't keep
// showing an old copy next to newer code.
import skyline from "@/public/landing/skyline.svg";
import { FRAME_W, SKYLINE } from "./hero-scene";

/**
 * The hero's buildings (public/landing/skyline.svg), top-aligned in a scene frame (1454 × 913
 * frame units, see hero-scene.ts). They run on below the frame's bottom edge and fade out there,
 * and the hero clips that part off. <SkylineBelowHero> shows it.
 */
export function Skyline(props: Pick<ImageProps, "loading" | "fetchPriority">) {
  return (
    <Image
      src={skyline}
      alt=""
      width={SKYLINE.w}
      height={SKYLINE.h}
      {...props}
      className="absolute top-0 h-auto max-w-none"
      style={{
        left: `${((SKYLINE.x / FRAME_W) * 100).toFixed(3)}%`,
        width: `${((SKYLINE.w / FRAME_W) * 100).toFixed(3)}%`,
      }}
    />
  );
}

/**
 * The buildings carried on below the hero, with the day sky between them, all fading into the
 * dark `nightfall` band (as tall as the drawing's lower part, plus `--scene-drop`). Put it
 * straight under the hero, on `bg-nightfall`.
 *
 * The frame is sized and centered like the hero's scene frame, and its bottom edge sits
 * `--scene-drop` below the hero's (the hero's frame hangs that far below the hero), so the lines
 * meet the hero's at the seam at every screen size. Keep the width in step with the hero's frame:
 * that one uses the panel's height (`100cqh`), which is `max(100svh, 560px)`.
 *
 * The sky is drawn here, not in the SVG, because where the hero ends in the drawing moves with
 * `--scene-drop`. It stays solid down to the frame's bottom, then fades out with the buildings.
 * The faces are opaque over it (they turn `nightfall` instead of fading), so it only shows
 * between them.
 */
export function SkylineBelowHero() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative overflow-clip pt-[var(--scene-drop,0px)]">
      {/* The day sky (`sky`, where the hero ends) down to the frame's bottom. 1px into the box
          below, so no seam shows between them. */}
      <div className="absolute inset-x-0 top-0 h-[calc(var(--scene-drop,0px)+1px)] bg-sky" />
      {/* The drawing's lower part (frame units y 913 to 1233), as wide as the hero's frame: the
          sky fades out over it, as the buildings do */}
      <div className="relative left-1/2 aspect-[1454/320] w-[max(100%,calc(max(100svh,560px)*1454/913),1000px)] -translate-x-1/2 bg-linear-to-b from-sky to-sky/0">
        {/* The frame, ending where this box starts. Only what's below the hero shows. */}
        <div className="absolute inset-x-0 bottom-full aspect-[1454/913]">
          <Skyline />
        </div>
      </div>
    </div>
  );
}
