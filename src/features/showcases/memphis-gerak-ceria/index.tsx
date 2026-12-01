import Image from "next/image";
import { Rubik } from "next/font/google";
import { ClassSchedule } from "./class-schedule";
import { plans } from "./content";
import s from "./styles.module.css";

const font = Rubik({ subsets: ["latin"], weight: ["400", "500", "700", "900"], display: "swap" });

/** Decorative Memphis shapes: squiggle, zigzag, dots, triangle, circle. */
function Shapes() {
  return (
    <div className={s.shapes} aria-hidden>
      <svg className={`${s.shape} ${s.squiggle}`} viewBox="0 0 120 30">
        <path d="M2 15c10-14 20 14 30 0s20 14 30 0 20 14 30 0 20 14 26 0" />
      </svg>
      <svg className={`${s.shape} ${s.zigzag}`} viewBox="0 0 100 24">
        <path d="M2 20 14 4l12 16 12-16 12 16 12-16 12 16 12-16" />
      </svg>
      <span className={`${s.shape} ${s.dots}`} />
      <span className={`${s.shape} ${s.triangle}`} />
      <span className={`${s.shape} ${s.ring}`} />
    </div>
  );
}

/**
 * Memphis Design: playful 80s geometry — clashing primaries, squiggles,
 * zigzags, dot grids, thick outlines and offset solid shadows.
 */
export default function GerakCeria() {
  return (
    <div className={`${s.root} ${font.className}`}>
      <header className={s.header}>
        <a href="#top" className={s.logo}>
          gerak<span>ceria</span>
        </a>
        <nav aria-label="Navigasi Gerak Ceria">
          <ul className={s.nav}>
            <li><a href="#jadwal">Jadwal</a></li>
            <li><a href="#member">Member</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="gc-hero">
          <Shapes />
          <div className={s.heroText}>
            <p className={s.sticker}>Studio kebugaran · Yogyakarta</p>
            <h1 id="gc-hero">
              Olahraga
              <br />
              itu <mark>seru</mark>,
              <br />
              bukan siksaan!
            </h1>
            <p className={s.lead}>Zumba, pilates, HIIT, dan body combat — 26 kelas setiap minggu, dipandu pelatih yang selalu bikin senyum.</p>
            <a href="#jadwal" className={s.btn}>
              Lihat jadwal ✦
            </a>
          </div>
          <div className={s.heroPhoto}>
            <Image src="/images/fitness/hero.png" alt="Kelas kebugaran berlatih squat di studio berdinding bata" fill priority sizes="(min-width: 960px) 520px, 90vw" className={s.cover} />
          </div>
        </section>

        <section id="jadwal" className={s.section} aria-labelledby="gc-sched">
          <h2 id="gc-sched" className={s.h2}>
            Jadwal <span>minggu ini</span>
          </h2>
          <ClassSchedule />
        </section>

        <section className={`${s.section} ${s.gallery}`} aria-label="Suasana studio">
          <div className={s.galleryPhoto} data-tilt="left">
            <Image src="/images/fitness/stretch.png" alt="Peserta kelas melakukan lunge di atas matras oranye" fill sizes="(min-width: 760px) 45vw, 90vw" className={s.cover} />
          </div>
          <div className={s.galleryPhoto} data-tilt="right">
            <Image src="/images/fitness/dumbbell.png" alt="Pelatih memandu kelas dengan dumbel di studio berlantai kayu" fill sizes="(min-width: 760px) 45vw, 90vw" className={s.cover} />
          </div>
        </section>

        <section id="member" className={s.section} aria-labelledby="gc-plans">
          <h2 id="gc-plans" className={s.h2}>
            Pilih <span>paket</span>
          </h2>
          <ul className={s.plans}>
            {plans.map((p) => (
              <li key={p.name} className={s.plan} data-featured={p.featured || undefined}>
                {p.featured && <span className={s.badge}>Favorit!</span>}
                <h3>{p.name}</h3>
                <p className={s.price}>
                  {p.price} <small>{p.per}</small>
                </p>
                <ul>
                  {p.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={s.footer}>
        <span>© Gerak Ceria Studio</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
