export const pets = [
  { id: "anjing", label: "Anjing", emoji: "🐶" },
  { id: "kucing", label: "Kucing", emoji: "🐱" },
] as const;
export type PetId = (typeof pets)[number]["id"];

export const sizes = [
  { id: "kecil", label: "Kecil", hint: "< 5 kg", factor: 1 },
  { id: "sedang", label: "Sedang", hint: "5–15 kg", factor: 1.4 },
  { id: "besar", label: "Besar", hint: "> 15 kg", factor: 1.9 },
] as const;
export type SizeId = (typeof sizes)[number]["id"];

export const services = [
  { id: "mandi", label: "Mandi & blow dry", price: 75_000, minutes: 45, required: true },
  { id: "potong", label: "Potong & rapikan bulu", price: 90_000, minutes: 40 },
  { id: "kuku", label: "Potong kuku & bersihkan telinga", price: 35_000, minutes: 15 },
  { id: "kutu", label: "Perawatan anti kutu", price: 60_000, minutes: 20 },
  { id: "spa", label: "Spa aromaterapi", price: 85_000, minutes: 30 },
] as const;
export type ServiceId = (typeof services)[number]["id"];

/** Pure quote: services scaled by pet size; cats get a calm-room surcharge. */
export function groomingQuote(pet: PetId, size: SizeId, picked: ServiceId[]) {
  const f = sizes.find((x) => x.id === size)!.factor;
  const chosen = services.filter((x) => picked.includes(x.id));
  const base = chosen.reduce((sum, x) => sum + x.price, 0);
  const minutes = chosen.reduce((sum, x) => sum + x.minutes, 0);
  const catFee = pet === "kucing" ? 25_000 : 0;
  return { price: Math.round((base * f + catFee) / 1000) * 1000, minutes: Math.round(minutes * (0.8 + f * 0.2)) };
}

export const slots = ["09.00", "10.30", "13.00", "14.30", "16.00"];
export const takenSlots = ["10.30", "14.30"];

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
