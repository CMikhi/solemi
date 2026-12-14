import type { ReactNode } from "react";
import { SolemiAvatar } from "@/components/brand/solemi-avatar";

/**
 * Inbox-style card from the about section (Figma "Group 8/10/11").
 * Collapsed when it has no children (71px tall); expanded cards show the message body.
 */
export function EmailCard({ subject, children }: { subject: string; children?: ReactNode }) {
  return (
    <article className="rounded-md border border-black/15 bg-surface pb-4 pl-[19px] pr-6 pt-[15px] shadow-card">
      <header className="flex gap-[18px]">
        <SolemiAvatar />
        <div className="pt-0.5">
          <h4 className="text-body">{subject}</h4>
          <p className="text-caption text-midnight/73">To: You</p>
        </div>
      </header>
      {children && (
        <div className="mb-[26px] mt-[30px] max-w-[612px] text-body sm:pl-[58px]">{children}</div>
      )}
    </article>
  );
}
