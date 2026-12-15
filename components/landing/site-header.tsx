import { SolemiLogo } from "@/components/brand/solemi-logo";
import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { ServicesMenu, SERVICES_MENU_ID } from "./services-menu";
import { SiteHeaderBar } from "./site-header-bar";

/**
 * Each part of the header picks its own text color from what's under it (<SiteHeaderBar>), and
 * takes clicks (the header itself lets them through).
 */
const toned =
  "pointer-events-auto text-mist transition-[color,opacity,background-color,box-shadow] duration-300 data-[tone=light]:text-midnight";

/**
 * A nav tab: a pill around the label, so the open tab can fill in (the pill sits over the 24px
 * row's edges and doesn't change the header's height). The chevron goes after the label; its
 * glyph has 6px of air on the right already, so those tabs get less padding there. Keyboard focus
 * draws a ring in the text's own color (not the browser's blue).
 */
const tab =
  "flex h-8 items-center gap-0.5 rounded-full pl-3.5 text-body outline-current focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * The open tab, after the Mercury reference: a filled pill with a ring around it. `menu-open:`
 * (globals.css) applies while the tab's menu is open, straight from the popover's own state.
 */
const openTab =
  "menu-open:bg-mist/20 menu-open:opacity-100 menu-open:ring-[1.5px] menu-open:ring-mist/50 menu-open:ring-offset-2 menu-open:ring-offset-night";

/** Points down until the tab is pressed, then up while its menu is open. */
const chevron =
  "transition-transform duration-300 menu-open:-rotate-180 motion-reduce:transition-none";

const links = [
  { label: "AI Transformations", href: "#ai-transformations" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Q&A", href: "#qa", chevron: true },
];

/**
 * Top bar. Figma: main-logo, nav-options (104:574), "Contact Us" (104:586).
 * Fixed to the top of the screen. Its spacing never changes. At the very top of the page it has
 * no background, and the logo, each link and "Contact Us" switch between `mist` and `midnight`
 * text to suit whatever is under them. As soon as the page is scrolled, or the Services menu is
 * open, it becomes a solid `night` bar with `mist` text (<SiteHeaderBar>). Render it once per
 * page, outside <main>.
 *
 * "Services" opens <ServicesMenu>. While it's open the header bar takes the menu's `night`, the
 * tab fills in with a ringed pill and its chevron points up. All three come from CSS (`:has()` on
 * the open popover), so they can't fall out of step with the menu. A menu tab and its menu share
 * a `data-nav-menu` wrapper.
 */
export function SiteHeader() {
  return (
    <SiteHeaderBar>
      <div className="mx-auto w-full max-w-[1454px] px-6 lg:pl-[92px] lg:pr-[84px]">
        <div className="relative flex h-6 items-center justify-between">
          <span data-tone-probe className={`flex ${toned}`}>
            <SolemiLogo />
          </span>

          <nav
            aria-label="Main"
            className="absolute left-1/2 top-1/2 hidden w-[646px] -translate-1/2 items-center justify-between lg:flex"
          >
            <div data-nav-menu>
              <button
                type="button"
                popoverTarget={SERVICES_MENU_ID}
                data-tone-probe
                className={`${tab} ${openTab} cursor-pointer pr-2 hover:opacity-80 ${toned}`}
              >
                Services
                <ChevronDownIcon className={`size-6 ${chevron}`} />
              </button>
              <ServicesMenu />
            </div>

            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-tone-probe
                className={`${tab} ${link.chevron ? "pr-2" : "pr-3.5"} hover:opacity-80 ${toned}`}
              >
                {link.label}
                {link.chevron && <ChevronDownIcon className="size-6" />}
              </a>
            ))}
          </nav>

          <a href="#contact" data-tone-probe className={`text-body hover:opacity-80 ${toned}`}>
            Contact Us
          </a>
        </div>
      </div>
    </SiteHeaderBar>
  );
}
