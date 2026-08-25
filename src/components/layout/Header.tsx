"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import MegaMenu from "@/components/layout/MegaMenu";
import MobileNav from "@/components/layout/MobileNav";
import { educationMenu, technologyMenu, primaryNav } from "@/data/nav";

export default function Header() {
  const [openMenu, setOpenMenu] = useState<"education" | "technology" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate/10 bg-white/95 backdrop-blur-sm">
        <Container className="flex h-16 items-center justify-between">
          <Logo />

          <nav className="hidden lg:flex lg:items-center lg:gap-6" aria-label="Primary">
            <Link href="/" className="py-2 text-sm font-medium text-navy hover:text-blue">
              Home
            </Link>
            <MegaMenu
              label="Education"
              sections={educationMenu}
              isOpen={openMenu === "education"}
              onToggle={() => setOpenMenu(openMenu === "education" ? null : "education")}
              onClose={() => setOpenMenu(null)}
            />
            <MegaMenu
              label="Technology"
              sections={technologyMenu}
              isOpen={openMenu === "technology"}
              onToggle={() => setOpenMenu(openMenu === "technology" ? null : "technology")}
              onClose={() => setOpenMenu(null)}
            />
            {primaryNav.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-sm font-medium text-navy hover:text-blue"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <Link href="/login" className="text-sm font-medium text-navy hover:text-blue">
              Login
            </Link>
            <Button href="/get-started" variant="amber">
              Get started
            </Button>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md text-navy lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </Container>
      </header>

      {mobileOpen && <MobileNav onClose={() => setMobileOpen(false)} />}
    </>
  );
}
