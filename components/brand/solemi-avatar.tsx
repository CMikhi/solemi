import Image from "next/image";

/**
 * 40px round Solemi mark used as the sender avatar on email cards.
 * Figma: "Group 7" (e.g. 104:664). Layer order: circle, sun, then "S" on top.
 */
export function SolemiAvatar({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`relative block size-10 shrink-0 ${className}`}>
      <Image src="/brand/avatar-circle.svg" alt="" width={40} height={40} className="absolute inset-0" />
      <Image
        src="/brand/avatar-sun.svg"
        alt=""
        width={13.47}
        height={13.47}
        className="absolute left-[19.06px] top-[14.63px]"
      />
      <span className="absolute left-2 top-2 font-display text-logo text-mist">S</span>
    </span>
  );
}
