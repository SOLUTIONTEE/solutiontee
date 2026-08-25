import Link from "next/link";
import type { PathwayFeature } from "@/data/pathways";

export default function PathwayCard({ title, description, href }: PathwayFeature) {
  return (
    <Link
      href={href}
      className="group block rounded-lg border border-slate/15 bg-white p-6 transition-colors hover:border-blue focus-visible:border-blue"
    >
      <h3 className="font-heading font-semibold text-lg text-navy">{title}</h3>
      <p className="mt-2 text-sm text-slate">{description}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue">
        Learn more
        <svg
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}
