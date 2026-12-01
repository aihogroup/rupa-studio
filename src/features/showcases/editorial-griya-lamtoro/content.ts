export interface Unit {
  id: string;
  name: string;
  type: string;
  land: number;
  building: number;
  beds: number;
  price: number;
  image: string;
  alt: string;
}

export const units: Unit[] = [
  { id: "kenari", name: "Kenari", type: "Tipe 90", land: 120, building: 90, beds: 2, price: 1_650_000_000, image: "/images/property/interior.png", alt: "Ruang tamu bergaya modern dengan lantai marmer dan dinding kaca" },
  { id: "jati", name: "Jati", type: "Tipe 140", land: 160, building: 140, beds: 3, price: 2_450_000_000, image: "/images/property/stair.png", alt: "Tangga melingkar di ruang keluarga dua lantai yang terang" },
  { id: "trembesi", name: "Trembesi", type: "Tipe 220", land: 240, building: 220, beds: 4, price: 3_900_000_000, image: "/images/property/hero.png", alt: "Kolam renang biru di halaman yang dikelilingi tanaman tropis" },
];

/** Monthly annuity payment: P × r / (1 − (1 + r)^−n). Pure for testing. */
export function monthlyInstallment(principal: number, annualRate: number, years: number) {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (principal <= 0) return 0;
  return r === 0 ? principal / n : (principal * r) / (1 - Math.pow(1 + r, -n));
}

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
export const idrShort = (v: number) =>
  v >= 1_000_000_000 ? `Rp${(v / 1_000_000_000).toLocaleString("id-ID", { maximumFractionDigits: 2 })} M` : idr.format(v);
