import type { SVGProps } from "react";

/** Figma nav chevron (was public/landing/chevron-down.svg). Takes the text color. */
export function ChevronDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 9L12 15L18 9" />
    </svg>
  );
}
