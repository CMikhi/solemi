import type { ReactNode } from "react";
import { SolemiAvatar } from "@/components/brand/solemi-avatar";
import { StepFold } from "./how-we-help-scroll";

/**
 * Inbox-style card from the about section (Figma "Group 8/10/11").
 * The header is always shown (71px card). The message body and sign-off sit in a <StepFold>,
 * so on pinnable screens the card opens to 299px only while its step is active.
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
    <article className="rounded-md border border-black/15 bg-surface shadow-card">
      <header className="flex h-[69px] gap-[18px] pl-[18px] pr-6 pt-[14px]">
        <SolemiAvatar />
        <div className="pt-0.5">
          <h4 className="text-body">{subject}</h4>
          <p className="text-caption text-midnight/73">To: You</p>
        </div>
      </header>
      <StepFold step={step}>
        <div className="pb-[41px] pl-[18px] pr-6 pt-[15px] text-body sm:pl-[76px] lg:min-h-[228px]">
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
  );
}
