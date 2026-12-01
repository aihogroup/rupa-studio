import Image from "next/image";
import { Josefin_Sans, Poiret_One } from "next/font/google";
import { stories } from "./content";
import { PackageBuilder } from "./package-builder";
import s from "./styles.module.css";

const display = Poiret_One({ subsets: ["latin"], weight: "400", variable: "--gs-display", display: "swap" });
const body = Josefin_Sans({ subsets: ["latin"], weight: ["300", "400", "600"], variable: "--gs-body", display: "swap" });

function Sunburst() {
  return (
    <svg viewBox="0 0 200 100" aria-hidden className={s.sunburst}>
      {Array.from({ length: 13 }, (_, i) => {
        const a = Math.PI - (i * Math.PI) / 12;
        return <line key={i} x1="100" y1="100" x2={100 + Math.cos(a) * 96} y2={100 - Math.sin(a) * 96} />;
      })}
      <path d="M40 100a60 60 0 0 1 120 0" />
      <path d="M70 100a30 30 0 0 1 60 0" />
    </svg>
  );
}

/**
 * Art Deco: strict symmetry, gold-on-deep-green, stepped and chevron
 * ornaments, sunbursts, framed panels and tall geometric display type.
 */
export default function GalaSentosa() {
  return (
    <div className={`${s.root} ${display.variable} ${body.variable}`}>
      <header className={s.header}>
        <nav aria-label="Navigasi Gala Sentosa">
          <ul className={s.nav}>
            <li><a href="#paket">Paket</a></li>
            <li className={s.logoItem}>
              <a href="#top" className={s.logo}>
                Gala Sentosa
              </a>
            </li>
            <li><a href="#kisah">Kisah</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="gs-hero">
          <Sunburst />
          <p className={s.est}>Est. 1998 · Jakarta</p>
          <h1 id="gs-hero">
            Malam yang
            <br />
            <em>dikenang</em>
            <br />
            selamanya
          </h1>
          <div className={s.divider} aria-hidden>
            <span />◆<span />
          </div>
          <p className={s.lead}>Wedding organizer untuk resepsi yang anggun — dari pemilihan venue hingga dansa terakhir.</p>
          <a href="#paket" className={s.btn}>
            Rancang paket Anda
          </a>
          <div className={s.heroFrame}>
            <Image src="/images/wedding/hero.png" alt="Meja resepsi pernikahan berhias bunga di bawah lampu gantung" fill priority sizes="(min-width: 960px) 900px, 92vw" className={s.cover} />
          </div>
        </section>

        <section id="paket" className={s.section} aria-labelledby="gs-pkg">
          <h2 id="gs-pkg" className={s.h2}>
            <span aria-hidden>◆</span> Perancang Paket <span aria-hidden>◆</span>
          </h2>
          <PackageBuilder />
        </section>

        <section id="kisah" className={s.section} aria-labelledby="gs-stories">
          <h2 id="gs-stories" className={s.h2}>
            <span aria-hidden>◆</span> Kisah Pasangan <span aria-hidden>◆</span>
          </h2>
          <ul className={s.stories}>
            {stories.map((st) => (
              <li key={st.names} className={s.story}>
                <div className={s.arch}>
                  <Image src={st.image} alt={st.alt} fill sizes="(min-width: 960px) 30vw, 90vw" className={s.cover} />
                </div>
                <h3>{st.names}</h3>
                <p>
                  {st.venue} · {st.guests} tamu
                </p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={s.footer}>
        <span>Gala Sentosa Wedding Organizer</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
