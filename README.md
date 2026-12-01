# Rupa Studio — Katalog Desain Website

Platform katalog portofolio berisi **8 website demo yang berfungsi penuh**, masing-masing dengan konsep desain dan sektor bisnis berbeda. Calon klien bisa menjelajah, mencoba demo, lalu memesan desain serupa lewat formulir yang tersimpan di Supabase.

| # | Konsep | Sektor | Brand demo | Route |
|---|---|---|---|---|
| 1 | Neumorphism | Kesehatan | Klinik Seroja | `/showcase/neumorphism-klinik-seroja` |
| 2 | Glassmorphism (Liquid Glass) | Keuangan | Lumina Finance | `/showcase/glassmorphism-lumina-finance` |
| 3 | Bento Grid | Teknologi | Orbit Labs | `/showcase/bento-orbit-labs` |
| 4 | Neo-Brutalism | Restoran | Bakar Bareng | `/showcase/neobrutalism-bakar-bareng` |
| 5 | Minimalism & Flat 2.0 | Pendidikan | Ruang Tumbuh | `/showcase/minimalism-ruang-tumbuh` |
| 6 | Skeuomorphism Modern | Kerajinan Tangan | Tangan Nusa | `/showcase/skeuomorphism-tangan-nusa` |
| 7 | Dark Mode & OLED | Tambang Komoditas | Merapi Mineral | `/showcase/oled-merapi-mineral` |
| 8 | Adaptive & Generative UI | Manufaktur | Forja Industri | `/showcase/adaptive-forja-industri` |

Semua brand adalah fiktif. Foto dari [Pexels](https://www.pexels.com/license/) (bebas untuk penggunaan komersial) — daftar lengkap di `public/images/CREDITS.md`.

## Stack

- **Next.js 16** (App Router, Cache Components, Turbopack) + Tailwind CSS 4 untuk shell katalog, CSS Modules per showcase
- **Supabase** — tabel `projects` (katalog) & `inquiries` (pesanan klien) dengan Row Level Security
- **Vercel** — hosting & image optimization (AVIF/WebP dari master PNG)
- **GitHub** — source control, deploy otomatis ke Vercel

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local   # isi kredensial Supabase
npm run dev
```

Tanpa env Supabase, katalog tetap jalan memakai data lokal (`src/features/catalog/data/projects.ts`); hanya formulir pesanan yang menampilkan pesan pemeliharaan.

## Supabase

1. Jalankan `supabase/migrations/*.sql` lalu `supabase/seed.sql` (SQL editor atau `supabase db push`).
2. Setelah mengubah data katalog lokal, buat ulang seed: `node scripts/generate-seed.ts`.
3. Pesanan masuk dapat dilihat di **Table Editor → inquiries** (pengunjung hanya bisa *insert*, tidak bisa membaca).

## Struktur

```
src/
  app/                    routes (catalog shell di (site)/, demo di showcase/[slug])
  components/             UI atoms & layout bersama (button, badge, toast, header…)
  config/site.ts          konfigurasi brand/kontak (bisa via env)
  i18n/id.ts              semua teks UI katalog (siap multi-bahasa)
  features/
    catalog/              data, repository (Supabase + fallback), filter, kartu
    inquiry/              schema zod, server action, formulir
    showcases/<slug>/     satu folder = satu website demo (isolated)
    showcases/registry.ts daftar showcase (lazy import → code-split per demo)
  lib/                    supabase client, hooks (useLocalStorageState, dsb.)
scripts/                  fetch-images, optimize-images, generate-seed
supabase/                 migrations & seed
```

### Menambah desain baru

1. Buat folder `src/features/showcases/<slug>/index.tsx` (+ `styles.module.css`).
2. Daftarkan di `registry.ts`.
3. Tambahkan entri di `data/projects.ts`, lalu `node scripts/generate-seed.ts` dan jalankan seed.

### Gambar

`node scripts/fetch-images.mjs` mengunduh foto dari `scripts/images.txt` sebagai PNG 1920px, lalu `node scripts/optimize-images.mjs` mengompresinya tanpa kehilangan kualitas.
