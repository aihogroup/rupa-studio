export type Category = "potret" | "fashion" | "studio";

export interface Work {
  id: string;
  title: string;
  category: Category;
  image: string;
  alt: string;
  client: string;
  year: number;
}

export const works: Work[] = [
  { id: "w1", title: "Di Balik Lensa", category: "studio", image: "/images/studio/hero.png", alt: "Fotografer memotret model di studio dengan lampu payung", client: "Majalah Rana", year: 2026 },
  { id: "w2", title: "Bayangan", category: "potret", image: "/images/studio/camera.png", alt: "Potret perempuan dengan cahaya samping yang dramatis", client: "Pameran Diam", year: 2025 },
  { id: "w3", title: "Diam yang Berbicara", category: "potret", image: "/images/studio/man.png", alt: "Potret pria bertopang dagu dalam gelap", client: "Kampanye Arsa", year: 2026 },
  { id: "w4", title: "Ruang Putih", category: "studio", image: "/images/studio/lights.png", alt: "Studio foto kosong dengan softbox, tripod, dan kursi tinggi", client: "Internal", year: 2024 },
  { id: "w5", title: "Kontras", category: "fashion", image: "/images/fashion/walk.png", alt: "Pria berjaket kulit berjalan di trotoar kota", client: "Label Kilau", year: 2025 },
  { id: "w6", title: "Garis Kota", category: "fashion", image: "/images/fashion/duo.png", alt: "Perempuan duduk di tembok dengan latar gedung tinggi", client: "Label Kilau", year: 2026 },
];

export const filters: { id: Category | "semua"; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "potret", label: "Potret" },
  { id: "fashion", label: "Fashion" },
  { id: "studio", label: "Studio" },
];

export const packages = [
  { name: "Potret", price: "Rp1,5 jt", detail: "1 jam · 15 foto edit" },
  { name: "Lookbook", price: "Rp7,5 jt", detail: "Setengah hari · 40 foto edit" },
  { name: "Kampanye", price: "Mulai Rp25 jt", detail: "Tim lengkap · art direction" },
];
