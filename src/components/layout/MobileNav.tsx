"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { educationMenu, technologyMenu, primaryNav } from "@/data/nav";

type MobileNavProps = {
  onClose: () => void;
};

function MobileAccordion({
  label,
  sections,
}: {
  label: string;
  sections: typeof educationMenu;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-left font-heading text-lg font-medium text-white"
      >
        {label}
        <svg
          className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <path d="m5 7 5 6 5-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul className="pb-4 pl-2 space-y-3">
          {sections.flatMap((section) => section.links).map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="block text-white/80 hover:text-amber">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function MobileNav({ onClose }: MobileNavProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-navy lg:hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
        <span className="font-heading font-semibold text-lg text-white">Menu</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="flex h-10 w-10 items-center justify-center rounded-md text-white"
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-5">
        <Link
          href="/"
          onClick={onClose}
          className="block border-b border-white/10 py-4 font-heading text-lg font-medium text-white"
        >
          Home
        </Link>
        <MobileAccordion label="Education" sections={educationMenu} />
        <MobileAccordion label="Technology" sections={technologyMenu} />
        {primaryNav.slice(1).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="block border-b border-white/10 py-4 font-heading text-lg font-medium text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-3 px-5 py-6">
        <Button href="/login" variant="outline-white" className="w-full" onClick={onClose}>
          Login
        </Button>
        <Button href="/get-started" variant="amber" className="w-full" onClick={onClose}>
          Get started
        </Button>
      </div>
    </div>
  );
}
