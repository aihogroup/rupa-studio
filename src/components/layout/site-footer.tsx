import { siteConfig } from "@/config/site";
import { dict } from "@/i18n/id";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line pb-[max(32px,env(safe-area-inset-bottom))] pt-12">
      <div className="container-page flex flex-col gap-4 text-fluid-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          <span className="font-semibold text-fg">{siteConfig.name}</span> — {siteConfig.tagline}.{" "}
          {dict.footer.rights}
        </p>
        <p className="max-w-prose">{dict.footer.credits}</p>
        <ul aria-label="Teknologi" className="flex flex-wrap gap-2">
          {siteConfig.techStack.map((t) => (
            <li key={t} className="rounded-[var(--radius-pill)] border border-line px-3 py-1 text-fluid-xs">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
