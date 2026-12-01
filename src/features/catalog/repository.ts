import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getSupabase } from "@/lib/supabase/server";
import { hasShowcase } from "@/features/showcases/registry";
import { projects as localProjects } from "./data/projects";
import type { Project } from "./types";

interface ProjectRow {
  slug: string;
  brand: string;
  concept: string;
  sector: Project["sector"];
  sector_label: string;
  summary: string;
  features: string[];
  palette: string[];
  cover: string;
  cover_alt: string;
  sort_order: number;
}

const fromRow = (r: ProjectRow): Project => ({
  slug: r.slug,
  brand: r.brand,
  concept: r.concept,
  sector: r.sector,
  sectorLabel: r.sector_label,
  summary: r.summary,
  features: r.features ?? [],
  palette: r.palette ?? [],
  cover: r.cover,
  coverAlt: r.cover_alt,
  order: r.sort_order,
});

/**
 * Catalog projects. Reads published rows from Supabase (cached for hours)
 * and falls back to the bundled list if Supabase is unavailable.
 * Only projects with an implemented showcase are returned.
 */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  const supabase = getSupabase();
  let list = localProjects;

  if (supabase) {
    const { data, error } = await supabase
      .from("projects")
      .select("slug,brand,concept,sector,sector_label,summary,features,palette,cover,cover_alt,sort_order")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (!error && data && data.length > 0) list = (data as ProjectRow[]).map(fromRow);
    else if (error) console.error("[catalog] Supabase read failed, using local data:", error.message);
  }

  return list.filter((p) => hasShowcase(p.slug)).sort((a, b) => a.order - b.order);
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const list = await getProjects();
  return list.find((p) => p.slug === slug) ?? localProjects.find((p) => p.slug === slug);
}
