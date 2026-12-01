export interface Produce {
  name: string;
  emoji: string;
  /** Months in season, 0 = Januari. */
  months: number[];
  origin: string;
}

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
export const MONTHS_LONG = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export const produce: Produce[] = [
  { name: "Bayam merah", emoji: "🥬", months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], origin: "Lembang" },
  { name: "Wortel", emoji: "🥕", months: [4, 5, 6, 7, 8, 9], origin: "Dieng" },
  { name: "Tomat cherry", emoji: "🍅", months: [5, 6, 7, 8, 9], origin: "Malang" },
  { name: "Jagung manis", emoji: "🌽", months: [1, 2, 3, 6, 7], origin: "Garut" },
  { name: "Kopi arabika", emoji: "☕", months: [4, 5, 6, 7, 8], origin: "Kintamani" },
  { name: "Mangga harum manis", emoji: "🥭", months: [8, 9, 10, 11], origin: "Probolinggo" },
  { name: "Rambutan", emoji: "🍒", months: [10, 11, 0, 1], origin: "Binjai" },
  { name: "Durian", emoji: "🍈", months: [10, 11, 0, 1, 2], origin: "Medan" },
  { name: "Beras merah", emoji: "🌾", months: [2, 3, 8, 9], origin: "Tabanan" },
  { name: "Cabai rawit", emoji: "🌶️", months: [3, 4, 5, 6, 7, 8], origin: "Brebes" },
  { name: "Alpukat mentega", emoji: "🥑", months: [0, 1, 2, 10, 11], origin: "Pasuruan" },
  { name: "Kangkung", emoji: "🌿", months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], origin: "Bogor" },
];

export const boxes = [
  { id: "kecil", label: "Kecil", serves: "1–2 orang", kg: 3, price: 95_000 },
  { id: "sedang", label: "Sedang", serves: "3–4 orang", kg: 6, price: 175_000 },
  { id: "keluarga", label: "Keluarga", serves: "5–6 orang", kg: 9, price: 245_000 },
] as const;

export type BoxId = (typeof boxes)[number]["id"];

export const inSeason = (month: number) => produce.filter((p) => p.months.includes(month));

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
