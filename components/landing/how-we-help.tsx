import Image from "next/image";
import type { ReactNode } from "react";
import { EmailCard } from "./email-card";
import { HowWeHelpScroll, StepFold } from "./how-we-help-scroll";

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

function Divider({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/landing/divider.svg"
      alt=""
      width={493}
      height={3}
      className={`h-[3px] w-full max-w-[493px] ${className}`}
    />
  );
}

/**
 * "How we help refine". Figma: about-us-section (104:528) and its scroll states
 * how-we-refine-2 (104:692) and how-we-refine-3 (104:735).
 *
 * The right side is an email thread. While the user scrolls, the card stays pinned and walks
 * through the steps (<HowWeHelpScroll>). The active step's summary opens on the left, and its
 * email opens in the inbox while the others collapse to their headers. The inbox stays in
 * order. Without room to pin (small or short screens, reduced motion) every step shows open.
 *
 * A midnight → twilight → haze backdrop shows only as a 13px strip above the canvas sheet.
 * (In Figma the hero sun continued into this strip. The sun now rises with scroll, so it doesn't.)
 */
export function HowWeHelp() {
  return (
    <section
      id="how-it-works"
      // overflow-clip, not overflow-hidden: a scroll container would stop the panel from pinning
      className="relative isolate overflow-clip bg-linear-to-b from-midnight via-twilight via-[41.827%] to-haze to-[98.558%]"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-midnight/33 to-haze to-[98.558%]" />

      <HowWeHelpScroll
        steps={STEPS.length}
        // Track = the pinned panel (100svh) + 150svh of scroll, 50svh per step
        className="mt-[13px] bg-canvas pinnable:h-[250svh]"
        panelClassName="px-6 pb-24 pt-16 lg:px-10 lg:pb-[179px] lg:pt-[107px] pinnable:sticky pinnable:top-0 pinnable:flex pinnable:h-svh pinnable:items-center pinnable:py-0"
      >
        <div className="mx-auto grid w-full max-w-[1373px] overflow-hidden rounded-md lg:min-h-[614px] lg:grid-cols-[618fr_755fr]">
          {/* Left: steps */}
          <div className="bg-surface px-6 pb-12 pt-[47px] lg:pl-12 lg:pr-9">
            <h2 className="text-title">How we help refine</h2>

            <ol className="mt-[38px]">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  {i > 0 && <Divider className="mt-[47px]" />}
                  <h3 className={`text-subtitle ${i > 0 ? "mt-[29px]" : ""}`}>{step.title}</h3>
                  <StepFold step={i}>
                    <p className="ml-[19px] max-w-[481px] pb-[5px] pt-[30px] text-lead">
                      {step.summary}
                    </p>
                  </StepFold>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: inbox */}
          <div className="flex flex-col gap-2.5 bg-midnight px-6 py-[47px] lg:pl-[34px] lg:pr-[33px]">
            {STEPS.map((step, i) => (
              <EmailCard key={step.subject} subject={step.subject} step={i}>
                {step.email}
              </EmailCard>
            ))}
          </div>
        </div>
      </HowWeHelpScroll>
    </section>
  );
}
