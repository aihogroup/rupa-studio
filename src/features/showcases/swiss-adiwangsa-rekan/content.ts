export interface Practice {
  id: string;
  no: string;
  title: string;
  summary: string;
  lead: string;
  /** Indicative hourly rate in IDR, used by the fee estimator. */
  rate: number;
  matters: string[];
}

export const practices: Practice[] = [
  {
    id: "korporasi",
    no: "01",
    title: "Korporasi & M&A",
    summary: "Pendirian usaha, restrukturisasi, uji tuntas, dan transaksi merger serta akuisisi lintas negara.",
    lead: "R. Adiwangsa",
    rate: 4_500_000,
    matters: ["Akuisisi pabrik senilai Rp1,2 T", "Holding 14 entitas grup ritel", "Uji tuntas 3 startup Seri B"],
  },
  {
    id: "sengketa",
    no: "02",
    title: "Litigasi & Arbitrase",
    summary: "Perkara perdata dan niaga di pengadilan, BANI, serta SIAC — dari somasi hingga eksekusi putusan.",
    lead: "M. Larasati",
    rate: 5_000_000,
    matters: ["Arbitrase konstruksi Rp380 M", "PKPU emiten properti", "Sengketa merek dagang F&B"],
  },
  {
    id: "ketenagakerjaan",
    no: "03",
    title: "Ketenagakerjaan",
    summary: "Perjanjian kerja, peraturan perusahaan, PHK, dan pendampingan perselisihan hubungan industrial.",
    lead: "D. Siregar",
    rate: 3_000_000,
    matters: ["PKB 6.000 pekerja manufaktur", "Program pensiun dini sukarela", "Audit kepatuhan 9 cabang"],
  },
  {
    id: "properti",
    no: "04",
    title: "Properti & Konstruksi",
    summary: "Akuisisi lahan, perizinan, kontrak FIDIC, dan pembiayaan proyek infrastruktur.",
    lead: "H. Wibisono",
    rate: 3_500_000,
    matters: ["Pengadaan lahan jalan tol 42 km", "Kontrak EPC pembangkit", "Strata title superblok"],
  },
  {
    id: "data",
    no: "05",
    title: "Data Pribadi & Teknologi",
    summary: "Kepatuhan UU PDP, kontrak SaaS, perlindungan kekayaan intelektual, dan regulasi fintech.",
    lead: "A. Rahmani",
    rate: 4_000_000,
    matters: ["Program kepatuhan PDP bank digital", "Lisensi perangkat lunak regional", "Izin PSE & sandbox OJK"],
  },
];

export const partners = [
  { name: "Rangga Adiwangsa", role: "Managing Partner", year: "1998", focus: "Korporasi" },
  { name: "Maya Larasati", role: "Senior Partner", year: "2004", focus: "Litigasi" },
  { name: "Dimas Siregar", role: "Partner", year: "2009", focus: "Ketenagakerjaan" },
  { name: "Ayu Rahmani", role: "Partner", year: "2013", focus: "Teknologi" },
];

export const publications = [
  { date: "2026-11", tag: "Analisis", title: "Lima kewajiban baru pengendali data setelah masa transisi UU PDP" },
  { date: "2026-10", tag: "Panduan", title: "Membaca klausul force majeure dalam kontrak konstruksi" },
  { date: "2026-09", tag: "Opini", title: "Arbitrase daring: efisiensi atau celah pembatalan putusan?" },
];

export const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
