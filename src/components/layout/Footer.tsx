import Link from "next/link";
import Logo from "@/components/ui/Logo";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import { educationMenu, technologyMenu } from "@/data/nav";

const socialLinks = [
  { label: "Facebook", href: siteConfig.social.facebook },
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "Twitter / X", href: siteConfig.social.twitter },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "YouTube", href: siteConfig.social.youtube },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  const educationLinks = educationMenu.flatMap((s) => s.links).slice(0, 4);
  const technologyLinks = technologyMenu.flatMap((s) => s.links).slice(0, 4);

  return (
    <footer className="bg-navy text-white">
      <Container className="grid grid-cols-2 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-white/70">
            {siteConfig.legalName} helps learners succeed academically and
            build practical digital skills, from Ipaja, Alimosho, Lagos State.
          </p>
          <ul className="mt-6 flex flex-wrap gap-4">
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-amber"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-white/50">
            Education
          </p>
          <ul className="mt-4 space-y-3">
            {educationLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/80 hover:text-amber">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-white/50">
            Technology
          </p>
          <ul className="mt-4 space-y-3">
            {technologyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/80 hover:text-amber">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-white/50">
            Company
          </p>
          <ul className="mt-4 space-y-3">
            <li>
              <Link href="/about" className="text-sm text-white/80 hover:text-amber">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm text-white/80 hover:text-amber">
                Contact
              </Link>
            </li>
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/80 hover:text-amber">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <p>{siteConfig.location.addressLine}</p>
        </Container>
      </div>
    </footer>
  );
}
