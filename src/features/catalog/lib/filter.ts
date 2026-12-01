import type { Project } from "../types";

export type SortKey = "featured" | "name" | "concept";

export interface CatalogQuery {
  q: string;
  sector: string; // "" = all
  sort: SortKey;
}

const normalize = (s: string) =>
  s.toLocaleLowerCase("id-ID").normalize("NFD").replace(/\p{Diacritic}/gu, "");

/** Pure, side-effect-free filter so it can be unit-tested in isolation. */
export function filterProjects(list: readonly Project[], { q, sector, sort }: CatalogQuery): Project[] {
  const terms = normalize(q).split(/\s+/).filter(Boolean);
  const result = list.filter((p) => {
    if (sector && p.sector !== sector) return false;
    if (!terms.length) return true;
    const hay = normalize([p.brand, p.concept, p.sectorLabel, p.summary, ...p.features].join(" "));
    return terms.every((t) => hay.includes(t));
  });

  const byText = (a: string, b: string) => a.localeCompare(b, "id-ID");
  switch (sort) {
    case "name":
      return result.sort((a, b) => byText(a.brand, b.brand));
    case "concept":
      return result.sort((a, b) => byText(a.concept, b.concept));
    default:
      return result.sort((a, b) => a.order - b.order);
  }
}

export const isSortKey = (v: string | null): v is SortKey => v === "featured" || v === "name" || v === "concept";
