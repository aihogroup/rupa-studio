export type Category = "burger" | "sides" | "minuman";

export interface MenuItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  category: Category;
  tag?: string;
  color: string;
}

export const categories: { id: Category; label: string }[] = [
  { id: "burger", label: "Burger" },
  { id: "sides", label: "Pendamping" },
  { id: "minuman", label: "Minuman" },
];

export const menu: MenuItem[] = [
  { id: "b1", name: "Si Gendut", desc: "Double smash beef, keju cheddar leleh, saus rahasia.", price: 52000, category: "burger", tag: "TERLARIS", color: "#FFE14D" },
  { id: "b2", name: "Pedas Nampol", desc: "Ayam crispy, sambal matah, mayo jeruk limau.", price: 45000, category: "burger", tag: "PEDAS 🌶", color: "#FF5C8A" },
  { id: "b3", name: "Jamur Galau", desc: "Patty jamur portobello, keju swiss, bawang karamel.", price: 48000, category: "burger", color: "#3DDC97" },
  { id: "b4", name: "Rendang Smash", desc: "Smash beef bumbu rendang, acar kuning, kerupuk.", price: 58000, category: "burger", tag: "BARU", color: "#7CC4FF" },
  { id: "s1", name: "Kentang Kriwil", desc: "Curly fries bumbu balado.", price: 22000, category: "sides", color: "#FFE14D" },
  { id: "s2", name: "Onion Ring Raksasa", desc: "Bawang bombay tebal, saus keju.", price: 25000, category: "sides", color: "#FF5C8A" },
  { id: "s3", name: "Tahu Cabe Garam", desc: "Tahu crispy, cabe rawit, bawang putih goreng.", price: 18000, category: "sides", color: "#3DDC97" },
  { id: "d1", name: "Es Kopi Gula Aren", desc: "Espresso, susu segar, gula aren asli.", price: 24000, category: "minuman", color: "#C9A26B" },
  { id: "d2", name: "Soda Markisa", desc: "Markisa segar, soda, daun mint.", price: 20000, category: "minuman", tag: "SEGAR", color: "#FFB547" },
];

export const marquee = ["PROMO SELASA: BURGER KE-2 SETENGAH HARGA", "BUKA SAMPAI JAM 2 PAGI", "GRATIS ONGKIR < 3 KM", "DAGING SAPI LOKAL 100%"];

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
