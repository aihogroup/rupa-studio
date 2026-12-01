export const ticker = [
  { sym: "XAU", name: "Emas", price: "US$ 2.648/oz", chg: +0.84 },
  { sym: "NI", name: "Nikel", price: "US$ 16.120/t", chg: -1.12 },
  { sym: "COAL", name: "Batubara HBA", price: "US$ 118,4/t", chg: +0.36 },
  { sym: "CU", name: "Tembaga", price: "US$ 9.214/t", chg: +0.21 },
  { sym: "XAG", name: "Perak", price: "US$ 31,2/oz", chg: -0.47 },
];

export type Commodity = "emas" | "nikel" | "batubara";

/** 12-month production (deterministic demo data). */
export const series: Record<Commodity, { label: string; unit: string; data: number[] }> = {
  emas: { label: "Emas", unit: "koz", data: [21, 22, 24, 23, 26, 27, 29, 28, 31, 33, 32, 35] },
  nikel: { label: "Nikel", unit: "kt", data: [8, 9, 9, 10, 11, 10, 12, 13, 13, 14, 15, 16] },
  batubara: { label: "Batubara", unit: "Mt", data: [2.1, 2.3, 2.2, 2.4, 2.6, 2.5, 2.7, 2.6, 2.8, 2.9, 3.0, 3.1] },
};

export const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export const esg = [
  { label: "Lahan direklamasi", value: 78 },
  { label: "Energi terbarukan", value: 42 },
  { label: "Air didaur ulang", value: 91 },
];
