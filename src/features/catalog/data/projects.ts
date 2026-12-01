import type { Project } from "../types";

/**
 * Local source of truth for the catalog. It doubles as the fallback when
 * Supabase is not configured and as the seed for `supabase/seed.sql`.
 */
export const projects: Project[] = [
  {
    slug: "neumorphism-klinik-seroja",
    brand: "Klinik Seroja",
    concept: "Neumorphism",
    sector: "kesehatan",
    sectorLabel: "Kesehatan",
    summary:
      "Klinik keluarga dengan antarmuka lembut ber-relief — tombol timbul, panel cekung, dan alur booking dokter yang menenangkan.",
    features: ["Booking dokter", "Jadwal praktik", "Telekonsultasi", "Rekam vital"],
    palette: ["#E6ECF3", "#2F7D79", "#F2A65A", "#3A4A5C"],
    cover: "/images/health/hero.png",
    coverAlt: "Dokter perempuan tersenyum dengan stetoskop di lorong klinik",
    order: 1,
  },
  {
    slug: "glassmorphism-lumina-finance",
    brand: "Lumina Finance",
    concept: "Glassmorphism (Liquid Glass)",
    sector: "keuangan",
    sectorLabel: "Keuangan",
    summary:
      "Aplikasi investasi & pembayaran digital dengan panel kaca cair, refleksi cahaya, dan kartu virtual yang bereaksi terhadap kursor.",
    features: ["Kartu virtual", "Portofolio investasi", "Kalkulator imbal hasil", "Keamanan biometrik"],
    palette: ["#0B1026", "#7C5CFF", "#22D3EE", "#F0ABFC"],
    cover: "/images/finance/hero.png",
    coverAlt: "Perempuan memegang ponsel dan kartu pembayaran di dekat jendela",
    order: 2,
  },
  {
    slug: "bento-orbit-labs",
    brand: "Orbit Labs",
    concept: "Bento Grid Layout",
    sector: "teknologi",
    sectorLabel: "Teknologi",
    summary:
      "Platform cloud & AI untuk developer, menampilkan banyak fitur sekaligus dalam grid bento yang rapi dan modular.",
    features: ["Deploy 1-klik", "Monitoring real-time", "Integrasi API", "Tim kolaboratif"],
    palette: ["#F5F5F4", "#111827", "#6366F1", "#10B981"],
    cover: "/images/tech/hero.png",
    coverAlt: "Tim bekerja bersama dengan laptop di meja putih, tampak dari atas",
    order: 3,
  },
  {
    slug: "neobrutalism-bakar-bareng",
    brand: "Bakar Bareng",
    concept: "Neo-Brutalism",
    sector: "restoran",
    sectorLabel: "Restoran",
    summary:
      "Burger & grill street-food dengan garis tebal, bayangan keras, warna mencolok, dan menu interaktif yang playful.",
    features: ["Menu interaktif", "Keranjang pesanan", "Promo harian", "Reservasi meja"],
    palette: ["#FFE14D", "#FF5C8A", "#111111", "#3DDC97"],
    cover: "/images/restaurant/hero.png",
    coverAlt: "Dua burger keju besar dengan kentang goreng di atas papan kayu",
    order: 4,
  },
  {
    slug: "minimalism-ruang-tumbuh",
    brand: "Ruang Tumbuh",
    concept: "Minimalism & Flat Design 2.0",
    sector: "pendidikan",
    sectorLabel: "Pendidikan",
    summary:
      "Platform kursus online yang fokus pada konten: tipografi lega, satu warna aksen, ikon datar, dan navigasi tanpa distraksi.",
    features: ["Katalog kursus", "Progres belajar", "Sertifikat", "Mentor"],
    palette: ["#FFFFFF", "#111827", "#2563EB", "#F3F4F6"],
    cover: "/images/education/hero.png",
    coverAlt: "Tiga mahasiswa belajar bersama dengan laptop di kampus",
    order: 5,
  },
  {
    slug: "skeuomorphism-tangan-nusa",
    brand: "Tangan Nusa",
    concept: "Skeuomorphism Modern",
    sector: "kerajinan",
    sectorLabel: "Kerajinan Tangan",
    summary:
      "Galeri kerajinan Nusantara dengan tekstur kertas, jahitan kulit, label kayu, dan tombol fisik yang terasa nyata.",
    features: ["Katalog produk", "Kisah pengrajin", "Pesanan custom", "Workshop"],
    palette: ["#F3E9D8", "#7A4B2A", "#2F4A3A", "#C9A26B"],
    cover: "/images/craft/hero.png",
    coverAlt: "Tangan pengrajin membentuk gerabah tanah liat di atas roda putar",
    order: 6,
  },
  {
    slug: "oled-merapi-mineral",
    brand: "Merapi Mineral",
    concept: "Dark Mode & OLED Native",
    sector: "tambang",
    sectorLabel: "Tambang Komoditas",
    summary:
      "Perusahaan tambang emas & nikel dengan latar hitam murni, aksen emas, ticker harga komoditas, dan data operasional.",
    features: ["Harga komoditas", "Laporan ESG", "Peta konsesi", "Relasi investor"],
    palette: ["#000000", "#D4A537", "#1F1F1F", "#E5E5E5"],
    cover: "/images/mining/hero.png",
    coverAlt: "Tambang terbuka bertingkat dilihat dari atas",
    order: 7,
  },
  {
    slug: "adaptive-forja-industri",
    brand: "Forja Industri",
    concept: "Adaptive & Generative UI (AI-Driven)",
    sector: "manufaktur",
    sectorLabel: "Manufaktur",
    summary:
      "Pabrik pintar yang tampilannya beradaptasi dengan peran pengunjung — direktur, operator, atau pembeli — lengkap dengan insight AI.",
    features: ["UI berbasis peran", "Insight AI", "Dashboard produksi", "Permintaan penawaran"],
    palette: ["#F8FAFC", "#0F172A", "#F97316", "#0EA5E9"],
    cover: "/images/manufacturing/hero.png",
    coverAlt: "Lengan robot industri putih di area produksi",
    order: 8,
  },
];

export const sectors = Array.from(
  new Map(projects.map((p) => [p.sector, p.sectorLabel])).entries(),
).map(([id, label]) => ({ id, label }));
