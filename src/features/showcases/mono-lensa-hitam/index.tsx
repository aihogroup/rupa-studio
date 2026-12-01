import Image from "next/image";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { packages } from "./content";
import { Gallery } from "./gallery";
import s from "./styles.module.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--lh-serif", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--lh-sans", display: "swap" });

/**
 * Monochrome Minimalism: pure black & white, no accent colour — hierarchy
 * from scale, weight, inversion and whitespace; photos shown in grayscale.
 */
export default function LensaHitam() {
  return (
    <div className={`${s.root} ${serif.variable} ${sans.variable}`}>
      <header className={s.header}>
        <a href="#top" className={s.logo}>
          LENSA<span>●</span>HITAM
        </a>
        <nav aria-label="Navigasi Lensa Hitam">
          <ul className={s.nav}>
            <li><a href="#karya">Karya</a></li>
            <li><a href="#paket">Paket</a></li>
            <li><a href="#kontak">Kontak</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="lh-hero">
          <h1 id="lh-hero">
            Kami memotret
            <br />
            <em>apa yang tak terucap.</em>
          </h1>
          <div className={s.heroRow}>
            <p>Studio foto & agensi kreatif di Jakarta Selatan. Potret, fashion, dan kampanye brand — selalu dalam cahaya yang jujur.</p>
            <div className={s.heroPhoto}>
              <Image src="/images/studio/hero.png" alt="Fotografer memotret model di studio dengan lampu payung" fill priority sizes="(min-width: 960px) 40vw, 92vw" className={s.cover} />
            </div>
          </div>
        </section>

        <section id="karya" className={s.section} aria-labelledby="lh-work">
          <h2 id="lh-work" className={s.h2}>
            Karya <em>terpilih</em>
          </h2>
          <Gallery />
        </section>

        <section id="paket" className={`${s.section} ${s.inverse}`} aria-labelledby="lh-pkg">
          <h2 id="lh-pkg" className={s.h2}>
            Paket
          </h2>
          <ul className={s.packages}>
            {packages.map((p, i) => (
              <li key={p.name}>
                <span className={s.pkgNo}>0{i + 1}</span>
                <h3>{p.name}</h3>
                <p>{p.detail}</p>
                <strong>{p.price}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section id="kontak" className={`${s.section} ${s.contact}`} aria-labelledby="lh-contact">
          <h2 id="lh-contact" className={s.h2}>
            Ceritakan <em>idemu.</em>
          </h2>
          <p>
            halo@lensahitam.example
            <br />
            Jl. Kemang Raya 18, Jakarta Selatan
          </p>
        </section>
      </main>

      <footer className={s.footer}>
        <span>© Lensa Hitam</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
