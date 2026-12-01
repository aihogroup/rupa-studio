import Image from "next/image";
import { Sora } from "next/font/google";
import { Fingerprint, Globe2, LineChart, ShieldCheck, Sparkles, Wallet, ArrowUpRight } from "lucide-react";
import { TiltCard } from "./tilt-card";
import { GrowthCalculator } from "./growth-calculator";
import s from "./styles.module.css";

const font = Sora({ subsets: ["latin"], weight: ["300", "400", "600", "700"], display: "swap" });

const features = [
  { icon: Wallet, title: "Kartu virtual instan", body: "Buat kartu debit virtual dalam 10 detik, atur limit per transaksi." },
  { icon: LineChart, title: "Investasi otomatis", body: "Reksa dana & obligasi negara mulai Rp10.000 dengan auto-debit." },
  { icon: Fingerprint, title: "Biometrik", body: "Setiap transaksi diamankan sidik jari atau pengenalan wajah." },
  { icon: Globe2, title: "Multi-mata uang", body: "Simpan & tukar 12 mata uang dengan kurs real-time." },
];

const holdings = [
  { name: "Reksa Dana Pasar Uang", alloc: 40, ret: "+5,2%" },
  { name: "Obligasi Negara (SBN)", alloc: 35, ret: "+6,4%" },
  { name: "Saham Indeks", alloc: 25, ret: "+11,8%" },
];

/* Static sparkline points (deterministic, no randomness during render) */
const points = [12, 18, 15, 24, 22, 30, 28, 36, 34, 42, 48, 46, 55, 60];
const chartPath = (() => {
  const w = 320,
    h = 120,
    max = Math.max(...points);
  const step = w / (points.length - 1);
  const coords = points.map((p, i) => [i * step, h - (p / max) * (h - 10)] as const);
  const line = coords.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return { line, area: `${line} L${w},${h} L0,${h} Z` };
})();

export default function LuminaFinance() {
  return (
    <div className={`${s.root} ${font.className}`}>
      <div className={s.aurora} aria-hidden>
        <span />
        <span />
        <span />
      </div>

      <header className={s.header}>
        <nav aria-label="Navigasi Lumina" className={`${s.container} ${s.nav} ${s.glass}`}>
          <a href="#top" className={s.logo}>
            <Sparkles size={20} aria-hidden /> Lumina
          </a>
          <ul className={s.navLinks}>
            <li><a href="#fitur">Fitur</a></li>
            <li><a href="#portofolio">Portofolio</a></li>
            <li><a href="#simulasi">Simulasi</a></li>
          </ul>
          <a href="#simulasi" className={s.btnLight}>Buka Rekening</a>
        </nav>
      </header>

      <main id="top">
        <section className={`${s.container} ${s.hero}`} aria-labelledby="lf-hero">
          <div>
            <p className={`${s.chip} ${s.glass}`}>
              <ShieldCheck size={16} aria-hidden /> Diawasi & terdaftar · Dana dijamin
            </p>
            <h1 id="lf-hero">
              Uang Anda, <span className={s.gradientText}>bening</span> dan bertumbuh.
            </h1>
            <p className={s.lead}>
              Satu aplikasi untuk menabung, membayar, dan berinvestasi. Semua transparan — tanpa biaya tersembunyi, tanpa
              istilah membingungkan.
            </p>
            <div className={s.actions}>
              <a href="#simulasi" className={s.btnLight}>Mulai dari Rp10.000</a>
              <a href="#fitur" className={`${s.btnGlass} ${s.glass}`}>Pelajari fitur</a>
            </div>
            <dl className={s.trust}>
              <div><dt>Pengguna aktif</dt><dd>2,4 jt</dd></div>
              <div><dt>Dana dikelola</dt><dd>Rp8,1 T</dd></div>
              <div><dt>Rating app</dt><dd>4,8★</dd></div>
            </dl>
          </div>
          <TiltCard />
        </section>

        <section id="fitur" className={s.container} aria-labelledby="lf-features">
          <h2 id="lf-features" className={s.h2}>Dirancang untuk keuangan modern</h2>
          <ul className={s.featureGrid}>
            {features.map(({ icon: Icon, title, body }) => (
              <li key={title} className={`${s.glass} ${s.featureCard}`}>
                <span className={s.iconBubble} aria-hidden><Icon size={22} /></span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="portofolio" className={`${s.container} ${s.split}`} aria-labelledby="lf-portfolio">
          <div className={s.photoPanel}>
            <Image src="/images/finance/skyline.png" alt="Gedung pencakar langit di pusat keuangan saat malam" fill sizes="(min-width: 960px) 560px, 100vw" className={s.cover} />
            <div className={`${s.glass} ${s.overlayCard}`}>
              <small>Nilai portofolio</small>
              <strong>Rp 128.450.000</strong>
              <span className={s.up}><ArrowUpRight size={16} aria-hidden /> +8,6% tahun ini</span>
              <svg viewBox="0 0 320 120" className={s.chart} role="img" aria-label="Grafik pertumbuhan portofolio naik stabil selama 14 bulan">
                <defs>
                  <linearGradient id="lf-area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#22d3ee" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={chartPath.area} fill="url(#lf-area)" />
                <path d={chartPath.line} fill="none" stroke="#a5f3fc" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <div>
            <h2 id="lf-portfolio" className={s.h2}>Portofolio yang bisa Anda lihat tembus</h2>
            <p className={s.lead}>Alokasi, imbal hasil, dan biaya ditampilkan apa adanya. Rebalancing otomatis setiap kuartal.</p>
            <ul className={s.holdings}>
              {holdings.map((h) => (
                <li key={h.name} className={s.glass}>
                  <div className={s.holdRow}>
                    <span>{h.name}</span>
                    <strong>{h.ret}</strong>
                  </div>
                  <div className={s.bar} role="meter" aria-label={`Alokasi ${h.name}`} aria-valuenow={h.alloc} aria-valuemin={0} aria-valuemax={100}>
                    <span style={{ inlineSize: `${h.alloc}%` }} />
                  </div>
                  <small>{h.alloc}% alokasi</small>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="simulasi" className={s.container} aria-labelledby="lf-sim">
          <div className={`${s.glass} ${s.simWrap}`}>
            <div>
              <h2 id="lf-sim" className={s.h2}>Simulasi pertumbuhan</h2>
              <p className={s.lead}>Geser untuk melihat potensi hasil investasi rutin Anda. Proyeksi bersifat ilustratif.</p>
              <div className={s.phone}>
                <Image src="/images/finance/phone.png" alt="Nasabah memeriksa saldo di aplikasi ponsel" fill sizes="280px" className={s.cover} />
              </div>
            </div>
            <GrowthCalculator />
          </div>
        </section>
      </main>

      <footer className={`${s.container} ${s.footer}`}>
        <p className={s.logo}><Sparkles size={18} aria-hidden /> Lumina Finance</p>
        <small>Brand fiktif untuk demo desain. Investasi mengandung risiko; kinerja masa lalu tidak menjamin hasil masa depan.</small>
      </footer>
    </div>
  );
}
