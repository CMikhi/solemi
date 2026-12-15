import Image from "next/image";
import type { ReactNode } from "react";
import { EmailCard } from "./email-card";
import { HowWeHelpScroll, StepFold, StepItem } from "./how-we-help-scroll";

/** The steps, in order. Each one has a summary (left) and an email (right inbox). */
const STEPS: { title: string; summary: string; subject: string; email: ReactNode }[] = [
  {
    title: "Day 1",
    summary:
      "We sit down with you and your key people and find the biggest things holding the business back.",
    subject: "How we work",
    email: (
      <>
        <p>We always start with meeting the client:</p>
        <p className="mt-[1lh]">
          Hello! We are pleasured to meet you. When could we schedule a meeting to walk through
          your current system? This will allow us to determine the best ways to identify friction
          points within your workflow quickly!
        </p>
      </>
    ),
  },
  {
    title: "The next few weeks",
    summary: "We put AI in place to fix them and train your team, side by side.",
    subject: "The next few weeks",
    // Figma (104:692) leaves this message blank. Same placeholder as "After us" until copy lands.
    email: <p>[Say something interesting, short and sweet here]</p>,
  },
  {
    title: "After us",
    summary: "You own everything we set up, and we stay on call.",
    subject: "After us",
    email: <p>[Say something interesting, short and sweet here]</p>,
  },
];

/**
 * The hero's buildings carried on below its bottom edge, fading out
 * (scripts/generate-skyline.py → skyline-base.svg). Sized and centered exactly like the hero's
 * scene frame (hero.tsx), so the lines meet the hero's at the seam.
 */
function SkylineBase() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-0 -z-10 aspect-[1454/320] w-[max(100%,calc(max(100svh,560px)*1454/913),1000px)] -translate-x-1/2"
    >
      <Image
        src="/landing/skyline-base.svg"
        alt=""
        width={1620}
        height={320}
        className="absolute top-0 h-full max-w-none"
        style={{ left: `${((-80 / 1454) * 100).toFixed(3)}%`, width: `${((1620 / 1454) * 100).toFixed(3)}%` }}
      />
    </div>
  );
}

/**
 * "How we help refine". Figma: about-us-section (104:528) and its scroll states
 * how-we-refine-2 (104:692) and how-we-refine-3 (104:735), restyled to be simpler and smaller.
 *
 * The section picks up where the hero ends: the hero's buildings carry on and fade into a
 * dark → haze backdrop (Figma's about-section gradient), and the content sits straight on it.
 * The white "What our clients see" sheet starts below, rounded.
 *
 * Left: the steps, a plain list divided by hairlines. Right: an inbox panel, one email per step.
 * While the user scrolls, the content stays pinned and walks through the steps
 * (<HowWeHelpScroll>). The active step stands out (sun marker, the others dimmed, a line that
 * fills as the user scrolls through it) and its summary opens. Its email opens in the inbox
 * while the others collapse to their headers. The inbox stays in order. Without room to pin
 * (small or short screens, reduced motion) every step shows open.
 */
export function HowWeHelp() {
  return (
    <section
      id="how-it-works"
      // overflow-clip, not overflow-hidden: a scroll container would stop the panel from pinning
      className="relative isolate overflow-clip bg-linear-to-b from-midnight via-twilight via-[41.827%] to-haze to-[98.558%]"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-midnight/33 to-haze to-[98.558%]" />
      <SkylineBase />
      {/* Room for the buildings to fade out above the content */}
      <div aria-hidden="true" className="h-24 lg:h-[120px]" />

      <HowWeHelpScroll
        steps={STEPS.length}
        // Track = the pinned panel (100svh) + 150svh of scroll, 50svh per step
        className="pinnable:h-[250svh]"
        // Pinned, the content centers in the space below the fixed site header
        panelClassName="px-6 pb-24 pt-8 lg:px-0 lg:pb-[140px] lg:pt-12 pinnable:sticky pinnable:top-0 pinnable:flex pinnable:h-svh pinnable:items-center pinnable:pb-0 pinnable:pt-header"
      >
        <div
          // data-header-outline-after: the site header's bar shows once this block is past it
          data-header-outline-after
          // Same content edges as the site header, so the heading lines up under the logo
          className="mx-auto grid w-full max-w-[1454px] gap-12 text-mist lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16 lg:pl-[92px] lg:pr-[84px]"
        >
          {/* Left: steps */}
          <div>
            <h2 className="text-subtitle">How we help refine</h2>

            <ol className="mt-8">
              {STEPS.map((step, i) => (
                <StepItem key={step.title} step={i} className="relative border-t border-mist/15">
                  {/* Fills along the top line as the user scrolls through this step */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-px hidden h-px origin-left scale-x-[var(--step-p,0)] bg-mist opacity-0 transition-opacity duration-500 pinnable:block pinnable:group-data-open/step:opacity-100"
                  />
                  <h3 className="relative py-5 text-lead transition-colors duration-500 pinnable:text-mist/60 pinnable:group-data-open/step:text-mist">
                    {/* Active-step marker: the logo's sun */}
                    <Image
                      src="/brand/avatar-sun.svg"
                      alt=""
                      width={13.47}
                      height={13.47}
                      className="absolute -left-[23px] top-1/2 -translate-y-1/2 scale-50 opacity-0 transition duration-500 pinnable:group-data-open/step:scale-100 pinnable:group-data-open/step:opacity-100"
                    />
                    {step.title}
                  </h3>
                  <StepFold step={i}>
                    <p className="pb-6 text-body text-mist/70">{step.summary}</p>
                  </StepFold>
                </StepItem>
              ))}
            </ol>
          </div>

          {/* Right: inbox. Pinned, it keeps the height it has with the longest email open (measured
              at the narrowest width of each breakpoint), so the content doesn't re-center between
              steps. Shorter emails leave room at the bottom, like a real inbox.
              data-header-tone: a light surface, for the fixed site header's text color. */}
          <div
            data-header-tone="light"
            className="rounded-card bg-canvas text-midnight pinnable:min-h-[496px] pinnable:xl:min-h-[477px]"
          >
            <p className="border-b border-midnight/10 px-6 py-3 text-caption text-midnight/73">Inbox</p>
            <ul>
              {STEPS.map((step, i) => (
                <EmailCard key={step.subject} subject={step.subject} step={i}>
                  {step.email}
                </EmailCard>
              ))}
            </ul>
          </div>
        </div>
      </HowWeHelpScroll>

      {/* The white "What our clients see" sheet starts here, rounded (light, for the site header's tone) */}
      <div aria-hidden="true" data-header-tone="light" className="h-[21px] rounded-t-card bg-surface" />
    </section>
  );
}
