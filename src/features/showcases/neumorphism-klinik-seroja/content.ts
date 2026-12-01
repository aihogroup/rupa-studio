export const nav = [
  { href: "#layanan", label: "Layanan" },
  { href: "#booking", label: "Booking" },
  { href: "#dokter", label: "Dokter" },
  { href: "#kontak", label: "Kontak" },
];

export const services = [
  { icon: "Stethoscope", title: "Dokter Umum", body: "Pemeriksaan & konsultasi harian" },
  { icon: "HeartPulse", title: "Jantung", body: "EKG & kontrol tekanan darah" },
  { icon: "Baby", title: "Anak", body: "Imunisasi & tumbuh kembang" },
  { icon: "Smile", title: "Gigi", body: "Scaling, tambal, & ortodonti" },
  { icon: "Brain", title: "Psikologi", body: "Konseling individu & keluarga" },
  { icon: "Pill", title: "Apotek", body: "Resep diantar ke rumah" },
] as const;

export const polis = ["Umum", "Anak", "Gigi", "Jantung"] as const;
export const times = ["08.00", "09.30", "11.00", "13.30", "15.00", "16.30", "19.00"];
export const fullTimes = new Set(["09.30", "15.00"]);

export const doctors = [
  { name: "dr. Laras Pratiwi", role: "Dokter Umum", schedule: "Sen–Jum · 08.00–14.00", photo: "/images/health/consult.png", alt: "dr. Laras tersenyum saat konsultasi dengan pasien" },
  { name: "drg. Maya Anindita", role: "Dokter Gigi", schedule: "Sel, Kam, Sab · 10.00–17.00", photo: "/images/health/clinic.png", alt: "Ruang praktik gigi modern di Klinik Seroja" },
  { name: "Ns. Ayu Kartika", role: "Perawat Senior", schedule: "Setiap hari · 07.00–15.00", photo: "/images/health/nurse.png", alt: "Ns. Ayu tertawa mengenakan seragam perawat hijau" },
];

export const vitals = [
  { label: "Detak jantung", value: 72, unit: "bpm", percent: 0.72 },
  { label: "Saturasi O₂", value: 98, unit: "%", percent: 0.98 },
  { label: "Langkah", value: "6.4k", unit: "hari ini", percent: 0.64 },
];
