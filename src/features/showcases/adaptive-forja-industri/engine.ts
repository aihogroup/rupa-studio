/**
 * Tiny "generative UI" engine. Free-text intent → UI schema (list of typed
 * blocks) → rendered by a block renderer. Runs fully client-side with
 * deterministic rules so the demo is fast, private and works offline; in
 * production the `generate()` step would call an LLM that returns the same
 * schema shape.
 */

export type Role = "direktur" | "operator" | "pembeli";

export type Block =
  | { type: "summary"; title: string; body: string }
  | { type: "metric"; label: string; value: string; hint?: string; tone?: "good" | "warn" | "neutral" }
  | { type: "timeline"; title: string; steps: { label: string; days: number }[] }
  | { type: "recommendation"; title: string; items: string[] }
  | { type: "action"; label: string; href: string };

const PRODUCTS = [
  { key: /bracket|braket/i, name: "Bracket baja", unitPrice: 18_500, line: "Line B · stamping", rate: 2_400 },
  { key: /baut|bolt|mur/i, name: "Baut & mur presisi", unitPrice: 2_100, line: "Line C · CNC thread", rate: 12_000 },
  { key: /gear|roda gigi/i, name: "Roda gigi", unitPrice: 64_000, line: "Line A · CNC 5-axis", rate: 600 },
  { key: /casing|housing|enclosure/i, name: "Casing aluminium", unitPrice: 92_000, line: "Line D · die casting", rate: 450 },
];

const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("id-ID");

function parseQty(text: string): number | null {
  const m = text.replace(/\./g, "").match(/(\d+(?:,\d+)?)\s*(rb|ribu|k|jt|juta)?/i);
  if (!m) return null;
  let n = parseFloat(m[1].replace(",", "."));
  const unit = m[2]?.toLowerCase();
  if (unit === "rb" || unit === "ribu" || unit === "k") n *= 1_000;
  if (unit === "jt" || unit === "juta") n *= 1_000_000;
  return Math.round(n);
}

export function generate(intent: string, role: Role): Block[] {
  const text = intent.trim().slice(0, 300);
  if (!text) return [];
  const product = PRODUCTS.find((p) => p.key.test(text));
  const qty = parseQty(text);

  if (!product) {
    return [
      { type: "summary", title: "Belum cukup informasi", body: "Sebutkan jenis komponen (mis. bracket, baut, roda gigi, casing) dan jumlahnya." },
      { type: "recommendation", title: "Coba contoh berikut", items: ["5.000 bracket baja galvanis", "20rb baut M8 stainless", "300 casing aluminium IP67"] },
    ];
  }

  const q = qty ?? 1_000;
  const discount = q >= 10_000 ? 0.12 : q >= 5_000 ? 0.08 : q >= 1_000 ? 0.04 : 0;
  const unit = product.unitPrice * (1 - discount);
  const prodDays = Math.max(2, Math.ceil(q / product.rate));
  const total = unit * q;

  const blocks: Block[] = [
    {
      type: "summary",
      title: `${num.format(q)} × ${product.name}`,
      body: `Dialokasikan ke ${product.line}. ${discount ? `Diskon volume ${Math.round(discount * 100)}% diterapkan.` : "Tambah volume ≥1.000 unit untuk diskon."}`,
    },
  ];

  // The same intent produces a different interface for each role.
  if (role === "pembeli") {
    blocks.push(
      { type: "metric", label: "Estimasi harga", value: idr.format(total), hint: `${idr.format(unit)} / unit`, tone: "neutral" },
      { type: "metric", label: "Siap kirim", value: `${prodDays + 5} hari`, hint: "termasuk QC & pengemasan", tone: "good" },
      { type: "timeline", title: "Jadwal pesanan", steps: [{ label: "Konfirmasi", days: 1 }, { label: "Produksi", days: prodDays }, { label: "QC", days: 2 }, { label: "Kirim", days: 2 }] },
      { type: "action", label: "Minta penawaran resmi", href: "#rfq" },
    );
  } else if (role === "operator") {
    blocks.push(
      { type: "metric", label: "Kapasitas line", value: `${num.format(product.rate)}/hari`, tone: "neutral" },
      { type: "metric", label: "Shift dibutuhkan", value: `${prodDays * 3}`, hint: `${prodDays} hari × 3 shift`, tone: prodDays > 10 ? "warn" : "good" },
      { type: "recommendation", title: "Checklist persiapan", items: ["Kalibrasi die & jig", "Cek stok bahan baku", "Jadwalkan preventive maintenance", "Siapkan sampling QC AQL 1.0"] },
    );
  } else {
    const margin = 0.22 - discount / 2;
    blocks.push(
      { type: "metric", label: "Nilai pesanan", value: idr.format(total), tone: "neutral" },
      { type: "metric", label: "Estimasi margin", value: `${Math.round(margin * 100)}%`, hint: idr.format(total * margin), tone: margin > 0.18 ? "good" : "warn" },
      { type: "metric", label: "Utilisasi line", value: `+${Math.min(40, Math.round(prodDays * 2.5))}%`, hint: "minggu berjalan", tone: prodDays > 12 ? "warn" : "good" },
      { type: "recommendation", title: "Insight AI", items: [prodDays > 10 ? "Pertimbangkan lembur atau split ke 2 line." : "Kapasitas aman; tidak perlu shift tambahan.", "Kunci harga bahan baku 30 hari ke depan."] },
    );
  }
  return blocks;
}

export const roleConfig: Record<
  Role,
  { label: string; headline: string; sub: string; cta: string; placeholder: string; order: ("metrics" | "gallery" | "capabilities")[]; density: "comfortable" | "compact" }
> = {
  direktur: {
    label: "Direktur",
    headline: "Visibilitas penuh atas produksi, margin, dan risiko.",
    sub: "Ringkasan KPI lintas pabrik, insight AI, dan proyeksi kapasitas — dalam satu layar.",
    cta: "Lihat laporan eksekutif",
    placeholder: "mis. 10rb bracket baja untuk klien otomotif",
    order: ["metrics", "capabilities", "gallery"],
    density: "comfortable",
  },
  operator: {
    label: "Operator",
    headline: "Jadwal shift, status mesin, dan checklist — tanpa ribet.",
    sub: "Tampilan padat dengan tombol besar, dirancang untuk tablet di lantai produksi.",
    cta: "Buka panel shift",
    placeholder: "mis. 20rb baut M8 hari ini",
    order: ["metrics", "gallery", "capabilities"],
    density: "compact",
  },
  pembeli: {
    label: "Pembeli",
    headline: "Komponen presisi, harga transparan, kirim tepat waktu.",
    sub: "Ketik kebutuhan Anda dan dapatkan estimasi harga & jadwal dalam hitungan detik.",
    cta: "Minta penawaran",
    placeholder: "mis. 5.000 bracket baja galvanis",
    order: ["capabilities", "gallery", "metrics"],
    density: "comfortable",
  },
};
