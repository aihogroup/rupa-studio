import Image from "next/image";
import { Roboto_Flex } from "next/font/google";
import { Boxes, Clock3, MapPinned, ShieldCheck } from "lucide-react";
import { RateCalculator } from "./rate-calculator";
import { Tracker } from "./tracker";
import s from "./styles.module.css";

const font = Roboto_Flex({ subsets: ["latin"], weight: "variable", axes: ["wdth"], display: "swap" });

const perks = [
  { icon: Clock3, title: "Jemput 60 menit", body: "Kurir datang dalam satu jam di 42 kota." },
  { icon: ShieldCheck, title: "Asuransi otomatis", body: "Nilai barang hingga Rp5 juta tanpa biaya tambahan." },
  { icon: MapPinned, title: "Lacak per menit", body: "Posisi armada diperbarui setiap 60 detik." },
  { icon: Boxes, title: "Gudang fulfilment", body: "Simpan stok, kami kemas dan kirim untuk Anda." },
];

/**
 * Material 3 Expressive: tonal surfaces generated from one seed color,
 * expressive shape scale (corners that morph on press), emphasized type,
 * state layers and springy motion.
 */
export default function KirimKilat() {
  return (
    <div className={`${s.root} ${font.className}`}>
      <header className={s.topBar}>
        <a href="#top" className={s.brand}>
          <span className={s.brandShape} aria-hidden /> Kirim Kilat
        </a>
        <nav aria-label="Navigasi Kirim Kilat">
          <ul className={s.navChips}>
            <li><a href="#lacak">Lacak</a></li>
            <li><a href="#ongkir">Ongkir</a></li>
            <li><a href="#layanan">Layanan</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="kk-hero">
          <div className={s.heroText}>
            <span className={s.assistChip}>Baru · Kilat Sameday di 12 kota</span>
            <h1 id="kk-hero">Paketmu sampai sebelum kopinya dingin.</h1>
            <p>Kirim dokumen dan paket ke 514 kota. Lacak secara langsung, bayar saat paket dijemput.</p>
            <div className={s.heroActions}>
              <a href="#ongkir" className={s.filledBtn}>Cek ongkir</a>
              <a href="#lacak" className={s.tonalBtn}>Lacak paket</a>
            </div>
          </div>
          <div className={s.heroMedia}>
            <div className={s.shapeCookie}>
              <Image src="/images/logistics/hero.png" alt="Kurir membawa paket kardus di jalan kota" fill priority sizes="(min-width: 960px) 460px, 80vw" className={s.cover} />
            </div>
            <div className={s.shapeBlob} aria-hidden />
          </div>
        </section>

        <section id="lacak" className={s.section} aria-labelledby="kk-track">
          <div className={s.twoCol}>
            <div>
              <h2 id="kk-track" className={s.headline}>Lacak paket</h2>
              <p className={s.body}>Masukkan nomor resi untuk melihat perjalanan paket dari titik jemput sampai diterima.</p>
              <Tracker />
            </div>
            <div id="ongkir">
              <h2 className={s.headline}>Cek ongkir</h2>
              <p className={s.body}>Harga final sama dengan estimasi — tanpa biaya tersembunyi.</p>
              <RateCalculator />
            </div>
          </div>
        </section>

        <section id="layanan" className={s.section} aria-labelledby="kk-perks">
          <h2 id="kk-perks" className={s.headline}>Kenapa Kirim Kilat</h2>
          <ul className={s.perkGrid}>
            {perks.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className={s.perkCard} data-shape={i % 4}>
                <span className={s.perkIcon} aria-hidden>
                  <Icon size={24} />
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
          <div className={s.mediaRow}>
            <div className={s.mediaCard}>
              <Image src="/images/logistics/warehouse.png" alt="Lorong gudang dengan rak tinggi berisi kardus" fill sizes="(min-width: 960px) 50vw, 92vw" className={s.cover} />
              <span className={s.mediaLabel}>Hub sortir otomatis · 40.000 paket/jam</span>
            </div>
            <div className={s.mediaCard}>
              <Image src="/images/logistics/van.png" alt="Kurir tersenyum menyerahkan dokumen dari jendela mobil van" fill sizes="(min-width: 960px) 50vw, 92vw" className={s.cover} />
              <span className={s.mediaLabel}>1.800 armada van & motor</span>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span>© Kirim Kilat Logistik</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
