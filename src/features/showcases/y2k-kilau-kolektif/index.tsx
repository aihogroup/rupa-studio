import Image from "next/image";
import { DM_Mono, Unbounded } from "next/font/google";
import { sizeChart } from "./content";
import { DropGrid } from "./drop-grid";
import s from "./styles.module.css";

const display = Unbounded({ subsets: ["latin"], weight: ["500", "800"], variable: "--kk-display", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--kk-mono", display: "swap" });

const marquee = ["DROP 07 — KILAU MALAM", "★ GRATIS ONGKIR SE-JAWA", "★ RESTOCK CARGO PARASUT", "★ 2000-AN TIDAK PERNAH PERGI"];

function Sparkle({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`${s.sparkle} ${className}`}>
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

export default function KilauKolektif() {
  return (
    <div className={`${s.root} ${display.variable} ${mono.variable}`}>
      <div className={s.marquee} aria-hidden>
        <div className={s.marqueeTrack}>
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>

      <header className={`${s.container} ${s.header}`}>
        <a href="#top" className={s.logo}>
          kilau<span>✦</span>kolektif
        </a>
        <nav aria-label="Navigasi Kilau Kolektif">
          <ul className={s.nav}>
            <li><a href="#drop">Drop</a></li>
            <li><a href="#lookbook">Lookbook</a></li>
            <li><a href="#ukuran">Ukuran</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={`${s.container} ${s.hero}`} aria-labelledby="kk-hero">
          <div className={s.heroText}>
            <p className={s.badge}>DROP 07 · TERBATAS 300 PCS</p>
            <h1 id="kk-hero" className={s.chromeText}>
              Kilau
              <br />
              Malam
            </h1>
            <p className={s.lead}>Krom, mesh neon, dan cargo parasut. Dibuat di Bandung, dirancang untuk lampu disko dan kamera flash.</p>
            <div className={s.actions}>
              <a href="#drop" className={s.bubbleBtn}>Belanja drop ✦</a>
              <a href="#lookbook" className={s.linkBtn}>Lihat lookbook</a>
            </div>
          </div>

          <div className={s.heroArt}>
            <Sparkle className={s.sp1} />
            <Sparkle className={s.sp2} />
            <Sparkle className={s.sp3} />
            <div className={`${s.window} ${s.heroWindow}`}>
              <div className={s.titleBar} aria-hidden>
                <span>kilau_malam.jpg</span>
                <span className={s.winDots}>
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className={s.heroPhoto}>
                <Image src="/images/fashion/hero.png" alt="Dua model berbusana warna neon dengan latar merah muda" fill priority sizes="(min-width: 960px) 420px, 86vw" className={s.cover} />
              </div>
            </div>
            <div className={s.cdSticker} aria-hidden>
              <span>NEW</span>
            </div>
          </div>
        </section>

        <section id="drop" className={`${s.container} ${s.section}`} aria-labelledby="kk-drop">
          <h2 id="kk-drop" className={s.h2}>
            Drop 07 <span className={s.h2Sub}>/ 8 item</span>
          </h2>
          <DropGrid />
        </section>

        <section id="lookbook" className={`${s.container} ${s.section}`} aria-labelledby="kk-look">
          <h2 id="kk-look" className={s.h2}>Lookbook</h2>
          <div className={s.lookbook}>
            <figure className={s.polaroid}>
              <div className={s.lookPhoto}>
                <Image src="/images/fashion/duo.png" alt="Perempuan berkaus biru duduk di tembok kota" fill sizes="(min-width: 760px) 30vw, 80vw" className={s.cover} />
              </div>
              <figcaption>look 01 — santai di atap</figcaption>
            </figure>
            <figure className={s.polaroid}>
              <div className={s.lookPhoto}>
                <Image src="/images/fashion/walk.png" alt="Laki-laki berjaket kulit berjalan di trotoar kota" fill sizes="(min-width: 760px) 30vw, 80vw" className={s.cover} />
              </div>
              <figcaption>look 02 — jalan pulang</figcaption>
            </figure>
          </div>
        </section>

        <section id="ukuran" className={`${s.container} ${s.section}`} aria-labelledby="kk-size">
          <h2 id="kk-size" className={s.h2}>Panduan ukuran</h2>
          <details className={`${s.window} ${s.sizeWindow}`}>
            <summary className={s.titleBar}>
              <span>size_chart.txt — klik untuk buka</span>
              <span className={s.winDots} aria-hidden>
                <i />
                <i />
                <i />
              </span>
            </summary>
            <div className={s.tableWrap}>
              <table className={s.sizeTable}>
                <caption className={s.srOnly}>Ukuran tubuh dalam sentimeter</caption>
                <thead>
                  <tr>
                    <th scope="col">Ukuran</th>
                    <th scope="col">Dada (cm)</th>
                    <th scope="col">Pinggang (cm)</th>
                    <th scope="col">Pinggul (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map(([size, ...cells]) => (
                    <tr key={size}>
                      <th scope="row">{size}</th>
                      {cells.map((c) => (
                        <td key={c}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </section>
      </main>

      <footer className={`${s.container} ${s.footer}`}>
        <span>© Kilau Kolektif — Bandung</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
