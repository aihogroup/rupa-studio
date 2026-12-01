import Image from "next/image";
import { Inter } from "next/font/google";
import { ArrowRight } from "lucide-react";
import { steps } from "./content";
import { CourseList } from "./course-list";
import { NewsletterForm } from "./newsletter-form";
import s from "./styles.module.css";

const font = Inter({ subsets: ["latin"], display: "swap" });

export default function RuangTumbuh() {
  return (
    <div className={`${s.root} ${font.className}`}>
      <header className={`${s.container} ${s.header}`}>
        <a href="#top" className={s.logo}>
          <span aria-hidden className={s.logoDot} /> ruang tumbuh
        </a>
        <nav aria-label="Navigasi Ruang Tumbuh">
          <ul className={s.nav}>
            <li><a href="#kursus">Kursus</a></li>
            <li><a href="#cara">Cara belajar</a></li>
            <li><a href="#mentor">Mentor</a></li>
          </ul>
        </nav>
        <a href="#daftar" className={s.btn}>Daftar</a>
      </header>

      <main id="top">
        <section className={`${s.container} ${s.hero}`} aria-labelledby="rt-hero">
          <div>
            <h1 id="rt-hero">
              Belajar yang <span className={s.accent}>tenang</span>,<br />
              hasil yang nyata.
            </h1>
            <p className={s.lead}>120+ kursus praktis dari praktisi industri. Tanpa distraksi, tanpa iklan — hanya Anda dan materi.</p>
            <div className={s.actions}>
              <a href="#kursus" className={s.btn}>Jelajahi kursus <ArrowRight size={18} aria-hidden /></a>
              <a href="#cara" className={s.link}>Bagaimana cara kerjanya?</a>
            </div>
          </div>
          <div className={s.heroArt}>
            <div className={s.block} aria-hidden />
            <div className={s.heroPhoto}>
              <Image src="/images/education/hero.png" alt="Tiga mahasiswa belajar bersama di depan laptop" fill priority sizes="(min-width: 960px) 520px, 92vw" className={s.cover} />
            </div>
            <div className={s.floatStat} aria-hidden>
              <strong>94%</strong>
              <span>menyelesaikan kursus</span>
            </div>
          </div>
        </section>

        <section className={`${s.container} ${s.stats}`} aria-label="Statistik">
          <dl>
            {[
              ["48.000+", "pelajar aktif"],
              ["120", "kursus"],
              ["4,9/5", "rating rata-rata"],
              ["86", "mentor praktisi"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="kursus" className={s.container} aria-labelledby="rt-courses">
          <div className={s.sectionHead}>
            <h2 id="rt-courses">Kursus populer</h2>
            <p>Filter berdasarkan tingkat kemampuan Anda.</p>
          </div>
          <CourseList />
        </section>

        <section id="cara" className={s.container} aria-labelledby="rt-how">
          <div className={s.sectionHead}>
            <h2 id="rt-how">Tiga langkah sederhana</h2>
          </div>
          <ol className={s.steps}>
            {steps.map((st) => (
              <li key={st.n}>
                <span className={s.stepNum} aria-hidden>{st.n}</span>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="mentor" className={`${s.container} ${s.mentor}`} aria-labelledby="rt-mentor">
          <div className={s.mentorPhotos}>
            <div className={s.photo}>
              <Image src="/images/education/library.png" alt="Mentor mendampingi pelajar di perpustakaan" fill sizes="(min-width: 960px) 300px, 45vw" className={s.cover} />
            </div>
            <div className={s.photo}>
              <Image src="/images/education/steps.png" alt="Dua pelajar mengerjakan tugas di tangga kampus" fill sizes="(min-width: 960px) 300px, 45vw" className={s.cover} />
            </div>
          </div>
          <div>
            <h2 id="rt-mentor">Mentor yang benar-benar membalas.</h2>
            <p className={s.lead}>Setiap kursus punya sesi tanya jawab mingguan. Rata-rata pertanyaan dijawab dalam 6 jam.</p>
            <blockquote className={s.quote}>
              <p>“Saya pindah karier ke data analyst dalam 7 bulan. Materinya ringkas dan mentornya sabar.”</p>
              <footer>Fajar, 27 — Bandung</footer>
            </blockquote>
          </div>
        </section>

        <section id="daftar" className={`${s.container} ${s.cta}`} aria-labelledby="rt-cta">
          <h2 id="rt-cta">Mulai dengan 3 kursus gratis.</h2>
          <p>Masukkan email — kami kirim jalur belajar yang direkomendasikan.</p>
          <NewsletterForm />
        </section>
      </main>

      <footer className={`${s.container} ${s.footer}`}>
        <span>© Ruang Tumbuh</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
