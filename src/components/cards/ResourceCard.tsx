import Link from "next/link";
import type { Resource } from "@/data/resources";

export default function ResourceCard({ title, description, href }: Resource) {
  return (
    <Link
      href={href}
      className="flex flex-col rounded-lg border border-slate/15 bg-white p-6 transition-colors hover:border-blue focus-visible:border-blue"
    >
      <svg
        className="h-6 w-6 text-blue"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        aria-hidden="true"
      >
        <path
          d="M12 3v13m0 0-4-4m4 4 4-4M5 21h14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <h3 className="mt-3 font-heading font-semibold text-base text-navy">{title}</h3>
      <p className="mt-2 text-sm text-slate">{description}</p>
    </Link>
  );
}
