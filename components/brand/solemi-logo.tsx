import Image from "next/image";
import Link from "next/link";

/**
 * Solemi wordmark: Merriweather Black "S", a sun standing in for the "o", then "lemi".
 * Figma: landing-page-main → main-logo (104:568). Box is 76.33 × 24.
 * Takes the text color: `mist` on dark backgrounds, `midnight` on light ones.
 */
export function SolemiLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Solemi home"
      className={`relative inline-block h-6 w-[76.33px] font-display text-logo ${className}`}
    >
      <span aria-hidden="true" className="absolute left-[24.33px] top-0 leading-6">
        lemi
      </span>
      <Image
        src="/brand/logo-sun-small.svg"
        alt=""
        width={13}
        height={13}
        className="absolute left-[11px] top-[8.09px]"
      />
      <span aria-hidden="true" className="absolute left-0 top-0 leading-6">
        S
      </span>
    </Link>
  );
}
