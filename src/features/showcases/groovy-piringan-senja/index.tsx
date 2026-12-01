import Image from "next/image";
import { DM_Sans, Shrikhand } from "next/font/google";
import { gigs } from "./content";
import { Turntable } from "./turntable";
import s from "./styles.module.css";

const display = Shrikhand({ subsets: ["latin"], weight: "400", variable: "--ps-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--ps-body", display: "swap" });

function Rainbow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 110" aria-hidden className={`${s.rainbow} ${className ?? ""}`}>
      {["#9A031E", "#E36414", "#FBC531", "#0F4C5C"].map((c, i) => (
        <path key={c} d={`M${10 + i * 18} 110a${90 - i * 18} ${90 - i * 18} 0 0 1 ${180 - i * 36} 0`} stroke={c} />
      ))}
    </svg>
  );
}

/**
 * Retro 70s Groovy: warm sunset palette, chunky swash display type, stacked
 * rainbow arcs, rounded "pill" shapes and a gentle film-grain warmth.
 */
export default function PiringanSenja() {
  return (
    <div className={`${s.root} ${display.variable} ${body.variable}`}>
      <header className={s.header}>
        <a href="#top" className={s.logo}>
          Piringan Senja
        </a>
        <nav aria-label="Navigasi Piringan Senja">
          <ul className={s.nav}>
            <li><a href="#putar">Putar</a></li>
            <li><a href="#gig">Gig</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="ps-hero">
          <Rainbow className={s.heroRainbow} />
          <p className={s.est}>Toko vinyl & ruang dengar · Bandung · sejak 1977</p>
          <h1 id="ps-hero">
            Putar pelan,
            <br />
            dengar dalam.
          </h1>
          <p className={s.lead}>Ribuan piringan hitam bekas dan rilisan ulang — funk, soul, disko, dan pop kreatif Indonesia. Coba dengar sebelum membeli.</p>
          <a href="#putar" className={s.pillBtn}>
            Coba pemutar kami ✿
          </a>
        </section>

        <div className={s.stripes} aria-hidden />

        <section id="putar" className={s.section} aria-labelledby="ps-play">
          <h2 id="ps-play" className={s.h2}>
            Ruang dengar
          </h2>
          <Turntable />
        </section>

        <section className={`${s.section} ${s.photos}`} aria-label="Suasana toko">
          <figure className={s.photoCard}>
            <div className={s.photo}>
              <Image src="/images/music/couple.png" alt="Dua orang memilih piringan hitam di meja toko musik" fill sizes="(min-width: 860px) 55vw, 92vw" className={s.cover} />
            </div>
            <figcaption>Meja kurasi, setiap Sabtu</figcaption>
          </figure>
          <figure className={s.photoCard}>
            <div className={s.photo}>
              <Image src="/images/music/hands.png" alt="Tangan menelusuri deretan piringan hitam di rak" fill sizes="(min-width: 860px) 35vw, 92vw" className={s.cover} />
            </div>
            <figcaption>4.000+ piringan</figcaption>
          </figure>
        </section>

        <section id="gig" className={`${s.section} ${s.gigs}`} aria-labelledby="ps-gig">
          <div className={s.gigPhoto}>
            <Image src="/images/music/festival.png" alt="Penonton mengangkat tangan di depan panggung konser saat senja" fill sizes="100vw" className={s.cover} />
          </div>
          <div className={s.gigPanel}>
            <h2 id="ps-gig" className={s.h2}>
              Gig bulan ini
            </h2>
            <ul className={s.gigList}>
              {gigs.map((g) => (
                <li key={g.name}>
                  <span className={s.gigDate}>{g.date}</span>
                  <strong>{g.name}</strong>
                  <span className={s.gigPrice}>{g.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span>© Piringan Senja</span>
        <span>Brand & album fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
