import Image from "next/image";
import { EmailCard } from "./email-card";
import { sceneFrame } from "./hero";

function Divider() {
  return (
    <Image
      src="/landing/divider.svg"
      alt=""
      width={493}
      height={3}
      className="h-[3px] w-full max-w-[493px]"
    />
  );
}

/**
 * "How we help refine". Figma: about-us-section (104:528).
 * A midnight → twilight → haze backdrop shows only as a 13px strip above the canvas
 * sheet. The strip also shows the bottom of the hero sun.
 */
export function HowWeHelp() {
  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden bg-linear-to-b from-midnight via-twilight via-[41.827%] to-haze to-[98.558%]"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-midnight/33 to-haze to-[98.558%]" />

      {/* Rest of the hero sun, in the same scene frame as the hero, which sits directly above */}
      <div aria-hidden="true" className={`${sceneFrame} bottom-full -z-10`}>
        <Image
          src="/landing/about-sun.svg"
          alt=""
          width={170.707}
          height={309}
          className="absolute left-[49.87%] top-[80.726%] h-auto w-[11.741%] max-w-none"
        />
      </div>

      <div className="mt-[13px] bg-canvas px-6 pb-24 pt-16 lg:px-10 lg:pb-[179px] lg:pt-[107px]">
        <div className="mx-auto grid max-w-[1373px] overflow-hidden rounded-md lg:min-h-[614px] lg:grid-cols-[618fr_755fr]">
          {/* Left: steps */}
          <div className="bg-surface px-6 pb-12 pt-[47px] lg:pl-12 lg:pr-9">
            <h2 className="text-title">How we help refine</h2>

            <ol>
              <li className="mt-[38px]">
                <h3 className="text-subtitle">Day 1</h3>
                <p className="ml-[19px] mt-[30px] max-w-[481px] text-lead">
                  We sit down with you and your key people and find the biggest things holding
                  the business back.
                </p>
              </li>
              <li className="mt-[52px]">
                <Divider />
                <h3 className="mt-[29px] text-subtitle">The next few weeks</h3>
              </li>
              <li className="mt-[37px]">
                <Divider />
                <h3 className="mt-[20px] text-subtitle">After us</h3>
              </li>
            </ol>
          </div>

          {/* Right: inbox */}
          <div className="flex flex-col gap-2.5 bg-midnight px-6 py-[47px] lg:pl-[34px] lg:pr-[33px]">
            <EmailCard subject="How we work">
              <p>We always start with meeting the client:</p>
              <p className="mt-[1lh]">
                Hello! We are pleasured to meet you. When could we schedule a meeting to walk
                through your current system? This will allow us to determine the best ways to
                identify friction points within your workflow quickly!
              </p>
              <p className="mt-[2lh]">
                Sincerely,
                <br />
                The Solemi Team
              </p>
            </EmailCard>
            <EmailCard subject="The next few weeks" />
            <EmailCard subject="After us" />
          </div>
        </div>
      </div>
    </section>
  );
}
