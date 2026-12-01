import Image from "next/image";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import { ArrowDownRight, ArrowUpRight, Download, Mountain } from "lucide-react";
import { esg, ticker } from "./content";
import { ProductionChart } from "./production-chart";
import s from "./styles.module.css";

const sans = Manrope({ subsets: ["latin"], weight: ["300", "400", "600", "800"], display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--mm-mono" });

export default function MerapiMineral() {
  return (
    <div className={`${s.root} ${sans.className} ${mono.variable}`}>
      <div className={s.ticker} role="marquee" aria-label="Harga komoditas (data ilustrasi)">
        <ul className={s.tickerTrack}>
          {[...ticker, ...ticker].map((t, i) => (
            <li key={i} aria-hidden={i >= ticker.length || undefined}>
              <span className={s.sym}>{t.sym}</span>
              <span>{t.price}</span>
              <span className={t.chg >= 0 ? s.up : s.down}>
                {t.chg >= 0 ? <ArrowUpRight size={14} aria-hidden /> : <ArrowDownRight size={14} aria-hidden />}
                {t.chg >= 0 ? "+" : ""}
                {t.chg.toLocaleString("id-ID")}%
              </span>
            </li>
          ))}
        </ul>
      </div>

      <header className={`${s.container} ${s.header}`}>
        <a href="#top" className={s.logo}>
          <Mountain size={22} aria-hidden /> MERAPI<span>MINERAL</span>
        </a>
        <nav aria-label="Navigasi Merapi Mineral">
          <ul className={s.nav}>
            <li><a href="#operasi">Operasi</a></li>
            <li><a href="#produksi">Produksi</a></li>
            <li><a href="#esg">ESG</a></li>
            <li><a href="#investor">Investor</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="mm-hero">
          <Image src="/images/mining/hero.png" alt="Tambang terbuka bertingkat milik Merapi Mineral" fill priority sizes="100vw" className={s.heroImg} />
          <div className={`${s.container} ${s.heroInner}`}>
            <p className={s.kicker}>IDX: MRPI · Emas · Nikel · Batubara</p>
            <h1 id="mm-hero">
              Menambang nilai,
              <br />
              <span className={s.gold}>mengembalikan alam.</span>
            </h1>
            <p className={s.lead}>Produsen mineral terintegrasi dengan 4 konsesi di Sulawesi dan Kalimantan, berkomitmen pada standar ESG internasional.</p>
            <div className={s.actions}>
              <a href="#investor" className={s.btnGold}>Relasi Investor</a>
              <a href="#produksi" className={s.btnGhost}>Data Produksi</a>
            </div>
          </div>
        </section>

        <section className={`${s.container} ${s.kpis}`} aria-label="Indikator kinerja">
          <dl>
            {[
              ["Cadangan emas", "4,2", "Moz"],
              ["Produksi nikel 2025", "148", "kt"],
              ["Karyawan lokal", "86", "%"],
              ["LTIFR", "0,12", ""],
            ].map(([l, v, u]) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd>
                  {v}
                  <small>{u}</small>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="operasi" className={s.container} aria-labelledby="mm-ops">
          <h2 id="mm-ops" className={s.h2}>Operasi</h2>
          <ul className={s.gallery}>
            {[
              { src: "/images/mining/gold.png", alt: "Batangan dan koin emas", title: "Pemurnian emas", meta: "Kapasitas 40 koz / bulan" },
              { src: "/images/mining/excavator.png", alt: "Ekskavator roda timba di tambang terbuka", title: "Penambangan terbuka", meta: "3 pit aktif · 24/7" },
              { src: "/images/mining/haul.png", alt: "Alat berat dan truk angkut di area tambang", title: "Armada angkut", meta: "126 unit · telemetri real-time" },
            ].map((g) => (
              <li key={g.title} className={s.galleryItem}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 960px) 380px, 92vw" className={s.cover} />
                <div className={s.galleryText}>
                  <h3>{g.title}</h3>
                  <p>{g.meta}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="produksi" className={s.container} aria-labelledby="mm-prod">
          <h2 id="mm-prod" className={s.h2}>Produksi 12 bulan</h2>
          <ProductionChart />
        </section>

        <section id="esg" className={s.container} aria-labelledby="mm-esg">
          <h2 id="mm-esg" className={s.h2}>Komitmen ESG</h2>
          <ul className={s.rings}>
            {esg.map((e) => (
              <li key={e.label}>
                <svg viewBox="0 0 120 120" className={s.ring} role="img" aria-label={`${e.label}: ${e.value}%`}>
                  <circle cx="60" cy="60" r="52" className={s.ringTrack} />
                  <circle cx="60" cy="60" r="52" className={s.ringFill} pathLength={100} strokeDasharray={`${e.value} 100`} />
                  <text x="60" y="66" textAnchor="middle">{e.value}%</text>
                </svg>
                <p>{e.label}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="investor" className={s.container} aria-labelledby="mm-inv">
          <div className={s.investor}>
            <div>
              <h2 id="mm-inv" className={s.h2}>Laporan Tahunan 2025</h2>
              <p className={s.lead}>Laporan keuangan teraudit, laporan keberlanjutan, dan presentasi publik.</p>
            </div>
            <a href="#investor" className={s.btnGold}>
              <Download size={18} aria-hidden /> Unduh PDF (8,4 MB)
            </a>
          </div>
        </section>
      </main>

      <footer className={`${s.container} ${s.footer}`}>
        <span>© Merapi Mineral — brand fiktif untuk demo desain. Harga komoditas adalah data ilustrasi.</span>
      </footer>
    </div>
  );
}
