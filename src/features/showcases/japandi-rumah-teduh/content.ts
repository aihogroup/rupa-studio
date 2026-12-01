export const rooms = [
  {
    id: "kayu",
    name: "Kamar Kayu",
    kanji: "木",
    size: 32,
    guests: 2,
    price: 1_850_000,
    image: "/images/hotel/room.png",
    alt: "Kamar bergaya Bali dengan ranjang kayu, karpet, dan langit-langit anyaman",
    note: "Lantai jati, jendela ke sawah.",
  },
  {
    id: "batu",
    name: "Kamar Batu",
    kanji: "石",
    size: 40,
    guests: 2,
    price: 2_400_000,
    image: "/images/hotel/bed.png",
    alt: "Kamar minimalis putih dengan ranjang kayu rendah dan tanaman",
    note: "Bak mandi batu andesit, taman pribadi.",
  },
  {
    id: "air",
    name: "Vila Air",
    kanji: "水",
    size: 85,
    guests: 4,
    price: 4_900_000,
    image: "/images/hotel/pool.png",
    alt: "Kolam renang tanpa batas memantulkan langit dan pepohonan",
    note: "Kolam pribadi menghadap lembah Ayung.",
  },
] as const;

export type RoomId = (typeof rooms)[number]["id"];

export const rituals = [
  { time: "06.00", title: "Meditasi pagi", body: "Duduk diam di pavilion bambu, ditemani suara sungai." },
  { time: "08.00", title: "Sarapan musiman", body: "Bubur sumsum, buah kebun, teh serai hangat." },
  { time: "16.00", title: "Upacara teh", body: "Teh hijau Kintamani diseduh perlahan oleh tuan rumah." },
  { time: "19.00", title: "Mandi rempah", body: "Air hangat dengan daun pandan dan kayu manis." },
];

/** Pure stay total: nightly × nights, extra guest fee, breakfast, 10% tax + 11% service. */
export function stayTotal(price: number, nights: number, guests: number, base: number, breakfast: boolean) {
  const extra = Math.max(0, guests - base) * 350_000 * nights;
  const meals = breakfast ? 180_000 * guests * nights : 0;
  const subtotal = price * nights + extra + meals;
  return { subtotal, tax: Math.round(subtotal * 0.21), total: Math.round(subtotal * 1.21) };
}

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
