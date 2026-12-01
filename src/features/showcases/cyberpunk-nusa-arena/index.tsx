import Image from "next/image";
import { Orbitron, Share_Tech_Mono } from "next/font/google";
import { Bracket } from "./bracket";
import { booths, idr, schedule } from "./content";
import s from "./styles.module.css";

const display = Orbitron({ subsets: ["latin"], weight: ["500", "700", "900"], variable: "--na-display", display: "swap" });
const mono = Share_Tech_Mono({ subsets: ["latin"], weight: "400", variable: "--na-mono", display: "swap" });

/**
 * Cyberpunk / Synthwave: deep violet-black, magenta + cyan neon glow, clipped
 * corners, scanlines, glitch type and a retro perspective grid horizon.
 */
export default function NusaArena() {
  return (
    <div className={`${s.root} ${display.variable} ${mono.variable}`}>
      <div className={s.scanlines} aria-hidden />

      <header className={s.header}>
        <a href="#top" className={s.logo}>
          NUSA<span>{"//"}</span>ARENA
        </a>
        <nav aria-label="Navigasi Nusa Arena">
          <ul className={s.nav}>
            <li><a href="#bracket">Bracket</a></li>
            <li><a href="#jadwal">Jadwal</a></li>
            <li><a href="#booth">Booth</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="na-hero">
          <div className={s.heroText}>
            <p className={s.terminal}>&gt; NUSA CUP 2026 // REGISTRASI DIBUKA_</p>
            <h1 id="na-hero" className={s.heroTitle}>
              <span className={s.glitch} data-text="MAIN">MAIN</span>
              <br />
              <span className={s.neonCyan}>DI ATAS</span>
              <br />
              PANGGUNG.
            </h1>
            <p className={s.lead}>Arena esports 1.200 kursi di Jakarta. 120 rig kompetitif, studio siaran, dan turnamen setiap akhir pekan.</p>
            <div className={s.actions}>
              <a href="#bracket" className={s.cutBtn}>Prediksi juara</a>
              <a href="#booth" className={s.ghostBtn}>Sewa booth</a>
            </div>
          </div>
          <div className={s.heroFrame}>
            <Image src="/images/gaming/hero.png" alt="Deretan komputer gaming dan kursi merah di arena esports bercahaya neon" fill priority sizes="(min-width: 960px) 520px, 92vw" className={s.cover} />
            <span className={s.hud} aria-hidden>
              LIVE ● 18.420 PENONTON
            </span>
          </div>
        </section>

        <div className={s.horizon} aria-hidden />

        <section id="bracket" className={s.section} aria-labelledby="na-bracket">
          <h2 id="na-bracket" className={s.h2}>
            <span>01</span> Bracket Nusa Cup
          </h2>
          <Bracket />
        </section>

        <section id="jadwal" className={s.section} aria-labelledby="na-sched">
          <h2 id="na-sched" className={s.h2}>
            <span>02</span> Jadwal
          </h2>
          <div className={s.schedGrid}>
            <ol className={s.schedule}>
              {schedule.map((m) => (
                <li key={m.title}>
                  <span className={s.day}>{m.day}</span>
                  <span className={s.time}>{m.time} WIB</span>
                  <strong>{m.title}</strong>
                  <span className={s.game}>{m.game}</span>
                </li>
              ))}
            </ol>
            <div className={s.sideFrame}>
              <Image src="/images/gaming/players.png" alt="Para pemain berkonsentrasi di depan monitor saat turnamen" fill sizes="(min-width: 960px) 40vw, 92vw" className={s.cover} />
            </div>
          </div>
        </section>

        <section id="booth" className={s.section} aria-labelledby="na-booth">
          <h2 id="na-booth" className={s.h2}>
            <span>03</span> Sewa booth
          </h2>
          <ul className={s.booths}>
            {booths.map((b) => (
              <li key={b.id} className={s.boothCard}>
                <h3>{b.label}</h3>
                <p>{b.spec}</p>
                <strong>
                  {idr.format(b.price)}
                  <small>/jam</small>
                </strong>
              </li>
            ))}
          </ul>
          <div className={s.wideFrame}>
            <Image src="/images/gaming/rigs.png" alt="Barisan rig gaming dengan keyboard menyala merah" fill sizes="100vw" className={s.cover} />
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span>© NUSA ARENA — JAKARTA</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
