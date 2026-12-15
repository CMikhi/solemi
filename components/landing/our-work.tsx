import type { ReactNode } from "react";
import { CalendarIcon } from "@/components/icons/calendar-icon";
import { CheckCircleIcon } from "@/components/icons/check-circle-icon";
import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { DotGridIcon } from "@/components/icons/dot-grid-icon";
import { MergeIcon } from "@/components/icons/merge-icon";
import { MoreVerticalIcon } from "@/components/icons/more-vertical-icon";
import { TrendDownIcon } from "@/components/icons/trend-down-icon";
import { GlassPill, OutcomeCard, type OutcomeTheme } from "./outcome-card";

/** A dashboard-style figure: a caption, a big number and a chip beside it */
function Metric({ label, value, chip }: { label: string; value: string; chip: string }) {
  return (
    <div>
      <p className="text-caption text-white/70">{label}</p>
      <p className="mt-2 flex items-center gap-2.5">
        <span className="text-metric">{value}</span>
        <span className="rounded-full bg-white/15 px-2 py-0.5 text-caption">{chip}</span>
      </p>
    </div>
  );
}

/** A captioned row: label on the left, value on the right, the graphic below */
function Row({ label, value, children }: { label: string; value?: string; children: ReactNode }) {
  return (
    <div>
      <p className="flex justify-between text-caption text-white/75">
        <span>{label}</span>
        {value && <span>{value}</span>}
      </p>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

/** "Cost snapshot": today's costs, then what's left after quick wins with the savings hatched. */
function CostSnapshot() {
  return (
    <>
      <Metric label="Potential savings" value="33%" chip="after quick wins" />
      <div className="mt-5 space-y-3">
        <Row label="Current costs" value="100%">
          <div className="h-5.5 rounded-full bg-linear-to-r from-tide-glow to-tide-glow-end" />
        </Row>
        <Row label="After quick wins" value="67%">
          <div className="flex h-5.5 items-center gap-2 rounded-full bg-tide-pale/13">
            <div className="mr-1 h-full w-[67%] rounded-full bg-tide-accent/88" />
            {Array.from({ length: 7 }, (_, i) => (
              <div key={i} className="h-3 w-0.5 rounded-full bg-tide-pale/57" />
            ))}
          </div>
        </Row>
      </div>
    </>
  );
}

function RoutingTile({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-10 items-center gap-2 rounded-xl border border-iris-pale/24 bg-iris-pale/13 pl-3 text-small">
      <span className="size-1.5 rounded-full bg-iris-accent" />
      {children}
    </div>
  );
}

/** "Task routing": two kinds of work joined into one line that leads to "AI handles it". */
function TaskRouting() {
  return (
    <>
      <div className="flex flex-1 items-center justify-center pb-2">
        <div className="flex w-35 flex-col gap-3">
          <RoutingTile>Admin tasks</RoutingTile>
          <RoutingTile>Computer work</RoutingTile>
        </div>
        {/* The bracket joining both tiles, then one line out of its middle */}
        <div className="h-13 w-5.5 rounded-r-md border-y-[1.5px] border-r-[1.5px] border-iris-accent/80" />
        <div className="h-[1.5px] w-4 bg-iris-accent/80" />
        <p className="flex h-12 w-26 items-center justify-center rounded-xl bg-iris-accent text-small text-iris-deep">
          AI handles it
        </p>
      </div>
      <p className="border-t border-white/20 py-3 text-copy">Move routine work to AI</p>
    </>
  );
}

/** One week as 8 blocks: manual work vs. time the team gets back. */
function WeekRow({ label, manual }: { label: string; manual: number }) {
  return (
    <Row label={label}>
      <div className="grid grid-cols-8 gap-1">
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className={`h-5.5 rounded-full ${i < manual ? "bg-lagoon-pale/29" : "bg-lagoon-accent/97"}`}
          />
        ))}
      </div>
    </Row>
  );
}

function WeekOfWork() {
  return (
    <>
      <Metric label="Time for the team" value="75%" chip="from 25%" />
      <div className="mt-5 space-y-3">
        <WeekRow label="Before automation" manual={6} />
        <WeekRow label="With automation" manual={2} />
      </div>
    </>
  );
}

function WeekLegend() {
  return (
    <div className="grid grid-cols-2">
      <p className="flex items-center gap-2">
        <span className="size-2.5 rounded-full bg-lagoon-pale/32" />
        Manual work
      </p>
      <p className="flex items-center gap-2">
        <span className="size-2.5 rounded-full bg-lagoon-accent" />
        Time for the team
      </p>
    </div>
  );
}

const OUTCOMES: {
  theme: OutcomeTheme;
  backdrop: string;
  icon: ReactNode;
  panelTitle: string;
  accessory: ReactNode;
  description: string;
  title: string;
  body: string;
  visual: ReactNode;
  footer: ReactNode;
}[] = [
  {
    theme: "tide",
    backdrop: "/landing/outcome-costs.webp",
    icon: <TrendDownIcon className="size-4" />,
    panelTitle: "Cost snapshot",
    accessory: (
      <span className="grid size-7 place-items-center rounded-full border border-white/25 bg-white/10">
        <MoreVerticalIcon className="size-3.5" />
      </span>
    ),
    description:
      "Cost snapshot: 33% potential savings after quick wins. Current costs fill a whole bar. After quick wins, 67% remain, and the rest is hatched as potential savings.",
    title: "Lower expenses",
    body: "We find the costs that can come down right away.",
    visual: <CostSnapshot />,
    footer: <p>Hatched area = potential savings</p>,
  },
  {
    theme: "iris",
    backdrop: "/landing/outcome-routing.webp",
    icon: <MergeIcon className="size-4" />,
    panelTitle: "Task routing",
    accessory: (
      <GlassPill>
        <span className="size-1.5 rounded-full bg-sunset" />
        Auto
      </GlassPill>
    ),
    description:
      "Task routing: admin tasks and computer work both lead to one box, AI handles it, so your team can focus on other work.",
    title: "Growing your team",
    body: "Admin and computer work moved to AI",
    visual: <TaskRouting />,
    footer: (
      <p className="flex items-center justify-center gap-2">
        <CheckCircleIcon className="size-4" />
        Your team can focus on other work
      </p>
    ),
  },
  {
    theme: "lagoon",
    backdrop: "/landing/outcome-week.webp",
    icon: <CalendarIcon className="size-4" />,
    panelTitle: "A week of work",
    accessory: (
      <GlassPill>
        This week
        <ChevronDownIcon className="size-3" />
      </GlassPill>
    ),
    description:
      "A week of work as eight blocks: time for the team goes from 25% to 75%. Before automation, six blocks are manual work and two are time for the team. With automation, two are manual and six are time for the team.",
    title: "Save your team time",
    body: "AI takes over the work that eats up your team's week.",
    visual: <WeekOfWork />,
    footer: <WeekLegend />,
  },
];

/**
 * "What our clients see". Figma: our-work (104:776), restyled after a reference the user shared
 * (lighter type, an icon in the eyebrow, grainy frosted glass panels laid out like small apps).
 * A white sheet (its rounded top is the lip at the end of <HowWeHelp>) with a centered heading,
 * then the three outcome cards: one column on phones, two from md (the third centered below),
 * three from xl.
 */
export function OurWork() {
  return (
    <section id="our-work" data-header-tone="light" className="bg-surface px-6 pb-20 pt-18">
      <div className="mx-auto max-w-[900px] text-center">
        <p className="flex items-center justify-center gap-2 text-eyebrow uppercase text-midnight/80">
          <DotGridIcon className="size-3" />
          Client outcomes
        </p>
        <h2 className="mt-6 text-balance text-title">What Our Clients See</h2>
        <p className="mx-auto mt-5 max-w-135 text-balance text-copy text-midnight/75">
          We sit down with you and your key people and find the biggest things holding the business
          back.
        </p>
      </div>

      <ul className="mx-auto mt-14 flex max-w-319 flex-wrap justify-center gap-x-5 gap-y-14">
        {OUTCOMES.map(({ visual, ...outcome }) => (
          <li key={outcome.title} className="w-full max-w-[412px] md:w-[calc(50%-10px)] xl:w-[calc((100%-40px)/3)]">
            <OutcomeCard {...outcome}>{visual}</OutcomeCard>
          </li>
        ))}
      </ul>

      <p className="mt-14 text-center text-small text-midnight/70">
        Illustrative examples, not measured client results
      </p>
    </section>
  );
}
