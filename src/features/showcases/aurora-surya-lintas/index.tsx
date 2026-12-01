import Image from "next/image";
import { Outfit } from "next/font/google";
import { SavingsCalculator } from "./savings-calculator";
import s from "./styles.module.css";

const font = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], display: "swap" });

const steps = [
  { n: "01", title: "Survei atap gratis", body: "Drone memetakan atap dan bayangan dalam 30 menit." },
  { n: "02", title: "Desain & izin PLN", body: "Kami urus izin net-metering sampai meter ekspor-impor terpasang." },
  { n: "03", title: "Instalasi 2 hari", body: "Teknisi bersertifikat, garansi panel 25 tahun." },
  { n: "04", title: "Pantau dari ponsel", body: "Produksi listrik dan penghematan terlihat setiap saat." },
];

/**
 * Aurora / Mesh Gradient UI: slow-drifting blurred color fields, soft glowing
 * cards with gradient borders, gradient text and airy light typography.
 */
export default function SuryaLintas() {
  return (
    <div className={`${s.root} ${font.className}`}>
      <div className={s.aurora} aria-hidden>
        <span className={s.b1} />
        <span className={s.b2} />
        <span className={s.b3} />
      </div>

      <header className={s.header}>
        <a href="#top" className={s.logo}>
          <span className={s.sun} aria-hidden /> surya lintas
        </a>
        <nav aria-label="Navigasi Surya Lintas">
          <ul className={s.nav}>
            <li><a href="#hitung">Hitung</a></li>
            <li><a href="#cara">Cara kerja</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="sl-hero">
          <div>
            <p className={s.chip}>Panel surya atap · cicilan 0%</p>
            <h1 id="sl-hero">
              Matahari membayar
              <br />
              <span className={s.gradientText}>tagihan listrik Anda.</span>
            </h1>
            <p className={s.lead}>Pasang panel surya di rumah atau ruko, hemat hingga 80% tagihan PLN, dan pantau produksinya langsung dari ponsel.</p>
            <a href="#hitung" className={s.btn}>
              Hitung penghematan
            </a>
          </div>
          <div className={`${s.glow} ${s.heroCard}`}>
            <div className={s.heroPhoto}>
              <Image src="/images/solar/hero.png" alt="Teknisi berhelm memasang panel surya di atap" fill priority sizes="(min-width: 960px) 480px, 92vw" className={s.cover} />
            </div>
            <div className={s.liveRow} aria-hidden>
              <span className={s.pulse} /> Produksi hari ini <strong>18,4 kWh</strong>
            </div>
          </div>
        </section>

        <section id="hitung" className={s.section} aria-labelledby="sl-calc">
          <h2 id="sl-calc" className={s.h2}>
            Berapa yang bisa Anda <span className={s.gradientText}>hemat?</span>
          </h2>
          <SavingsCalculator />
        </section>

        <section id="cara" className={s.section} aria-labelledby="sl-how">
          <h2 id="sl-how" className={s.h2}>
            Cara kerja
          </h2>
          <div className={s.howGrid}>
            <ol className={s.steps}>
              {steps.map((st) => (
                <li key={st.n} className={s.glow}>
                  <span className={s.stepNo}>{st.n}</span>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{st.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={s.photoStack}>
              <div className={`${s.glow} ${s.stackPhoto}`}>
                <Image src="/images/solar/roof.png" alt="Panel surya terpasang rapi di atap genteng" fill sizes="(min-width: 960px) 40vw, 92vw" className={s.cover} />
              </div>
              <div className={`${s.glow} ${s.stackPhoto} ${s.stackSmall}`}>
                <Image src="/images/solar/carry.png" alt="Teknisi membawa panel surya di atas atap" fill sizes="(min-width: 960px) 20vw, 50vw" className={s.cover} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span>© Surya Lintas Energi</span>
        <span>Brand fiktif untuk demo desain. Angka bersifat estimasi.</span>
      </footer>
    </div>
  );
}
