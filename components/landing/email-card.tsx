import type { ReactNode } from "react";
import { SolemiAvatar } from "@/components/brand/solemi-avatar";
import { StepFold, StepItem } from "./how-we-help-scroll";

/**
 * One email in the "How we help refine" inbox (Figma "Group 8/10/11"), as a row of the
 * inbox's list. The header (avatar, subject, "To: You") always shows. The message body and
 * sign-off sit in a <StepFold>, so on pinnable screens the row opens only while its step is
 * active, and the other rows dim.
 */
export function EmailCard({
  subject,
  step,
  children,
}: {
  subject: string;
  step: number;
  children: ReactNode;
}) {
  return (
    <StepItem step={step} className="border-t border-mist/10 first:border-t-0">
      <article>
        <header className="flex items-center gap-4 px-6 py-4">
          <SolemiAvatar className="rounded-full ring-1 ring-mist/15 transition-opacity duration-500 pinnable:opacity-60 pinnable:group-data-open/step:opacity-100" />
          <div>
            <h4 className="text-body transition-colors duration-500 pinnable:text-mist/60 pinnable:group-data-open/step:text-mist">
              {subject}
            </h4>
            <p className="text-caption text-mist/50">To: You</p>
          </div>
        </header>
        <StepFold step={step}>
          {/* pl-20 lines the text up with the subject */}
          <div className="px-6 pb-6 text-body text-mist/80 sm:pl-20">
            <div className="max-w-[554px]">
              {children}
              <p className="mt-[2lh]">
                Sincerely,
                <br />
                The Solemi Team
              </p>
            </div>
          </div>
        </StepFold>
      </article>
    </StepItem>
  );
}
