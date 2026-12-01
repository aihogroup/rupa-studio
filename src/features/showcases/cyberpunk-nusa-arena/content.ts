export interface Team {
  id: string;
  name: string;
  tag: string;
  city: string;
  seed: number;
}

/** Fictional teams for the demo bracket. */
export const teams: Team[] = [
  { id: "garuda", name: "Garuda Void", tag: "GDV", city: "Jakarta", seed: 1 },
  { id: "kraken", name: "Kraken Selatan", tag: "KRS", city: "Makassar", seed: 4 },
  { id: "neon", name: "Neon Rimba", tag: "NRB", city: "Bandung", seed: 2 },
  { id: "petir", name: "Petir Merah", tag: "PTM", city: "Surabaya", seed: 3 },
];

export const schedule = [
  { day: "SAB 14 DES", time: "13.00", title: "Semifinal A", game: "Arena Strike" },
  { day: "SAB 14 DES", time: "17.00", title: "Semifinal B", game: "Arena Strike" },
  { day: "MIN 15 DES", time: "19.00", title: "Grand Final", game: "Arena Strike" },
];

export const booths = [
  { id: "solo", label: "Solo Pod", spec: "RTX-class GPU · 360 Hz", price: 35_000 },
  { id: "squad", label: "Squad Room", spec: "5 rig · kedap suara", price: 150_000 },
  { id: "stage", label: "Stage Rental", spec: "LED wall · caster desk", price: 2_500_000 },
];

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
