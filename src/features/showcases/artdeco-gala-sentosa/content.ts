export const venues = [
  { id: "ballroom", label: "Grand Ballroom", note: "Lampu kristal, 1.200 m²", base: 85_000_000 },
  { id: "garden", label: "Taman Kolonial", note: "Outdoor, gazebo marmer", base: 65_000_000 },
  { id: "rooftop", label: "Rooftop Sudirman", note: "Panorama kota, 400 m²", base: 75_000_000 },
] as const;
export type VenueId = (typeof venues)[number]["id"];

export const addons = [
  { id: "band", label: "Big band jazz 12 musisi", price: 28_000_000 },
  { id: "photo", label: "Foto & film sinematik", price: 22_000_000 },
  { id: "flower", label: "Instalasi bunga gantung", price: 18_000_000 },
  { id: "champagne", label: "Menara sampanye (non-alkohol)", price: 9_500_000 },
] as const;
export type AddonId = (typeof addons)[number]["id"];

export const PER_GUEST = 450_000;

/** Pure estimate: venue base + catering per guest + selected add-ons. */
export function estimate(venue: VenueId, guests: number, picked: AddonId[]) {
  const v = venues.find((x) => x.id === venue)!;
  const extras = addons.filter((a) => picked.includes(a.id)).reduce((sum, a) => sum + a.price, 0);
  return v.base + guests * PER_GUEST + extras;
}

export const stories = [
  { names: "Laras & Bima", venue: "Grand Ballroom", guests: 800, image: "/images/wedding/table.png", alt: "Meja bundar dengan rangkaian bunga merah muda dan peralatan makan perak" },
  { names: "Dewi & Arya", venue: "Taman Kolonial", guests: 350, image: "/images/wedding/setting.png", alt: "Meja panjang berhias bunga peach dengan kursi kayu" },
  { names: "Nadia & Rio", venue: "Rooftop Sudirman", guests: 220, image: "/images/wedding/candles.png", alt: "Meja resepsi dengan lilin tinggi dan gelas kristal" },
];

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
export const idrM = (v: number) => `Rp${(v / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
