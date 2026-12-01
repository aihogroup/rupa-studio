export type Category = "atasan" | "bawahan" | "aksesori";

export interface Item {
  id: string;
  name: string;
  category: Category;
  price: number;
  /** Gradient stops for the chrome "blob" product render. */
  chrome: [string, string, string];
  tag?: "BARU" | "HABIS" | "-30%";
  sizes: string[];
}

export const items: Item[] = [
  { id: "babytee", name: "Baby Tee Bintang", category: "atasan", price: 189_000, chrome: ["#FFB8F1", "#FF3DCB", "#7A0FFF"], tag: "BARU", sizes: ["XS", "S", "M"] },
  { id: "hoodie", name: "Hoodie Krom", category: "atasan", price: 459_000, chrome: ["#E8F0FF", "#9AA8C7", "#3B4766"], sizes: ["S", "M", "L", "XL"] },
  { id: "mesh", name: "Atasan Mesh Neon", category: "atasan", price: 229_000, chrome: ["#EFFFB8", "#B6FF3B", "#2B8A00"], tag: "-30%", sizes: ["S", "M"] },
  { id: "cargo", name: "Cargo Parasut", category: "bawahan", price: 389_000, chrome: ["#C9D2FF", "#5B5BFF", "#1A0C8F"], sizes: ["S", "M", "L"] },
  { id: "rok", name: "Rok Mini Metalik", category: "bawahan", price: 279_000, chrome: ["#FFFFFF", "#C7C7D9", "#6E6E8F"], tag: "HABIS", sizes: [] },
  { id: "flare", name: "Jeans Flare Low", category: "bawahan", price: 419_000, chrome: ["#BEE3FF", "#4FA8FF", "#0B3B8F"], sizes: ["26", "28", "30", "32"] },
  { id: "shades", name: "Kacamata Shield", category: "aksesori", price: 149_000, chrome: ["#FFD6F5", "#FF7AD9", "#29003D"], tag: "BARU", sizes: ["All"] },
  { id: "tas", name: "Tas Bahu Bubble", category: "aksesori", price: 259_000, chrome: ["#F3FFD1", "#D2FF5C", "#5B7A00"], sizes: ["All"] },
];

export const categories: { id: Category | "semua"; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "atasan", label: "Atasan" },
  { id: "bawahan", label: "Bawahan" },
  { id: "aksesori", label: "Aksesori" },
];

export const sizeChart = [
  ["XS", "78–82", "60–64", "84–88"],
  ["S", "82–86", "64–68", "88–92"],
  ["M", "86–92", "68–74", "92–98"],
  ["L", "92–98", "74–80", "98–104"],
  ["XL", "98–104", "80–86", "104–110"],
];

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
