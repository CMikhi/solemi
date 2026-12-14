import Image from "next/image";
import { SolemiLogo } from "@/components/brand/solemi-logo";

const navItems = [
  { label: "Services", href: "#services", hasMenu: true },
  { label: "AI Transformations", href: "#ai-transformations" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq", hasMenu: true },
];

/** Top bar over the hero. Figma: main-logo, nav-options (104:574), "Contact Us" (104:586). */
export function SiteHeader() {
  return (
    <header className="mx-auto w-full max-w-[1454px] px-6 pt-[31px] lg:pl-[92px] lg:pr-[84px]">
      <div className="relative flex h-6 items-center justify-between">
        <SolemiLogo />

        <nav
          aria-label="Main"
          className="absolute left-1/2 top-0 hidden h-6 w-[618px] -translate-x-1/2 items-center justify-between lg:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-0.5 text-body text-mist transition-opacity hover:opacity-80"
            >
              {item.hasMenu && (
                <Image src="/landing/chevron-down.svg" alt="" width={24} height={24} />
              )}
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="text-body text-mist transition-opacity hover:opacity-80">
          Contact Us
        </a>
      </div>
    </header>
  );
}
