import Link from "next/link";
import { siteConfig } from "@/config/site";
import { dict } from "@/i18n/id";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { ButtonLink } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";

const links = [
  { href: "/#katalog", label: dict.nav.catalog },
  { href: "/#proses", label: dict.nav.process },
  { href: "/#faq", label: dict.nav.faq },
];

/** Sticky, translucent header shared by catalog pages. */
export function SiteHeader() {
  return (
    <>
      <a href="#konten" className="sr-only-focusable rounded-[var(--radius-sm)] bg-primary px-4 py-3 font-semibold text-on-primary">
        {dict.nav.skip}
      </a>
      <header className="sticky top-0 z-50 border-b border-line/70 bg-[color-mix(in_oklab,var(--color-bg)_82%,transparent)] pt-[env(safe-area-inset-top)] backdrop-blur-md supports-[not(backdrop-filter:blur(1px))]:bg-bg">
        <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-4">
          <Link href="/" className="flex min-h-12 items-center gap-2 whitespace-nowrap font-display text-fluid-lg font-semibold tracking-tight">
            <LogoMark />
            {siteConfig.name}
          </Link>

          <nav aria-label="Navigasi utama" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-12 items-center rounded-[var(--radius-pill)] px-4 text-fluid-sm font-medium text-muted transition-colors hover:bg-surface-muted hover:text-fg"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle label={dict.nav.themeToggle} />
            <ButtonLink href="/pesan" className="max-sm:hidden">
              {dict.nav.order}
            </ButtonLink>
            <MobileNav links={links} orderLabel={dict.nav.order} />
          </div>
        </div>
      </header>
    </>
  );
}

function LogoMark() {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className="size-8">
      <rect width="32" height="32" rx="10" fill="var(--color-primary)" />
      <path d="M9 22V10h7a4 4 0 0 1 0 8h-7m7 0 6 4" fill="none" stroke="var(--color-primary-contrast)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
