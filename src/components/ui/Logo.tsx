import Link from "next/link";

type LogoProps = {
  className?: string;
};

/**
 * TODO: replace this placeholder mark with the real ST monogram SVG
 * (navy primary, amber accent detail) once the asset is exported.
 */
export default function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 ${className}`}
      aria-label="SolutionTee home"
    >
      <span
        className="flex h-9 w-9 items-center justify-center rounded-md bg-navy text-white font-heading font-bold text-base"
        aria-hidden="true"
      >
        S<span className="text-amber">T</span>
      </span>
      <span className="font-heading font-semibold text-lg text-navy">
        Solution<span className="text-blue">Tee</span>
      </span>
    </Link>
  );
}
