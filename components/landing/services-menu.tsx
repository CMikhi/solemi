import { ArrowRightIcon } from "@/components/icons/arrow-right-icon";

/** The panel's id. The nav's "Services" button opens it with `popoverTarget`. */
export const SERVICES_MENU_ID = "services-menu";

const SERVICES = [
  {
    name: "Solemi Transformation",
    href: "#solemi-transformation",
    summary: "We find the biggest problems in your business and fix them with AI, on site, in days.",
  },
  {
    name: "Solemi Creative",
    href: "#solemi-creative",
    summary: "Brand websites and videos that show your business at its best.",
  },
  {
    name: "Solemi Growth",
    href: "#solemi-growth",
    summary: "Social media ads and content, run with AI, that bring in more revenue at a lower cost.",
  },
];

/** The site header's content edges, so the first column lines up under the logo. */
const edges = "mx-auto w-full max-w-[1454px] px-6 lg:pl-[92px] lg:pr-[84px]";

/**
 * The "Services" dropdown, after a Mercury reference the user shared: a full-width `night` panel
 * with square corners (the user's call) that hangs from the header bar, the same color as the
 * bar, with `mist/15` hairlines between the nav row, each service
 * column, and the link row below. Each column is a link: title (`text-lead`) and summary
 * (`text-body` at `mist/70`), with an arrow that slides in on hover.
 *
 * A native popover, so the browser handles opening on click, closing on Escape or a click
 * outside, and the focus order. It sits in the top layer, so its own `top-header-bar` places it
 * right under the header. While it's open the header turns into the bar (CSS, in
 * <SiteHeaderBar>), and <SiteHeaderBar> closes it when one of its links is followed. Don't give it a `display` class: that would
 * override the popover's own `display: none` while closed.
 */
export function ServicesMenu() {
  return (
    <div
      id={SERVICES_MENU_ID}
      popover="auto"
      className="pointer-events-auto inset-x-0 top-header-bar bottom-auto w-full border-y border-mist/15 bg-night text-mist opacity-0 transition-[opacity,display,overlay] transition-discrete duration-300 open:opacity-100 starting:open:opacity-0 motion-reduce:transition-none"
    >
      <ul className={`${edges} grid grid-cols-3`}>
        {SERVICES.map((service) => (
          <li key={service.name} className="group/col border-l border-mist/15 first:border-l-0">
            <a
              href={service.href}
              className="group/service block h-full px-8 py-9 outline-mist/60 group-first/col:pl-0 focus-visible:outline-2 focus-visible:-outline-offset-2"
            >
              <span className="flex items-center gap-2 text-lead">
                {service.name}
                <ArrowRightIcon className="size-5 -translate-x-1 opacity-0 transition duration-200 group-hover/service:translate-x-0 group-hover/service:opacity-100 group-focus-visible/service:translate-x-0 group-focus-visible/service:opacity-100 motion-reduce:transition-none" />
              </span>
              <span className="mt-1.5 block max-w-[340px] text-body text-mist/70">
                {service.summary}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="border-t border-mist/15">
        <div className={`${edges} py-7`}>
          <a href="#our-work" className="group/more inline-flex items-center gap-4 rounded-md text-subtitle outline-mist/60 focus-visible:outline-2 focus-visible:outline-offset-4">
            See client outcomes
            <span className="flex size-9 items-center justify-center rounded-full bg-mist/15 transition-colors group-hover/more:bg-mist/25">
              <ArrowRightIcon className="size-5 transition-transform group-hover/more:translate-x-0.5 motion-reduce:transition-none" />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
