/** Fictional records for the demo turntable. */
export const albums = [
  { id: "senja", title: "Senja di Braga", artist: "Orkes Kembang Kopi", year: 1976, genre: "Funk", label: ["#E36414", "#F6E7CB"], tracks: ["Jalan Braga", "Kopi Tubruk Groove", "Lampu Kota", "Pulang Malam"] },
  { id: "pantai", title: "Pantai Biru", artist: "Duo Pasir", year: 1974, genre: "Soul", label: ["#0F4C5C", "#F6E7CB"], tracks: ["Ombak Pertama", "Pasir Hangat", "Layar Jingga"] },
  { id: "dansa", title: "Dansa Bintang", artist: "Kelompok Diskotik", year: 1979, genre: "Disko", label: ["#9A031E", "#FBC531"], tracks: ["Lantai Berkilau", "Bola Cermin", "Sampai Pagi", "Ritme Kota", "Encore"] },
  { id: "hujan", title: "Lagu Hujan", artist: "Nita Rahayu", year: 1972, genre: "Folk", label: ["#5F0F40", "#F6E7CB"], tracks: ["Rintik", "Payung Merah", "Teras Rumah"] },
] as const;

export type AlbumId = (typeof albums)[number]["id"];

export const gigs = [
  { date: "Jum 13 Des", name: "Malam Funk Nusantara", price: "Rp85rb" },
  { date: "Sab 21 Des", name: "Listening Party: Rilisan Ulang 1976", price: "Gratis" },
  { date: "Sab 28 Des", name: "Disko Akhir Tahun", price: "Rp120rb" },
];
