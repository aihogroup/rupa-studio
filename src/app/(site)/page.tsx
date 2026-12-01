import { Suspense } from "react";
import Image from "next/image";
import { ArrowDown, MessageCircle, Plus } from "lucide-react";
import { dict } from "@/i18n/id";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { getProjects } from "@/features/catalog/repository";
import { CatalogBrowser } from "@/features/catalog/components/catalog-browser";
import { ProjectCardSkeleton } from "@/features/catalog/components/project-card";

export default async function CatalogPage() {
  const projects = await getProjects();
  const sectors = Array.from(new Map(projects.map((p) => [p.sector, p.sectorLabel]))).map(([id, label]) => ({ id, label }));

  return (
    <>
      <Hero
        covers={projects.slice(0, 4).map((p) => ({ src: p.cover, alt: p.coverAlt }))}
        concepts={projects.length}
        sectors={sectors.length}
      />

      <section id="katalog" aria-labelledby="katalog-title" className="container-page scroll-mt-24 pt-16">
        <header className="mb-8 max-w-2xl">
          <h2 id="katalog-title" className="font-display text-fluid-2xl font-semibold tracking-tight">
            {dict.catalog.title}
          </h2>
          <p className="mt-2 text-fluid-base text-muted">{dict.catalog.lead}</p>
        </header>
        <Suspense fallback={<CatalogFallback />}>
          <CatalogBrowser projects={projects} sectors={sectors} />
        </Suspense>
      </section>

      <Process />
      <Faq />
      <JsonLd count={projects.length} />
    </>
  );
}

function Hero({ covers, concepts, sectors }: { covers: { src: string; alt: string }[]; concepts: number; sectors: number }) {
  const h = dict.hero;
  const stats = [
    { value: String(concepts), label: h.statLabels.concepts },
    { value: String(sectors), label: h.statLabels.sectors },
    { value: "100%", label: h.statLabels.quality },
  ];
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* decorative gradient field */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_10%,color-mix(in_oklab,var(--color-primary)_18%,transparent),transparent),radial-gradient(40%_40%_at_10%_80%,color-mix(in_oklab,var(--color-accent)_16%,transparent),transparent)]"
      />
      <div className="container-page grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col gap-6 motion-safe:animate-[rise_var(--dur-slow)_var(--ease-standard)]">
          <p className="w-fit rounded-[var(--radius-pill)] border border-line bg-surface px-4 py-1 text-fluid-xs font-semibold uppercase tracking-widest text-primary">
            {h.eyebrow}
          </p>
          <h1 id="hero-title" className="font-display text-fluid-3xl font-semibold leading-[1.05] tracking-tight text-balance">
            {h.title}
          </h1>
          <p className="max-w-[60ch] text-fluid-lg text-muted text-pretty">{h.lead}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#katalog" size="lg" iconEnd={<ArrowDown aria-hidden className="size-5" />}>
              {h.ctaPrimary}
            </ButtonLink>
            <ButtonLink href="/pesan" size="lg" variant="secondary" iconStart={<MessageCircle aria-hidden className="size-5" />}>
              {h.ctaSecondary}
            </ButtonLink>
          </div>
          <dl className="mt-4 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-fluid-xs text-muted">{s.label}</dt>
                <dd className="font-display text-fluid-2xl font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Collage of real showcase covers */}
        <div aria-hidden className="relative grid aspect-square grid-cols-2 grid-rows-2 gap-4 max-lg:hidden">
          {covers.map((c, i) => (
            <div
              key={c.src}
              className="relative overflow-hidden rounded-[var(--radius-lg)] border border-line shadow-2 odd:translate-y-6"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <Image src={c.src} alt="" fill sizes="300px" priority={i < 2} className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CatalogFallback() {
  return (
    <div role="status" aria-label="Memuat katalog" className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {Array.from({ length: 4 }, (_, i) => (
        <ProjectCardSkeleton key={i} />
      ))}
    </div>
  );
}

function Process() {
  return (
    <section id="proses" aria-labelledby="proses-title" className="container-page scroll-mt-24 pt-24">
      <h2 id="proses-title" className="max-w-2xl font-display text-fluid-2xl font-semibold tracking-tight">
        {dict.process.title}
      </h2>
      <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dict.process.steps.map((s, i) => (
          <li key={s.title} className="rounded-[var(--radius-lg)] border border-line bg-surface p-6 shadow-1">
            <span aria-hidden className="font-display text-fluid-2xl font-semibold text-primary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-fluid-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-fluid-sm text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="container-page scroll-mt-24 pt-24">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 id="faq-title" className="font-display text-fluid-2xl font-semibold tracking-tight">
            {dict.faq.title}
          </h2>
          <ButtonLink href="/pesan" className="mt-6">
            {dict.nav.order}
          </ButtonLink>
        </div>
        <div className="divide-y divide-line rounded-[var(--radius-lg)] border border-line bg-surface">
          {dict.faq.items.map((f) => (
            <details key={f.q} className="group p-2">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-[var(--radius-sm)] px-4 font-semibold hover:bg-surface-muted [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus aria-hidden className="size-5 shrink-0 transition-transform duration-[var(--dur-base)] group-open:rotate-45" />
              </summary>
              <p className="px-4 pb-4 text-fluid-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Structured data for search engines. */
function JsonLd({ count }: { count: number }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    inLanguage: siteConfig.locale,
    numberOfItems: count,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
