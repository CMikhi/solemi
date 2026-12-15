import type { SVGProps } from "react";

/** A tick in a circle. Takes the text color. */
export function CheckCircleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx={8} cy={8} r={6.25} />
      <path d="M5.5 8.25l1.75 1.6L10.5 6.4" />
    </svg>
  );
}
