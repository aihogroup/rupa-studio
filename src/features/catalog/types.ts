export type SectorId =
  | "kesehatan"
  | "keuangan"
  | "teknologi"
  | "restoran"
  | "pendidikan"
  | "kerajinan"
  | "tambang"
  | "manufaktur"
  | "kecantikan"
  | "hukum"
  | "fashion"
  | "properti"
  | "pertanian"
  | "otomotif"
  | "pariwisata"
  | "logistik"
  | "perhotelan"
  | "gaming"
  | "event"
  | "olahraga"
  | "musik"
  | "energi"
  | "konstruksi"
  | "kreatif"
  | "hewan";

export interface Project {
  /** URL slug — must match a key in the showcase registry. */
  slug: string;
  brand: string;
  concept: string;
  sector: SectorId;
  sectorLabel: string;
  summary: string;
  features: string[];
  palette: string[];
  cover: string;
  coverAlt: string;
  /** Lower number = shown first under "Unggulan" sort. */
  order: number;
}
