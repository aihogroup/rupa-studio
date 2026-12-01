import Image from "next/image";
import { Inter_Tight } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { partners, practices, publications } from "./content";
import { FeeEstimator } from "./fee-estimator";
import s from "./styles.module.css";

const font = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "700", "800"], display: "swap" });

const monthFmt = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" });

/**
 * Swiss / International Typographic Style: a strict 12-column grid, flush-left
 * sans-serif type, generous negative space, numbered sections and a single
 * signal color. Hierarchy comes from scale and position, not decoration.
 */
export default function AdiwangsaRekan() {
  return (
    <div className={`${s.root} ${font.className}`}>
      <header className={s.header}>
        <div className={s.grid}>
          <a href="#top" className={s.logo}>
            Adiwangsa
            <br />& Rekan
          </a>
          <nav aria-label="Navigasi Adiwangsa & Rekan" className={s.nav}>
            <ul>
              <li><a href="#praktik">01 Praktik</a></li>
              <li><a href="#partner">02 Partner</a></li>
              <li><a href="#biaya">03 Biaya</a></li>
              <li><a href="#publikasi">04 Publikasi</a></li>
            </ul>
          </nav>
          <a href="#biaya" className={s.headerCta}>Konsultasi →</a>
        </div>
      </header>

      <main id="top">
        <section className={`${s.grid} ${s.hero}`} aria-labelledby="ar-hero">
          <p className={s.meta}>
            Firma hukum
            <br />
            Jakarta — Surabaya
            <br />
            Sejak 1998
          </p>
          <h1 id="ar-hero" className={s.display}>
            Hukum
            <br />
            yang jelas
            <br />
            <span className={s.red}>untuk bisnis</span>
            <br />
            yang tumbuh.
          </h1>
          <div className={s.heroPhoto}>
            <Image src="/images/law/hero.png" alt="Pengacara berdiskusi dengan dua klien di meja kantor" fill priority sizes="(min-width: 960px) 40vw, 100vw" className={s.cover} />
          </div>
          <dl className={s.figures}>
            {[
              ["27", "tahun praktik"],
              ["64", "advokat"],
              ["1.900+", "perkara selesai"],
              ["92%", "klien kembali"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="praktik" className={`${s.grid} ${s.section}`} aria-labelledby="ar-practice">
          <header className={s.sectionLabel}>
            <span>01</span>
            <h2 id="ar-practice">Bidang praktik</h2>
          </header>
          {/* Native <details>: accessible and functional without JavaScript. */}
          <ol className={s.index}>
            {practices.map((p, i) => (
              <li key={p.id}>
                <details open={i === 0} name="praktik">
                  <summary>
                    <span className={s.no}>{p.no}</span>
                    <span className={s.title}>{p.title}</span>
                    <span className={s.plus} aria-hidden />
                  </summary>
                  <div className={s.panel}>
                    <p>{p.summary}</p>
                    <div>
                      <span className={s.kicker}>Ketua tim</span>
                      <p>{p.lead}</p>
                    </div>
                    <div>
                      <span className={s.kicker}>Perkara terpilih</span>
                      <ul>
                        {p.matters.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </section>

        <section id="partner" className={`${s.grid} ${s.section}`} aria-labelledby="ar-partners">
          <header className={s.sectionLabel}>
            <span>02</span>
            <h2 id="ar-partners">Partner</h2>
          </header>
          <div className={s.partnerPhoto}>
            <Image src="/images/law/scales.png" alt="Timbangan keadilan dan palu hakim di atas meja kayu" fill sizes="(min-width: 960px) 25vw, 100vw" className={s.cover} />
          </div>
          <table className={s.table}>
            <caption className={s.srOnly}>Daftar partner firma</caption>
            <thead>
              <tr>
                <th scope="col">Nama</th>
                <th scope="col">Posisi</th>
                <th scope="col">Fokus</th>
                <th scope="col">Bergabung</th>
              </tr>
            </thead>
            <tbody>
              {partners.map((p) => (
                <tr key={p.name}>
                  <th scope="row">{p.name}</th>
                  <td>{p.role}</td>
                  <td>{p.focus}</td>
                  <td>{p.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="biaya" className={`${s.grid} ${s.section} ${s.inverse}`} aria-labelledby="ar-fee">
          <header className={s.sectionLabel}>
            <span>03</span>
            <h2 id="ar-fee">Estimasi biaya</h2>
          </header>
          <p className={s.feeIntro}>
            Transparan sejak awal. Pilih bidang, perkirakan jam kerja, dan tingkat urgensi — angka berubah seketika.
          </p>
          <FeeEstimator />
        </section>

        <section id="publikasi" className={`${s.grid} ${s.section}`} aria-labelledby="ar-pubs">
          <header className={s.sectionLabel}>
            <span>04</span>
            <h2 id="ar-pubs">Publikasi</h2>
          </header>
          <ul className={s.pubs}>
            {publications.map((p) => (
              <li key={p.title}>
                <a href="#publikasi">
                  <time dateTime={p.date}>{monthFmt.format(new Date(`${p.date}-01T00:00:00Z`))}</time>
                  <span className={s.kicker}>{p.tag}</span>
                  <span className={s.pubTitle}>{p.title}</span>
                  <ArrowUpRight size={24} aria-hidden className={s.pubIcon} />
                </a>
              </li>
            ))}
          </ul>
          <div className={s.bookPhoto}>
            <Image src="/images/law/book.png" alt="Buku hukum bersampul kulit dengan lambang timbangan" fill sizes="(min-width: 960px) 25vw, 100vw" className={s.cover} />
          </div>
        </section>
      </main>

      <footer className={`${s.grid} ${s.footer}`}>
        <span>Adiwangsa & Rekan</span>
        <span>Jl. Sudirman Kav. 52, Jakarta</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
