import Image from "next/image";
import type { ReactNode } from "react";

/** Each card's colors (tokens in globals.css). `--tint` feeds the glass's tint layer. */
const themes = {
  tide: {
    vars: "[--tint:var(--color-tide-tint)]",
    shadow: "shadow-tide-deep/28",
    text: "text-tide-pale",
  },
  iris: {
    vars: "[--tint:var(--color-iris-tint)]",
    shadow: "shadow-iris-deep/28",
    text: "text-iris-pale",
  },
  lagoon: {
    vars: "[--tint:var(--color-lagoon-tint)]",
    shadow: "shadow-lagoon-deep/28",
    text: "text-lagoon-pale",
  },
} as const;

export type OutcomeTheme = keyof typeof themes;

/** Film grain (scripts/generate-grain.mjs). 50% gray under `overlay`, so it adds speckle only. */
const grain =
  "pointer-events-none absolute inset-0 bg-[url(/textures/grain.png)] bg-size-[128px] mix-blend-overlay";

/** A small rounded pill in a glass panel's header ("Auto", "This week ▾") */
export function GlassPill({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-7 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 text-caption">
      {children}
    </span>
  );
}

type OutcomeCardProps = {
  theme: OutcomeTheme;
  /** The card's baked "Gradient backdrop" (scripts/bake-outcome-backdrops.mjs) */
  backdrop: string;
  /** The glass panel's header: an icon, a title, and something small on the right */
  icon: ReactNode;
  panelTitle: string;
  accessory: ReactNode;
  /** What the illustration shows, for screen readers */
  description: string;
  title: string;
  body: string;
  /** The panel's content, between its header and footer */
  children: ReactNode;
  /** Below the panel's bottom rule */
  footer: ReactNode;
};

/**
 * One "What our clients see" card: a frosted glass panel laid out like a small app screen, over a
 * blurred gradient backdrop, then a heading and a line of copy.
 *
 * The glass: a milky, blurring layer (it softens the backdrop's bottom edge), a tint that turns
 * solid where the backdrop ends, film grain, and a light hairline border.
 *
 * The illustration is drawn at a fixed 412 × 386 and scaled down as a whole when the column is
 * narrower, so it keeps its exact layout at every width. `tan(atan2(a, b))` is a/b as a plain
 * number, which `scale` needs. At full width it isn't scaled at all, so the text stays crisp.
 */
export function OutcomeCard({
  theme,
  backdrop,
  icon,
  panelTitle,
  accessory,
  description,
  title,
  body,
  children,
  footer,
}: OutcomeCardProps) {
  const t = themes[theme];
  return (
    <article>
      <div
        role="img"
        aria-label={description}
        data-header-tone="dark"
        className="@container relative aspect-[412/386]"
      >
        <div
          className={`absolute left-0 top-0 h-[386px] w-[412px] origin-top-left @max-[412px]:[scale:tan(atan2(100cqw,412px))] ${t.vars}`}
        >
          <div className="absolute inset-x-0 top-0 h-[291px] overflow-hidden rounded-lg">
            <Image src={backdrop} alt="" width={412} height={291} className="size-full" />
            <div className={`${grain} opacity-25`} />
          </div>

          <div
            className={`absolute left-10 top-11 h-[342px] w-[332px] overflow-hidden rounded-2xl text-white shadow-glass ${t.shadow}`}
          >
            {/* Frosted: lightens and blurs what's behind */}
            <div className="absolute inset-0 rounded-2xl bg-white/15 backdrop-blur-xl" />
            {/* Tint: clear at the top, solid from where the backdrop ends (72%) */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,color-mix(in_srgb,var(--tint)_40%,transparent)_64%,color-mix(in_srgb,var(--tint)_72%,transparent)_74%,color-mix(in_srgb,var(--tint)_86%,transparent)_88%)]" />
            <div className={`${grain} opacity-20`} />
            <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/25" />

            <div className="relative flex h-full flex-col px-5">
              <div className="flex h-15 shrink-0 items-center gap-2.5 border-b border-white/20">
                {icon}
                <p className="text-copy">{panelTitle}</p>
                <div className="ml-auto">{accessory}</div>
              </div>
              <div className="flex flex-1 flex-col pt-4">{children}</div>
              <div className={`border-t border-white/20 py-3.5 text-small ${t.text}`}>{footer}</div>
            </div>
          </div>
        </div>
      </div>

      <h3 className="mt-9 text-card-title">{title}</h3>
      <p className="mt-3 max-w-[380px] text-pretty text-copy text-midnight/75">{body}</p>
    </article>
  );
}
