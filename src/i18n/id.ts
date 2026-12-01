/**
 * Indonesian UI dictionary for the catalog shell.
 * Add another locale by creating a file with the same shape (see `Dictionary`).
 */
export const id = {
  nav: {
    skip: "Lewati ke konten utama",
    catalog: "Katalog",
    process: "Proses",
    faq: "FAQ",
    order: "Pesan Website",
    themeToggle: "Ganti tema terang/gelap",
  },
  hero: {
    eyebrow: "Portofolio Desain Web",
    title: "Pilih gaya website Anda, kami wujudkan untuk bisnis Anda.",
    lead:
      "Delapan konsep desain modern, masing-masing diterapkan pada sektor bisnis berbeda. Buka demonya, rasakan interaksinya, lalu pesan versi Anda sendiri.",
    ctaPrimary: "Jelajahi Katalog",
    ctaSecondary: "Konsultasi Gratis",
    stats: [
      { value: "8", label: "Konsep desain" },
      { value: "8", label: "Sektor bisnis" },
      { value: "100%", label: "Responsif & aksesibel" },
    ],
  },
  catalog: {
    title: "Katalog Desain",
    lead: "Setiap kartu adalah website demo yang berfungsi penuh. Gunakan pencarian dan filter untuk menemukan yang paling cocok.",
    searchLabel: "Cari desain",
    searchPlaceholder: "Cari konsep, sektor, atau fitur…",
    filterLabel: "Filter sektor",
    all: "Semua",
    sortLabel: "Urutkan",
    sort: { featured: "Unggulan", name: "Nama (A–Z)", concept: "Konsep (A–Z)" },
    resultCount: (n: number) => `${n} desain ditemukan`,
    viewDemo: "Lihat Demo",
    order: "Pesan Desain Ini",
    palette: "Palet warna",
    emptyTitle: "Tidak ada desain yang cocok",
    emptyBody: "Coba kata kunci lain atau tampilkan semua sektor.",
    reset: "Reset filter",
  },
  process: {
    title: "Dari katalog ke website Anda",
    steps: [
      { title: "Pilih desain", body: "Buka demo, bandingkan gaya, dan pilih yang paling mencerminkan brand Anda." },
      { title: "Konsultasi", body: "Kami pelajari kebutuhan bisnis, konten, dan target pengguna Anda." },
      { title: "Desain & bangun", body: "Kami sesuaikan warna, konten, dan fitur dengan Next.js & Supabase." },
      { title: "Rilis", body: "Website dirilis di Vercel dengan domain Anda, cepat dan aman." },
    ],
  },
  faq: {
    title: "Pertanyaan yang sering diajukan",
    items: [
      { q: "Apakah desain bisa disesuaikan dengan brand saya?", a: "Ya. Setiap desain adalah titik awal — warna, tipografi, konten, dan fitur akan disesuaikan dengan identitas bisnis Anda." },
      { q: "Bisakah konsep desain dipakai untuk sektor lain?", a: "Bisa. Contohnya, gaya Glassmorphism dari demo keuangan juga cocok untuk startup teknologi atau agensi kreatif." },
      { q: "Teknologi apa yang digunakan?", a: "Next.js untuk frontend, Supabase untuk database & autentikasi, Vercel untuk hosting, dan GitHub untuk manajemen kode." },
      { q: "Berapa lama proses pengerjaan?", a: "Landing page umumnya 1–2 minggu, website multi-halaman 3–6 minggu tergantung kompleksitas." },
    ],
  },
  inquiry: {
    title: "Pesan Website Anda",
    lead: "Ceritakan kebutuhan Anda. Kami akan menghubungi dalam 1×24 jam kerja.",
    fields: {
      name: "Nama lengkap",
      email: "Email",
      phone: "Nomor WhatsApp",
      company: "Nama bisnis",
      design: "Desain yang diminati",
      designNone: "Belum yakin — bantu saya memilih",
      budget: "Perkiraan anggaran",
      message: "Ceritakan kebutuhan Anda",
    },
    hints: {
      phone: "Contoh: 081234567890",
      message: "Minimal 20 karakter. Draf tersimpan otomatis di perangkat ini.",
    },
    budgets: ["< Rp5 juta", "Rp5–15 juta", "Rp15–30 juta", "> Rp30 juta"],
    submit: "Kirim Permintaan",
    submitting: "Mengirim…",
    draftSaved: "Draf tersimpan",
    clearDraft: "Hapus draf",
    clearConfirm: "Hapus semua isian formulir? Tindakan ini bisa dibatalkan selama beberapa detik.",
    cleared: "Formulir dikosongkan",
    undo: "Batalkan",
    success: "Terima kasih! Permintaan Anda sudah kami terima.",
    successBody: "Tim kami akan menghubungi Anda segera.",
    sendAnother: "Kirim permintaan lain",
    error: "Permintaan gagal dikirim.",
    retry: "Coba lagi",
    offline: "Anda sedang offline. Draf tetap tersimpan dan bisa dikirim saat koneksi kembali.",
  },
  showcase: {
    back: "Katalog",
    order: "Pesan desain ini",
    concept: "Konsep",
  },
  footer: {
    rights: "Hak cipta dilindungi.",
    credits: "Foto: Pexels (lisensi bebas penggunaan komersial). Semua brand pada demo adalah fiktif.",
  },
  notFound: {
    title: "Halaman tidak ditemukan",
    body: "Desain yang Anda cari mungkin sudah dipindahkan.",
    back: "Kembali ke katalog",
  },
} as const;

export type Dictionary = typeof id;
export const dict: Dictionary = id;
