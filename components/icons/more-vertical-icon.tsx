import type { SVGProps } from "react";

/** Three stacked dots (a "more" menu). Takes the text color. */
export function MoreVerticalIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx={8} cy={3.5} r={1.25} />
      <circle cx={8} cy={8} r={1.25} />
      <circle cx={8} cy={12.5} r={1.25} />
    </svg>
  );
}
