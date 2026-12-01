import Image from "next/image";
import { Big_Shoulders, Bricolage_Grotesque } from "next/font/google";
import { departures } from "./content";
import { DestinationSwitcher } from "./destination-switcher";
import s from "./styles.module.css";

const display = Big_Shoulders({ subsets: ["latin"], weight: "variable", axes: ["opsz"], variable: "--jt-display", display: "swap", adjustFontFallback: false });
const body = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--jt-body", display: "swap" });

const dateFmt = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", timeZone: "UTC" });

const rowA = ["RAJA AMPAT", "WAKATOBI", "LABUAN BAJO", "BANDA NEIRA", "TANA TORAJA"];
const rowB = ["KELIMUTU", "SUMBA", "MOROTAI", "PULAU KEI", "DERAWAN"];

const manifesto = "Laut yang lebih biru dari kata-kata, dan kata-kata yang bergerak seperti ombak.".split(" ");

/**
 * Kinetic Typography — type is the image: letters rise in, rows of names
 * drift in opposite directions, weight breathes on a variable axis and words
 * reveal on scroll (CSS scroll-driven animations, static fallback).
 */
export default function JelajahTimur() {
  return (
    <div className={`${s.root} ${display.variable} ${body.variable}`}>
      <header className={s.header}>
        <a href="#top" className={s.logo}>
          JELAJAH<span>/</span>TIMUR
        </a>
        <nav aria-label="Navigasi Jelajah Timur">
          <ul className={s.nav}>
            <li><a href="#destinasi">Destinasi</a></li>
            <li><a href="#jadwal">Jadwal</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="jt-hero">
          <h1 id="jt-hero" className={s.heroTitle} aria-label="Jelajah Timur Indonesia">
            {["JELAJAH", "TIMUR"].map((word, w) => (
              <span key={word} className={s.heroLine} aria-hidden>
                {Array.from(word).map((ch, i) => (
                  <span key={i} className={s.letter} style={{ animationDelay: `${w * 280 + i * 60}ms` }}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <div className={s.heroFoot}>
            <p className={s.lead}>Trip kecil maksimal 12 orang ke pulau-pulau yang belum ramai — dipandu warga lokal, dengan kapal kayu buatan tangan.</p>
            <div className={s.heroPhoto}>
              <Image src="/images/travel/view.png" alt="Pelancong berdiri di dek kayu memandang pulau-pulau karst Raja Ampat" fill priority sizes="(min-width: 960px) 320px, 60vw" className={s.cover} />
            </div>
          </div>
        </section>

        <div className={s.marquees} aria-hidden>
          <div className={s.row}>
            <div className={s.track}>
              {[...rowA, ...rowA].map((t, i) => (
                <span key={i} className={i % 2 ? s.outline : undefined}>
                  {t} ✺
                </span>
              ))}
            </div>
          </div>
          <div className={`${s.row} ${s.reverse}`}>
            <div className={s.track}>
              {[...rowB, ...rowB].map((t, i) => (
                <span key={i} className={i % 2 ? undefined : s.outline}>
                  {t} ✺
                </span>
              ))}
            </div>
          </div>
        </div>

        <section className={s.manifesto} aria-label="Manifesto">
          <p>
            {manifesto.map((w, i) => (
              <span key={i} className={s.revealWord}>
                {w}{" "}
              </span>
            ))}
          </p>
        </section>

        <section id="destinasi" className={s.section} aria-labelledby="jt-dest">
          <h2 id="jt-dest" className={s.h2}>
            Pilih <em>arah</em>
          </h2>
          <DestinationSwitcher />
        </section>

        <section id="jadwal" className={s.section} aria-labelledby="jt-sched">
          <h2 id="jt-sched" className={s.h2}>
            Keberangkatan <em>berikutnya</em>
          </h2>
          <ol className={s.departures}>
            {departures.map((d) => {
              const full = d.seats === 0;
              return (
                <li key={d.date} data-full={full || undefined}>
                  <time dateTime={d.date} className={s.depDate}>
                    {dateFmt.format(new Date(`${d.date}T00:00:00Z`))}
                  </time>
                  <span className={s.depDest}>{d.dest}</span>
                  <span className={s.depSeats}>{full ? "Penuh" : `${d.seats} kursi tersisa`}</span>
                </li>
              );
            })}
          </ol>
          <div className={s.harbor}>
            <Image src="/images/travel/harbor.png" alt="Pelabuhan Labuan Bajo dengan kapal-kapal di teluk dan perbukitan" fill sizes="100vw" className={s.cover} />
            <p className={s.harborText} aria-hidden>
              SAMPAI JUMPA DI PELABUHAN
            </p>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span>© Jelajah Timur — Labuan Bajo</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
