export type Level = "pemula" | "menengah" | "lanjut";

export const levels: { id: Level | "semua"; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "pemula", label: "Pemula" },
  { id: "menengah", label: "Menengah" },
  { id: "lanjut", label: "Lanjut" },
];

export const courses = [
  { id: "c1", title: "Dasar Desain UI", level: "pemula", lessons: 18, hours: 6, mentor: "Nadia Putri", color: "#DBEAFE", glyph: "◐" },
  { id: "c2", title: "Analisis Data dengan Python", level: "menengah", lessons: 32, hours: 14, mentor: "Rizky Ananda", color: "#DCFCE7", glyph: "▲" },
  { id: "c3", title: "Public Speaking Percaya Diri", level: "pemula", lessons: 12, hours: 4, mentor: "Sari Lestari", color: "#FEF3C7", glyph: "●" },
  { id: "c4", title: "Machine Learning Terapan", level: "lanjut", lessons: 40, hours: 22, mentor: "Bima Saputra", color: "#EDE9FE", glyph: "◆" },
  { id: "c5", title: "Akuntansi untuk UMKM", level: "menengah", lessons: 20, hours: 8, mentor: "Wulan Sari", color: "#FCE7F3", glyph: "■" },
  { id: "c6", title: "Bahasa Inggris Bisnis", level: "pemula", lessons: 24, hours: 10, mentor: "Andre Wijaya", color: "#E0F2FE", glyph: "✦" },
] as const satisfies ReadonlyArray<{ level: Level } & Record<string, unknown>>;

export const steps = [
  { n: "01", title: "Pilih jalur", body: "Tes singkat 3 menit merekomendasikan kursus sesuai tujuan Anda." },
  { n: "02", title: "Belajar sesuai ritme", body: "Video pendek 8–12 menit, bisa diunduh untuk belajar offline." },
  { n: "03", title: "Dapatkan sertifikat", body: "Proyek akhir dinilai mentor; sertifikat terverifikasi digital." },
];
