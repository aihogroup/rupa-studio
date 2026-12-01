export const buildingTypes = [
  { id: "rumah", label: "Rumah tinggal", areaPerFloor: 120, pricePerM2: 5_500_000, maxFloors: 3, w: 3, d: 3, color: ["#f4a259", "#d9822b", "#b86a1c"] },
  { id: "ruko", label: "Ruko", areaPerFloor: 80, pricePerM2: 4_800_000, maxFloors: 4, w: 2, d: 3.5, color: ["#8d99ae", "#6c7a93", "#525e75"] },
  { id: "gudang", label: "Gudang", areaPerFloor: 400, pricePerM2: 3_200_000, maxFloors: 2, w: 4.5, d: 3.5, color: ["#7fb069", "#5f8f4e", "#486f3b"] },
] as const;
export type BuildingId = (typeof buildingTypes)[number]["id"];

export const finishes = [
  { id: "standar", label: "Standar", factor: 1 },
  { id: "premium", label: "Premium", factor: 1.3 },
] as const;
export type FinishId = (typeof finishes)[number]["id"];

/** Pure estimate: area × rate × finish factor; duration grows with floors. */
export function estimateBuild(type: BuildingId, floors: number, finish: FinishId) {
  const t = buildingTypes.find((b) => b.id === type)!;
  const f = finishes.find((x) => x.id === finish)!.factor;
  const area = t.areaPerFloor * floors;
  return { area, cost: Math.round(area * t.pricePerM2 * f), months: Math.ceil(3 + floors * 2.5 * (f > 1 ? 1.2 : 1)) };
}

export const phases = [
  { n: 1, title: "Survei & desain", weeks: "2–4 minggu" },
  { n: 2, title: "Perizinan PBG", weeks: "3–6 minggu" },
  { n: 3, title: "Struktur & atap", weeks: "8–20 minggu" },
  { n: 4, title: "Finishing & serah terima", weeks: "4–10 minggu" },
];

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
export const idrShort = (v: number) =>
  v >= 1_000_000_000 ? `Rp${(v / 1_000_000_000).toLocaleString("id-ID", { maximumFractionDigits: 2 })} M` : `Rp${Math.round(v / 1_000_000).toLocaleString("id-ID")} jt`;
