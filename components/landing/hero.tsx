import Image from "next/image";
import { SiteHeader } from "./site-header";

/**
 * Hero. Figma: hero-section (104:545) + headline (104:585).
 *
 * The art layer keeps the 1454 × 913 Figma frame's proportions, scales with the
 * viewport and stays anchored to the bottom edge. Below 1000px it's cropped around
 * the center instead of shrinking further.
 *  - fake-buildings (104:547): white 42% outlines suggesting buildings seen from below at an angle
 *  - sun (104:563): the sun cut away where the buildings sit in front of it
 * About-section draws the rest of the sun just below this edge in the same frame
 * (see `sceneFrame`).
 */
export const sceneFrame =
  "pointer-events-none absolute left-1/2 aspect-[1454/913] w-full min-w-[1000px] -translate-x-1/2";

export function Hero() {
  return (
    <section className="relative isolate aspect-[1454/913] min-h-[680px] w-full overflow-hidden bg-linear-to-b from-ink to-midnight">
      <div aria-hidden="true" className={`${sceneFrame} bottom-0 -z-10`}>
        <Image
          src="/landing/fake-buildings.svg"
          alt=""
          width={1509.21}
          height={884.932}
          priority
          className="absolute left-0 top-[12.486%] h-auto w-[103.797%] max-w-none"
        />
        <Image
          src="/landing/hero-sun.svg"
          alt=""
          width={242.854}
          height={309}
          priority
          className="absolute left-[49.124%] top-[80.698%] h-auto w-[16.702%] max-w-none"
        />
      </div>

      <SiteHeader />

      <div className="px-6">
        <h1 className="mx-auto mt-[120px] max-w-[758px] text-center text-display text-mist">
          We help rewire your company to grow.
        </h1>
      </div>
    </section>
  );
}
