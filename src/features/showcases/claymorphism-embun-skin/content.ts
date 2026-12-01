export type SkinType = "kering" | "berminyak" | "kombinasi" | "sensitif";
export type Concern = "jerawat" | "kusam" | "garis" | "kemerahan";

export interface Product {
  id: string;
  name: string;
  step: "Cleanser" | "Toner" | "Serum" | "Moisturizer" | "Sunscreen";
  note: string;
  price: number;
  /** Two clay colors for the CSS-rendered bottle. */
  tint: [string, string];
  shape: "tube" | "dropper" | "jar" | "pump";
}

export const products: Product[] = [
  { id: "busa", name: "Busa Embun", step: "Cleanser", note: "Asam amino, pH 5,5", price: 89_000, tint: ["#BFE7DF", "#7CC8BA"], shape: "pump" },
  { id: "tirta", name: "Tirta Toner", step: "Toner", note: "Air kelapa + PHA", price: 99_000, tint: ["#FFE3B8", "#F7BE6E"], shape: "tube" },
  { id: "cerah", name: "Serum Cerah 10%", step: "Serum", note: "Niacinamide + zinc", price: 149_000, tint: ["#FFD1E0", "#F49AB8"], shape: "dropper" },
  { id: "tenang", name: "Serum Tenang", step: "Serum", note: "Centella + panthenol", price: 139_000, tint: ["#D8F0C9", "#98CF7C"], shape: "dropper" },
  { id: "kenyal", name: "Serum Kenyal", step: "Serum", note: "Peptida + bakuchiol", price: 169_000, tint: ["#E3D8FF", "#A98BF0"], shape: "dropper" },
  { id: "awan", name: "Krim Awan", step: "Moisturizer", note: "Ceramide 3 jenis", price: 129_000, tint: ["#FFFFFF", "#E7DDF0"], shape: "jar" },
  { id: "gel", name: "Gel Embun", step: "Moisturizer", note: "Hyaluronic 5 bobot", price: 119_000, tint: ["#CDEBFF", "#86C3EE"], shape: "jar" },
  { id: "payung", name: "Payung SPF 50", step: "Sunscreen", note: "PA++++, tanpa whitecast", price: 109_000, tint: ["#FFF2A8", "#F3D24E"], shape: "tube" },
];

export const skinTypes: { id: SkinType; label: string; hint: string }[] = [
  { id: "kering", label: "Kering", hint: "Terasa ketarik setelah cuci muka" },
  { id: "berminyak", label: "Berminyak", hint: "Mengilap di siang hari" },
  { id: "kombinasi", label: "Kombinasi", hint: "Berminyak di zona T" },
  { id: "sensitif", label: "Sensitif", hint: "Mudah perih atau merah" },
];

export const concerns: { id: Concern; label: string }[] = [
  { id: "jerawat", label: "Jerawat & pori" },
  { id: "kusam", label: "Kusam & noda" },
  { id: "garis", label: "Garis halus" },
  { id: "kemerahan", label: "Kemerahan" },
];

/** Pure recommendation rules — easy to unit-test. */
export function recommend(type: SkinType, concern: Concern): Product[] {
  const by = (id: string) => products.find((p) => p.id === id)!;
  const serum = concern === "garis" ? "kenyal" : concern === "kemerahan" || type === "sensitif" ? "tenang" : "cerah";
  const moist = type === "berminyak" || type === "kombinasi" ? "gel" : "awan";
  const list = ["busa", serum, moist, "payung"];
  if (type !== "sensitif") list.splice(1, 0, "tirta");
  return list.map(by);
}

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
