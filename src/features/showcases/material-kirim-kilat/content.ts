export const cities = ["Jakarta", "Bandung", "Semarang", "Surabaya", "Denpasar", "Medan", "Makassar"] as const;
export type City = (typeof cities)[number];

/** Zone index per city — distance proxy for the rate table. */
const zone: Record<City, number> = { Jakarta: 0, Bandung: 0, Semarang: 1, Surabaya: 1, Denpasar: 2, Medan: 3, Makassar: 3 };

export const services = [
  { id: "hemat", label: "Hemat", days: [3, 5], base: 9_000, perKg: 6_000 },
  { id: "reguler", label: "Reguler", days: [2, 3], base: 12_000, perKg: 8_500 },
  { id: "kilat", label: "Kilat", days: [1, 1], base: 22_000, perKg: 14_000 },
] as const;
export type ServiceId = (typeof services)[number]["id"];

/** Pure shipping-rate formula: base + per-kg × zone distance multiplier. */
export function shippingCost(from: City, to: City, kg: number, service: ServiceId) {
  const s = services.find((x) => x.id === service)!;
  const distance = Math.abs(zone[from] - zone[to]) + (from === to ? 0 : 1);
  const multiplier = 1 + distance * 0.45;
  const billable = Math.max(1, Math.ceil(kg));
  return Math.round(((s.base + s.perKg * billable) * multiplier) / 500) * 500;
}

export interface TrackingEvent {
  time: string;
  label: string;
  place: string;
}

/** Demo shipments — any other number shows a "not found" state. */
export const shipments: Record<string, { status: "transit" | "delivered"; to: string; events: TrackingEvent[] }> = {
  KK2026120101: {
    status: "transit",
    to: "Surabaya",
    events: [
      { time: "1 Des · 08.12", label: "Paket dijemput kurir", place: "Jakarta Selatan" },
      { time: "1 Des · 13.40", label: "Tiba di hub sortir", place: "Cakung, Jakarta" },
      { time: "1 Des · 22.05", label: "Berangkat menuju kota tujuan", place: "Linehaul Tol Trans-Jawa" },
      { time: "2 Des · 09.30", label: "Tiba di hub tujuan", place: "Rungkut, Surabaya" },
    ],
  },
  KK2026113007: {
    status: "delivered",
    to: "Bandung",
    events: [
      { time: "30 Nov · 10.02", label: "Paket dijemput kurir", place: "Tangerang" },
      { time: "30 Nov · 16.45", label: "Tiba di hub sortir", place: "Cikarang" },
      { time: "1 Des · 07.20", label: "Dibawa kurir ke alamat", place: "Bandung" },
      { time: "1 Des · 11.48", label: "Diterima oleh Bu Sari", place: "Coblong, Bandung" },
    ],
  },
};

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
