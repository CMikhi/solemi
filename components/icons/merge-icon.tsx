import type { SVGProps } from "react";

/** Two lines joining into one. Takes the text color. */
export function MergeIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M2 3.5h3.5L10 8h4M2 12.5h3.5L10 8" />
    </svg>
  );
}
