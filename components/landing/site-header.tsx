import { SolemiLogo } from "@/components/brand/solemi-logo";
import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { SiteHeaderBar } from "./site-header-bar";

/**
 * Each part of the header picks its own text color from what's under it (<SiteHeaderBar>), and
 * takes clicks (the header itself lets them through).
 */
const toned =
  "pointer-events-auto text-mist transition-[color,opacity] duration-300 data-[tone=light]:text-midnight";

const navItems = [
  { label: "Services", href: "#services", hasMenu: true },
  { label: "AI Transformations", href: "#ai-transformations" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq", hasMenu: true },
];

/**
 * Top bar. Figma: main-logo, nav-options (104:574), "Contact Us" (104:586).
 * Fixed to the top of the screen. Its spacing never changes. At the very top of the page it has
 * no background, and the logo, each link and "Contact Us" switch between `mist` and `midnight`
 * text to suit whatever is under them. As soon as the page is scrolled it becomes a solid `night`
 * bar with `mist` text (<SiteHeaderBar>). Render it once per page, outside <main>.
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
            className="absolute left-1/2 top-0 hidden h-6 w-[618px] -translate-x-1/2 items-center justify-between lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                data-tone-probe
                className={`flex items-center gap-0.5 text-body hover:opacity-80 ${toned}`}
              >
                {item.hasMenu && <ChevronDownIcon className="size-6" />}
                {item.label}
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
