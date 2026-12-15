import Image from "next/image";

const callout = "We put AI in place to fix them and train your team, side by side.";

/**
 * "Example of something we did". Figma: our-work (104:776).
 * From lg up: the 1454 × 913 collage, centered and clipped at the viewport edges.
 * Below lg: the same content stacked, without the decorative blocks.
 */
export function OurWork() {
  return (
    <section id="our-work" data-header-tone="light" className="relative overflow-hidden">
      {/* Desktop collage */}
      <div className="relative hidden h-[913px] lg:block">
        <div className="absolute left-1/2 top-0 h-[913px] w-[1454px] -translate-x-1/2">
          {/* Decorative blocks */}
          <div aria-hidden="true" data-header-tone="dark" className="absolute left-[-64px] top-[195px] h-[310px] w-[360px] rounded-tile bg-midnight/73" />
          <div aria-hidden="true" data-header-tone="dark" className="absolute left-[1161px] top-[328px] h-[371px] w-[534px] rounded-tile bg-midnight" />
          <div aria-hidden="true" data-header-tone="dark" className="absolute left-[1201px] top-[13px] h-[239px] w-[358px] rounded-tile bg-twilight" />

          {/* Feature card */}
          <div className="absolute left-[315px] top-[71px] h-[593px] w-[809px] rounded-tile bg-surface shadow-card-raised">
            <h2 className="ml-[47px] mt-[57px] w-[520px] text-title">Example of something we did:</h2>
          </div>

          <div aria-hidden="true" data-header-tone="dark" className="absolute left-[25px] top-[590px] h-[323px] w-[181px] rounded-tile bg-twilight" />

          {/* Callouts */}
          <p className="absolute left-[1044px] top-[128px] h-[165px] w-[356px] rounded-md border border-black/15 bg-surface pl-[45px] pt-[28px] text-lead shadow-card">
            <span className="block w-[264px]">{callout}</span>
          </p>
          <p className="absolute left-[93px] top-[525px] h-[165px] w-[309px] rounded-md border border-black/15 bg-surface pl-[22px] pt-[26px] text-lead shadow-card">
            <span className="block w-[264px]">{callout}</span>
          </p>

          {/* Connector lines from each callout into the card */}
          <div aria-hidden="true" className="absolute left-[406px] top-[477px] flex h-[75px] w-[98px] items-center justify-center">
            <div className="relative h-0 w-[123.406px] rotate-[-37.43deg]">
              <Image src="/landing/connector-left.svg" alt="" width={123.406} height={1} className="absolute -top-px left-0 h-px w-full max-w-none" />
            </div>
          </div>
          <div aria-hidden="true" className="absolute left-[979px] top-[192px] flex h-[60px] w-[66px] items-center justify-center">
            <div className="relative h-0 w-[89.196px] rotate-[137.73deg]">
              <Image src="/landing/connector-right.svg" alt="" width={89.196} height={1} className="absolute -top-px left-0 h-px w-full max-w-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Stacked layout for smaller screens */}
      <div className="space-y-6 px-6 pb-24 pt-8 lg:hidden">
        <div className="min-h-[320px] rounded-tile bg-surface p-8 shadow-card-raised">
          <h2 className="text-title">Example of something we did:</h2>
        </div>
        {[0, 1].map((i) => (
          <p key={i} className="rounded-md border border-black/15 bg-surface px-6 py-7 text-lead shadow-card">
            {callout}
          </p>
        ))}
      </div>
    </section>
  );
}
