import Image from "next/image";
import { Jost, Shippori_Mincho } from "next/font/google";
import { rituals } from "./content";
import { StayPlanner } from "./stay-planner";
import s from "./styles.module.css";

const serif = Shippori_Mincho({ subsets: ["latin"], weight: ["400", "600"], variable: "--rt-serif", display: "swap" });
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--rt-sans", display: "swap" });

/**
 * Japandi / Wabi-Sabi: Japanese restraint meets Scandinavian warmth. Muted,
 * imperfect natural tones, generous emptiness (ma), hairline dividers,
 * asymmetric balance and slow, quiet motion.
 */
export default function RumahTeduh() {
  return (
    <div className={`${s.root} ${serif.variable} ${sans.variable}`}>
      <header className={s.header}>
        <a href="#top" className={s.logo}>
          Rumah Teduh
        </a>
        <nav aria-label="Navigasi Rumah Teduh">
          <ul className={s.nav}>
            <li><a href="#kamar">Kamar</a></li>
            <li><a href="#ritual">Ritual</a></li>
            <li><a href="#kontak">Kontak</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="rt-hero">
          <div className={s.heroText}>
            <p className={s.small}>Ubud · Bali · 9 kamar</p>
            <h1 id="rt-hero">
              Tempat
              <br />
              untuk diam.
            </h1>
            <p className={s.lead}>Vila kecil di tepi lembah Ayung. Tanpa televisi, tanpa tergesa — hanya hutan, air, dan waktu yang melambat.</p>
          </div>
          <div className={s.heroPhoto}>
            <Image src="/images/hotel/hero.png" alt="Vila dengan kolam di tengah hutan tropis dilihat dari atas" fill priority sizes="(min-width: 960px) 44vw, 92vw" className={s.cover} />
          </div>
          <span className={s.enso} aria-hidden />
        </section>

        <section className={s.quote} aria-label="Filosofi">
          <p>
            &ldquo;Keindahan ada pada hal yang tidak sempurna,
            <br />
            tidak abadi, dan tidak lengkap.&rdquo;
          </p>
          <span>— wabi-sabi</span>
        </section>

        <section id="kamar" className={s.section} aria-labelledby="rt-rooms">
          <header className={s.sectionHead}>
            <span className={s.index}>01</span>
            <h2 id="rt-rooms">Kamar</h2>
          </header>
          <StayPlanner />
        </section>

        <section id="ritual" className={s.section} aria-labelledby="rt-ritual">
          <header className={s.sectionHead}>
            <span className={s.index}>02</span>
            <h2 id="rt-ritual">Ritual harian</h2>
          </header>
          <ol className={s.rituals}>
            {rituals.map((r) => (
              <li key={r.time}>
                <time>{r.time}</time>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="kontak" className={`${s.section} ${s.contact}`} aria-labelledby="rt-contact">
          <h2 id="rt-contact">Datanglah perlahan.</h2>
          <p>
            Jl. Raya Sayan, Ubud, Gianyar
            <br />
            Penjemputan dari bandara tersedia, 75 menit.
          </p>
        </section>
      </main>

      <footer className={s.footer}>
        <span>Rumah Teduh</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
