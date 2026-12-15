import Image from "next/image";
import type { ReactNode } from "react";
import { SolemiAvatar } from "@/components/brand/solemi-avatar";
import { EmailCard } from "./email-card";
import { HowWeHelpScroll, InboxRow, StepPanel } from "./how-we-help-scroll";

/** The reading pane, which the inbox rows open their emails in */
const READER_ID = "how-we-help-email";

/**
 * Solemi's emails, one per step, in order. Each one is a row in the inbox (subject + preview)
 * and, while its step is open, fills the reading pane under "INFO: <subject>".
 */
const STEPS: { subject: string; preview: string; email: ReactNode }[] = [
  {
    subject: "How we work",
    preview: "We always start with meeting the client...",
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
    subject: "The next few weeks",
    // Figma (207:609) has draft copy here. "busniess" fixed, the rest kept until copy lands.
    preview: "We always be to the how the business...",
    // Figma doesn't show this message. Same placeholder as "After us" until copy lands.
    email: <p>[Say something interesting, short and sweet here]</p>,
  },
  {
    subject: "After us",
    preview: "after we with maintenance and checkups...",
    email: <p>[Say something interesting, short and sweet here]</p>,
  },
];

/**
 * The rest of the inbox, below the steps: redacted and dimmed (Figma "Group 30", 207:753,
 * set in a blocks font). Title and preview of each, as in Figma.
 */
const OTHER_MAIL = [
  ["How we work", "We always start with meeting the client..."],
  ["The next few weeks", "We always be w the busniess..."],
  ["After  us", "after we with maintenance and checkups..."],
  ["How we work", "the client..."],
  ["The next few weeks", "after we tenance and checkups..."],
] as const;

/**
 * A line of text redacted to bars, one per word, each as wide as the word is in this font.
 * The words are laid out (to size the bars) but never painted.
 */
function Redacted({ text, className, bar }: { text: string; className: string; bar: string }) {
  return (
    <span className={`flex h-[1lh] items-center gap-1 ${className}`}>
      {text.split(" ").map((word, i) => (
        <span key={i} className={`shrink-0 overflow-hidden rounded-full bg-midnight ${bar}`}>
          <span className="invisible">{word}</span>
        </span>
      ))}
    </span>
  );
}

/** The dimmed, redacted rows that fill the inbox below the steps (lg up). Decorative. */
function OtherMail() {
  return (
    <div
      aria-hidden="true"
      data-header-tone="dark"
      className="relative hidden flex-1 select-none overflow-hidden lg:block"
    >
      {/* Out of the flow: the rows fill whatever height the window has, and are cut off at its bottom */}
      <ul className="absolute inset-x-0 top-0">
        {OTHER_MAIL.map(([title, preview], i) => (
          <li key={i} className="flex items-center gap-4.5 overflow-hidden border-t border-midnight/28 py-4.5 pl-9.5 pr-6">
            <Image src="/brand/avatar-circle.svg" alt="" width={40} height={40} className="size-10 shrink-0" />
            <span className="min-w-0 overflow-hidden">
              <Redacted text={title} className="text-body" bar="h-1" />
              <Redacted text={preview} className="mt-0.75 text-caption" bar="h-0.75" />
            </span>
          </li>
        ))}
      </ul>
      <div className="absolute inset-0 bg-midnight/73" />
    </div>
  );
}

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
 * "How we help refine". Figma: about-us-section (104:528) → "Frame 4" (207:605).
 *
 * A mail window on the hero's day sky (`sky`, where the hero ends; its buildings carry on and
 * fade out). Left: the inbox, a dark top strip, then one row per step and the rest of the
 * mail, redacted and dimmed. Right: the open email under "INFO: <subject>".
 *
 * While the user scrolls, the window stays pinned and walks through the steps
 * (<HowWeHelpScroll>): the open row is tinted, with a line that fills along its top as the user
 * scrolls through it, and its email cross-fades in. Clicking a row opens its email. Without
 * room to pin (small or short screens, reduced motion) the rows are the only way to switch.
 * The white "What our clients see" sheet starts below, rounded.
 */
export function HowWeHelp() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-we-help-title"
      // overflow-clip, not overflow-hidden: a scroll container would stop the panel from pinning
      className="relative isolate overflow-clip bg-sky"
    >
      {/* Figma shows no title. The window's subject line ("INFO: …") does that job on screen. */}
      <h2 id="how-we-help-title" className="sr-only">
        How we help refine
      </h2>
      <SkylineBase />
      {/* Room for the buildings to fade out above the content */}
      <div aria-hidden="true" className="h-24 lg:h-[120px]" />

      <HowWeHelpScroll
        steps={STEPS.length}
        // Track = the pinned panel (100svh) + 150svh of scroll, 50svh per step
        className="pinnable:h-[250svh]"
        // Pinned, the window centers in the space below the site header's bar
        panelClassName="px-6 pb-24 pt-8 lg:px-8 lg:pb-[140px] lg:pt-6 pinnable:sticky pinnable:top-0 pinnable:flex pinnable:h-svh pinnable:items-center pinnable:pb-0 pinnable:pt-header-bar"
      >
        {/* The window. data-header-tone: a light surface, for the fixed site header's text color.
            minmax(0,…) columns let the rows' previews truncate instead of widening the window. */}
        <div
          data-header-tone="light"
          className="mx-auto grid w-full max-w-[1214px] grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl bg-surface text-midnight shadow-window lg:min-h-[623px] lg:grid-cols-[minmax(0,419fr)_minmax(0,795fr)]"
        >
          {/* Inbox */}
          <div className="flex flex-col border-midnight/28 max-lg:border-b lg:border-r">
            <div aria-hidden="true" data-header-tone="dark" className="h-[27px] bg-midnight/73" />
            <ul aria-label="Inbox">
              {STEPS.map((step, i) => (
                <InboxRow key={step.subject} step={i} controls={READER_ID}>
                  <SolemiAvatar />
                  <span className="min-w-0">
                    <span className="block truncate text-body">{step.subject}</span>
                    <span className="mt-0.75 block truncate text-caption text-midnight/73">
                      {step.preview}
                    </span>
                  </span>
                </InboxRow>
              ))}
            </ul>
            <OtherMail />
          </div>

          {/* Reading pane: the emails share one grid cell (see <StepPanel>) */}
          <div id={READER_ID} className="grid grid-cols-[minmax(0,1fr)] px-5 pb-8 pt-6 sm:px-10 sm:pb-10 sm:pt-10 lg:pt-14">
            {STEPS.map((step, i) => (
              <StepPanel key={step.subject} step={i} className="[grid-area:1/1]">
                <h3 className="text-subtitle">INFO: {step.subject}</h3>
                <EmailCard className="mt-4">{step.email}</EmailCard>
              </StepPanel>
            ))}
          </div>
        </div>
      </HowWeHelpScroll>

      {/* The white "What our clients see" sheet starts here, rounded (light, for the site header's tone) */}
      <div aria-hidden="true" data-header-tone="light" className="h-[21px] rounded-t-card bg-surface" />
    </section>
  );
}
