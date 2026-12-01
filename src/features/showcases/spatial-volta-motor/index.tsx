import Image from "next/image";
import { Urbanist } from "next/font/google";
import { BatteryCharging, MapPin, ShieldCheck, Wifi } from "lucide-react";
import { RangeSimulator } from "./range-simulator";
import { SpatialStage } from "./spatial-stage";
import s from "./styles.module.css";

const font = Urbanist({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

const features = [
  { icon: BatteryCharging, title: "Pengisian 18 menit", body: "DC 170 kW, 10–80% saat Anda ngopi." },
  { icon: ShieldCheck, title: "Garansi baterai 8 tahun", body: "Atau 160.000 km, mana yang lebih dulu." },
  { icon: Wifi, title: "Pembaruan OTA", body: "Fitur baru datang lewat udara, tanpa ke bengkel." },
  { icon: MapPin, title: "1.200+ titik isi daya", body: "Terintegrasi dengan jaringan SPKLU nasional." },
];

/**
 * Spatial UI: translucent windows float at different depths in a 3D scene,
 * with an "ornament" tab bar, soft specular edges and pointer parallax.
 */
export default function VoltaMotor() {
  return (
    <div className={`${s.root} ${font.className}`}>
      <div className={s.environment} aria-hidden>
        <Image src="/images/auto/charge.png" alt="" fill sizes="100vw" className={s.envImage} />
      </div>

      <header className={s.ornamentWrap}>
        <a href="#top" className={s.logo}>
          VOLTA
        </a>
        <nav aria-label="Navigasi Volta Motor" className={s.ornament}>
          <ul>
            <li><a href="#top">Beranda</a></li>
            <li><a href="#simulator">Jarak tempuh</a></li>
            <li><a href="#interior">Interior</a></li>
            <li><a href="#fitur">Fitur</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="vm-hero">
          <SpatialStage>
            <div className={`${s.panel} ${s.heroWindow}`}>
              <div className={s.heroPhoto}>
                <Image src="/images/auto/hero.png" alt="Pengemudi mengisi daya mobil listrik putih di stasiun pengisian" fill priority sizes="(min-width: 960px) 720px, 92vw" className={s.cover} />
              </div>
              <div className={s.heroCopy}>
                <p className={s.overline}>Volta LR · 2027</p>
                <h1 id="vm-hero">Ruang baru untuk bergerak.</h1>
                <p>SUV listrik dengan jarak tempuh hingga 560 km dan kabin yang terasa seperti ruang keluarga.</p>
                <div className={s.actions}>
                  <a href="#simulator" className={s.btn}>Hitung jarak tempuh</a>
                  <a href="#fitur" className={s.btnGlass}>Pesan test drive</a>
                </div>
              </div>
            </div>

            <div className={`${s.panel} ${s.chip} ${s.chipA}`} aria-hidden>
              <span className={s.chipValue}>560</span>
              <span>km WLTP</span>
            </div>
            <div className={`${s.panel} ${s.chip} ${s.chipB}`} aria-hidden>
              <span className={s.chipValue}>18&apos;</span>
              <span>10–80%</span>
            </div>
            <div className={`${s.panel} ${s.chip} ${s.chipC}`} aria-hidden>
              <span className={s.dot} /> Terisi 82%
            </div>
          </SpatialStage>
        </section>

        <section id="simulator" className={s.section} aria-labelledby="vm-sim">
          <div className={s.sectionHead}>
            <h2 id="vm-sim">Simulator jarak tempuh</h2>
            <p>Atur varian, mode, suhu, dan AC. Estimasi diperbarui seketika.</p>
          </div>
          <RangeSimulator />
        </section>

        <section id="interior" className={s.section} aria-labelledby="vm-int">
          <div className={s.depthGallery}>
            <div className={`${s.panel} ${s.galleryBack}`}>
              <Image src="/images/auto/interior.png" alt="Kabin mobil dengan layar sentuh lebar dan setir modern" fill sizes="(min-width: 960px) 640px, 92vw" className={s.cover} />
            </div>
            <div className={`${s.panel} ${s.galleryFront}`}>
              <h2 id="vm-int">Kabin yang tenang.</h2>
              <p>Kaca akustik berlapis, lantai rata, dan layar 15,6&quot; yang tahu kapan harus diam. Bagasi depan 52 liter untuk kabel dan belanjaan.</p>
            </div>
          </div>
        </section>

        <section id="fitur" className={s.section} aria-labelledby="vm-feat">
          <div className={s.sectionHead}>
            <h2 id="vm-feat">Dirancang untuk jalanan kita</h2>
          </div>
          <ul className={s.featureGrid}>
            {features.map(({ icon: Icon, title, body }) => (
              <li key={title} className={s.panel}>
                <span className={s.featureIcon} aria-hidden>
                  <Icon size={22} />
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={s.footer}>
        <span>© Volta Motor Indonesia</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
