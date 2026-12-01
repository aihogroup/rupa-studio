import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { dict } from "@/i18n/id";
import type { Project } from "../types";

/**
 * Catalog card. Uses a container query so the card switches between a
 * stacked and a side-by-side layout based on its own width, not the viewport.
 */
export function ProjectCard({ project, index, priority }: { project: Project; index: number; priority?: boolean }) {
  const demoHref = `/showcase/${project.slug}`;
  const titleId = `card-${project.slug}`;

  return (
    <article
      aria-labelledby={titleId}
      className="@container group relative w-full overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface shadow-1 transition-[box-shadow,transform] duration-[var(--dur-base)] ease-standard hover:-translate-y-1 hover:shadow-3 focus-within:shadow-3"
    >
      <div className="flex h-full flex-col @[640px]:flex-row">
        <Link
          href={demoHref}
          tabIndex={-1}
          aria-hidden
          className="relative block aspect-[16/10] overflow-hidden bg-surface-muted @[640px]:aspect-auto @[640px]:w-1/2"
        >
          <Image
            src={project.cover}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1240px) 600px, (min-width: 768px) 50vw, 100vw"
            quality={75}
            className="object-cover transition-transform duration-[var(--dur-slow)] ease-standard group-hover:scale-105"
          />
          <span className="absolute start-4 top-4 rounded-[var(--radius-pill)] bg-black/70 px-3 py-1 font-mono text-fluid-xs font-semibold text-white backdrop-blur">
            {String(index + 1).padStart(2, "0")}
          </span>
        </Link>

        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="primary">{project.concept}</Badge>
            <Badge>{project.sectorLabel}</Badge>
          </div>

          <div>
            <h3 id={titleId} className="font-display text-fluid-xl font-semibold leading-tight tracking-tight">
              <Link href={demoHref} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                {project.brand}
              </Link>
            </h3>
            <p className="mt-2 text-fluid-sm text-muted">{project.summary}</p>
          </div>

          <ul aria-label="Fitur utama" className="flex flex-wrap gap-2">
            {project.features.map((f) => (
              <li key={f} className="rounded-[var(--radius-sm)] border border-line px-2 py-1 text-fluid-xs text-muted">
                {f}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2" aria-label={dict.catalog.palette} role="img">
            {project.palette.map((c) => (
              <span key={c} className="size-6 rounded-full border border-line shadow-1" style={{ background: c }} title={c} />
            ))}
          </div>

          {/* Buttons sit above the stretched link (relative z-10) */}
          <div className="relative z-10 mt-auto flex flex-wrap gap-2 pt-2">
            <ButtonLink href={demoHref} iconEnd={<ArrowUpRight aria-hidden className="size-4" />}>
              {dict.catalog.viewDemo}
              <span className="sr-only"> {project.brand}</span>
            </ButtonLink>
            <ButtonLink
              href={`/pesan?desain=${project.slug}`}
              variant="secondary"
              iconStart={<ShoppingBag aria-hidden className="size-4" />}
            >
              {dict.catalog.order}
              <span className="sr-only"> ({project.concept})</span>
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div aria-hidden className="overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface">
      <div className="shimmer aspect-[16/10]" />
      <div className="flex flex-col gap-4 p-6">
        <div className="shimmer h-6 w-40 rounded-full" />
        <div className="shimmer h-8 w-3/4 rounded-[var(--radius-sm)]" />
        <div className="shimmer h-16 rounded-[var(--radius-sm)]" />
        <div className="shimmer h-12 w-1/2 rounded-full" />
      </div>
    </div>
  );
}
