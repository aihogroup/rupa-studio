import Image from "next/image";
import { Figtree, Young_Serif } from "next/font/google";
import { Droplet, Leaf, Sprout, Truck } from "lucide-react";
import { HarvestBox } from "./harvest-box";
import s from "./styles.module.css";

const display = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--tl-display", display: "swap" });
const body = Figtree({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--tl-body", display: "swap" });

function Wave({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden className={`${s.wave} ${className ?? ""}`} style={flip ? { transform: "scaleY(-1)" } : undefined}>
      <path d="M0 40c120-30 240-30 360 0s240 30 360 0 240-30 360 0 240 30 360 0v40H0Z" />
    </svg>
  );
}

const impact = [
  { icon: Sprout, value: "312", label: "petani mitra" },
  { icon: Droplet, value: "-38%", label: "pemakaian air" },
  { icon: Leaf, value: "0", label: "pestisida kimia" },
  { icon: Truck, value: "< 48 jam", label: "dari kebun ke meja" },
];

export default function TaniLestari() {
  return (
    <div className={`${s.root} ${display.variable} ${body.variable}`}>
      <header className={`${s.container} ${s.header}`}>
        <a href="#top" className={s.logo}>
          <Leaf size={22} aria-hidden /> Tani Lestari
        </a>
        <nav aria-label="Navigasi Tani Lestari">
          <ul className={s.nav}>
            <li><a href="#panen">Kotak panen</a></li>
            <li><a href="#petani">Petani</a></li>
            <li><a href="#dampak">Dampak</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={`${s.container} ${s.hero}`} aria-labelledby="tl-hero">
          <div className={s.heroText}>
            <p className={s.eyebrow}>Koperasi tani organik · sejak 2011</p>
            <h1 id="tl-hero">Dari tanah yang dirawat, untuk meja yang dijaga.</h1>
            <p className={s.lead}>
              Sayur, buah, beras, dan kopi dari 312 petani mitra — dipanen sesuai musim, dikirim tanpa plastik sekali pakai.
            </p>
            <div className={s.actions}>
              <a href="#panen" className={s.btn}>Lihat yang sedang musim</a>
              <a href="#petani" className={s.btnSoft}>Kenali petani kami</a>
            </div>
          </div>
          <div className={s.heroArt}>
            <div className={s.blobPhoto}>
              <Image src="/images/agri/hero.png" alt="Petani bercaping berjalan di tengah sawah hijau" fill priority sizes="(min-width: 960px) 460px, 86vw" className={s.cover} />
            </div>
            <div className={s.pebble} aria-hidden>
              <strong>100%</strong>
              <span>organik bersertifikat</span>
            </div>
          </div>
        </section>

        <Wave />
        <section id="panen" className={s.band} aria-labelledby="tl-box">
          <div className={s.container}>
            <h2 id="tl-box" className={s.h2}>Apa yang sedang tumbuh?</h2>
            <p className={s.bandLead}>Pilih bulan untuk melihat hasil kebun yang sedang musim, lalu atur kotak langganan Anda.</p>
            <HarvestBox />
          </div>
        </section>
        <Wave flip />

        <section id="petani" className={`${s.container} ${s.farmers}`} aria-labelledby="tl-farmers">
          <div className={s.farmerPhotos}>
            <div className={`${s.organicFrame} ${s.f1}`}>
              <Image src="/images/agri/coffee.png" alt="Petani memetik buah kopi di kebun yang rimbun" fill sizes="(min-width: 960px) 300px, 60vw" className={s.cover} />
            </div>
            <div className={`${s.organicFrame} ${s.f2}`}>
              <Image src="/images/agri/basket.png" alt="Tangan memegang buah kopi merah di atas keranjang anyaman" fill sizes="(min-width: 960px) 240px, 45vw" className={s.cover} />
            </div>
          </div>
          <div>
            <h2 id="tl-farmers" className={s.h2}>Petani bukan pemasok. Mereka pemilik.</h2>
            <p className={s.lead}>
              Sebagai koperasi, 68% dari setiap rupiah kembali ke petani. Kami membantu sertifikasi organik, pinjaman alat tanpa bunga, dan pelatihan
              pertanian regeneratif.
            </p>
            <blockquote className={s.quote}>
              <p>&ldquo;Dulu panen kopi saya dijual ke tengkulak. Sekarang saya tahu siapa yang meminumnya.&rdquo;</p>
              <footer>Pak Made, petani kopi Kintamani</footer>
            </blockquote>
          </div>
        </section>

        <section id="dampak" className={`${s.container} ${s.impact}`} aria-labelledby="tl-impact">
          <h2 id="tl-impact" className={s.h2}>Dampak tahun ini</h2>
          <ul className={s.impactGrid}>
            {impact.map(({ icon: Icon, value, label }) => (
              <li key={label} className={s.impactCard}>
                <Icon size={28} aria-hidden />
                <strong>{value}</strong>
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <div className={s.fieldPhoto}>
            <Image src="/images/agri/field.png" alt="Hamparan sawah bertingkat dengan rumah desa di kejauhan" fill sizes="100vw" className={s.cover} />
          </div>
        </section>
      </main>

      <footer className={`${s.container} ${s.footer}`}>
        <span>© Koperasi Tani Lestari</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
