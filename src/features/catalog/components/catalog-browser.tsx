"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SearchX } from "lucide-react";
import { dict } from "@/i18n/id";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { filterProjects, isSortKey, type CatalogQuery, type SortKey } from "../lib/filter";
import type { Project } from "../types";
import { ProjectCard } from "./project-card";

const t = dict.catalog;

/**
 * Search / filter / sort for the catalog. State is mirrored to the URL
 * (?q=&sektor=&urut=) so every filtered view is shareable (deep linking)
 * and survives a refresh (state preservation) — without a server round-trip.
 */
export function CatalogBrowser({
  projects,
  sectors,
}: {
  projects: Project[];
  sectors: { id: string; label: string }[];
}) {
  const params = useSearchParams();
  const [query, setQuery] = useState<CatalogQuery>(() => {
    const sort = params.get("urut");
    return {
      q: params.get("q") ?? "",
      sector: sectors.some((s) => s.id === params.get("sektor")) ? params.get("sektor")! : "",
      sort: isSortKey(sort) ? sort : "featured",
    };
  });

  // Keep typing responsive: filtering runs on the deferred value.
  const deferred = useDeferredValue(query);
  const results = useMemo(() => filterProjects(projects, deferred), [projects, deferred]);

  function update(patch: Partial<CatalogQuery>) {
    setQuery((prev) => {
      const next = { ...prev, ...patch };
      const url = new URL(window.location.href);
      const set = (k: string, v: string, def = "") => (v && v !== def ? url.searchParams.set(k, v) : url.searchParams.delete(k));
      set("q", next.q.trim());
      set("sektor", next.sector);
      set("urut", next.sort, "featured");
      window.history.replaceState(null, "", url);
      return next;
    });
  }

  const reset = () => update({ q: "", sector: "", sort: "featured" });

  return (
    <div className="flex flex-col gap-8">
      <div role="search" className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-1 flex-col gap-2">
          <label htmlFor="catalog-search" className="text-fluid-sm font-semibold">
            {t.searchLabel}
          </label>
          <div className="relative max-w-xl">
            <Search aria-hidden className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id="catalog-search"
              type="search"
              inputMode="search"
              autoComplete="off"
              enterKeyHint="search"
              maxLength={80}
              value={query.q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder={t.searchPlaceholder}
              className="min-h-12 w-full rounded-[var(--radius-pill)] border border-line bg-surface ps-12 pe-4 text-fluid-base shadow-1 placeholder:text-muted focus:border-primary"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="catalog-sort" className="text-fluid-sm font-semibold">
            {t.sortLabel}
          </label>
          <select
            id="catalog-sort"
            value={query.sort}
            onChange={(e) => update({ sort: e.target.value as SortKey })}
            className="min-h-12 rounded-[var(--radius-pill)] border border-line bg-surface px-4 text-fluid-sm shadow-1"
          >
            {(Object.keys(t.sort) as SortKey[]).map((k) => (
              <option key={k} value={k}>
                {t.sort[k]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-fluid-sm font-semibold">{t.filterLabel}</legend>
        {/* Horizontal scroll on phones keeps chips on one row */}
        <div className="-mx-[var(--gutter)] flex snap-x gap-2 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:thin] md:mx-0 md:flex-wrap md:px-0">
          {[{ id: "", label: t.all }, ...sectors].map((s) => {
            const active = query.sector === s.id;
            return (
              <label
                key={s.id || "all"}
                className={cn(
                  "inline-flex min-h-12 shrink-0 cursor-pointer snap-start items-center rounded-[var(--radius-pill)] border px-4 text-fluid-sm font-medium transition-colors",
                  "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--color-focus)]",
                  active ? "border-primary bg-primary text-on-primary" : "border-line bg-surface hover:bg-surface-muted",
                )}
              >
                <input
                  type="radio"
                  name="sector"
                  value={s.id}
                  checked={active}
                  onChange={() => update({ sector: s.id })}
                  className="sr-only"
                />
                {s.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <p aria-live="polite" className="text-fluid-sm text-muted">
        {t.resultCount(results.length)}
      </p>

      {results.length > 0 ? (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {results.map((p, i) => (
            <li key={p.slug} className={cn("flex", i === 0 && results.length > 2 && "md:col-span-2")}>
              <ProjectCard project={p} index={projects.indexOf(p)} priority={i < 2} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-[var(--radius-lg)] border border-dashed border-line p-12 text-center">
          <SearchX aria-hidden className="size-10 text-muted" />
          <div>
            <p className="font-display text-fluid-lg font-semibold">{t.emptyTitle}</p>
            <p className="text-fluid-sm text-muted">{t.emptyBody}</p>
          </div>
          <Button variant="secondary" onClick={reset}>
            {t.reset}
          </Button>
        </div>
      )}
    </div>
  );
}
