import { Hero } from "@/components/landing/hero";
import { HowWeHelp } from "@/components/landing/how-we-help";
import { OurWork } from "@/components/landing/our-work";
import { SiteHeader } from "@/components/landing/site-header";

/** Landing page. Figma: landing-page-main (104:527). */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <HowWeHelp />
        <OurWork />
      </main>
    </>
  );
}
