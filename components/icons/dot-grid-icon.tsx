import type { SVGProps } from "react";

/** 3 × 3 dots, before a section eyebrow. Takes the text color. */
export function DotGridIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true" {...props}>
      {[2, 6, 10].flatMap((y) => [2, 6, 10].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r={1} />))}
    </svg>
  );
}
