import type { SVGProps } from "react";

/** A line going down, ending in an arrow. Takes the text color. */
export function TrendDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M2 4.5l4 4 3-2.5 5 5M10.5 11H14V7.5" />
    </svg>
  );
}
