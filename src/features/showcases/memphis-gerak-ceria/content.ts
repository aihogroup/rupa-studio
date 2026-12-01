export const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] as const;
export const daysLong = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

export interface FitClass {
  id: string;
  day: number;
  time: string;
  name: string;
  coach: string;
  level: "Pemula" | "Semua" | "Lanjut";
  capacity: number;
  booked: number;
  color: "pink" | "blue" | "yellow" | "mint";
}

const base: Omit<FitClass, "id" | "day">[] = [
  { time: "06.30", name: "Zumba Pagi", coach: "Kak Rina", level: "Semua", capacity: 24, booked: 19, color: "pink" },
  { time: "08.00", name: "Pilates Mat", coach: "Kak Dimas", level: "Pemula", capacity: 14, booked: 13, color: "mint" },
  { time: "17.30", name: "HIIT 30", coach: "Kak Bayu", level: "Lanjut", capacity: 20, booked: 20, color: "yellow" },
  { time: "19.00", name: "Body Combat", coach: "Kak Sari", level: "Semua", capacity: 22, booked: 11, color: "blue" },
];

/** Deterministic weekly schedule (no randomness → static prerender). */
export const classes: FitClass[] = days.flatMap((_, day) =>
  base
    .filter((_, i) => (day >= 5 ? i !== 2 : true))
    .map((c, i) => ({ ...c, id: `${day}-${i}`, day, booked: Math.max(0, c.booked - ((day * 3 + i) % 6)) })),
);

export const plans = [
  { name: "Coba Dulu", price: "Rp79rb", per: "1 kelas", perks: ["Semua kelas", "Handuk gratis"] },
  { name: "Ceria", price: "Rp449rb", per: "/bulan", perks: ["12 kelas", "Loker pribadi", "1 sesi PT"], featured: true },
  { name: "Bebas Gerak", price: "Rp699rb", per: "/bulan", perks: ["Kelas tanpa batas", "Ajak 1 teman/bulan", "Cek komposisi tubuh"] },
];
