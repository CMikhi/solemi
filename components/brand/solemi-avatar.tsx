import Image from "next/image";

/**
 * 40px round Solemi mark used as the sender avatar on emails.
 * Figma: "Group 7" (e.g. 104:664). Layer order: circle, sun, then "S" on top.
 *
 * `hairline` (default) draws the 15% black outline around the circle and the sun, as on the inbox
 * rows (Figma 207:633). The open email's avatar has none (Figma 207:616): pass `hairline={false}`.
 */
export function SolemiAvatar({
  hairline = true,
  className = "",
}: {
  hairline?: boolean;
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={`relative block size-10 shrink-0 ${className}`}>
      <Image
        src={hairline ? "/brand/avatar-circle.svg" : "/brand/avatar-circle-plain.svg"}
        alt=""
        width={40}
        height={40}
        className="absolute inset-0"
      />
      <Image
        src={hairline ? "/brand/avatar-sun.svg" : "/brand/avatar-sun-plain.svg"}
        alt=""
        width={13.47}
        height={13.47}
        className="absolute left-[19.06px] top-[14.63px]"
      />
      <span className="absolute left-2 top-2 font-display text-logo text-mist">S</span>
    </span>
  );
}
