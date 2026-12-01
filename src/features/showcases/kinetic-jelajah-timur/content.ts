export interface Destination {
  id: string;
  word: string;
  region: string;
  days: number;
  price: number;
  image: string;
  alt: string;
  highlights: string[];
}

export const destinations: Destination[] = [
  {
    id: "rajaampat",
    word: "RAJA AMPAT",
    region: "Papua Barat Daya",
    days: 6,
    price: 18_900_000,
    image: "/images/travel/hero.png",
    alt: "Gugusan pulau karst hijau di laut biru Raja Ampat",
    highlights: ["Puncak Piaynemo saat matahari terbit", "Snorkeling bersama pari manta", "Menginap di homestay kampung Arborek"],
  },
  {
    id: "komodo",
    word: "KOMODO",
    region: "Nusa Tenggara Timur",
    days: 4,
    price: 9_750_000,
    image: "/images/travel/padar.png",
    alt: "Teluk berpasir dengan kapal-kapal kecil di Pulau Padar",
    highlights: ["Trekking Pulau Padar", "Pantai Pink & Taka Makassar", "Melihat komodo di habitat aslinya"],
  },
  {
    id: "pinisi",
    word: "PINISI",
    region: "Labuan Bajo — Flores",
    days: 3,
    price: 7_200_000,
    image: "/images/travel/boat.png",
    alt: "Kapal pinisi kayu bertiang dua berlabuh di laut tenang",
    highlights: ["Tidur di kabin kapal kayu", "Sunset di Pulau Kalong", "Makan malam di dek terbuka"],
  },
];

export const departures = [
  { date: "2027-01-10", dest: "Raja Ampat", seats: 4 },
  { date: "2027-01-24", dest: "Komodo", seats: 9 },
  { date: "2027-02-07", dest: "Pinisi", seats: 2 },
  { date: "2027-02-21", dest: "Raja Ampat", seats: 11 },
  { date: "2027-03-06", dest: "Komodo", seats: 0 },
];

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
