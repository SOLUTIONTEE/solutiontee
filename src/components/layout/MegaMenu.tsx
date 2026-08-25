"use client";

import Link from "next/link";
import { useId } from "react";
import type { MegaMenuSection } from "@/data/nav";

type MegaMenuProps = {
  label: string;
  sections: MegaMenuSection[];
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export default function MegaMenu({
  label,
  sections,
  isOpen,
  onToggle,
  onClose,
}: MegaMenuProps) {
  const panelId = useId();

  return (
    <div
      className="relative"
      onMouseEnter={onToggle}
      onMouseLeave={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <button
        type="button"
        className="flex items-center gap-1 py-2 text-sm font-medium text-navy hover:text-blue"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
      >
        {label}
        <svg
          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <path d="m5 7 5 6 5-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div
          id={panelId}
          className="absolute left-1/2 top-full z-40 w-[560px] -translate-x-1/2 rounded-lg border border-slate/15 bg-white p-6"
        >
          <div className="grid grid-cols-2 gap-6">
            {sections.map((section) => (
              <div key={section.heading}>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate">
                  {section.heading}
                </p>
                <ul className="mt-3 space-y-3">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className="block rounded-md p-1 -m-1 hover:bg-neutral"
                      >
                        <span className="block font-medium text-sm text-navy">
                          {link.label}
                        </span>
                        <span className="block text-xs text-slate">
                          {link.description}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
