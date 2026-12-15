import type { ReactNode } from "react";
import { SolemiAvatar } from "@/components/brand/solemi-avatar";

/**
 * The open email in the "How we help refine" reading pane. Figma: "Group 17" (207:613).
 * Sender row (avatar, "Solemi", "To: You"), then the message, lined up with the sender's name
 * from sm up, and the sign-off.
 */
export function EmailCard({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <article
      className={`rounded-md border border-black/15 bg-surface pb-10 shadow-card lg:min-h-[343px] ${className}`}
    >
      <header className="flex items-center gap-4.5 px-5 pt-5.5">
        <SolemiAvatar hairline={false} />
        <div>
          <p className="text-body">Solemi</p>
          <p className="text-caption text-midnight/73">To: You</p>
        </div>
      </header>
      <div className="mt-7 px-5 text-body sm:pl-19">
        <div className="max-w-[554px]">
          {children}
          <p className="mt-[2lh]">
            Sincerely,
            <br />
            The Solemi Team
          </p>
        </div>
      </div>
    </article>
  );
}
