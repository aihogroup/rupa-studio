import Image from "next/image";
import { Lexend } from "next/font/google";
import { HardHat } from "lucide-react";
import { BuildPlanner } from "./build-planner";
import { phases } from "./content";
import { IsoBuilding } from "./iso-building";
import s from "./styles.module.css";

const font = Lexend({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

/**
 * Isometric 3D Illustration: everything sits on a 30° grid — SVG buildings,
 * isometric cards with depth faces, a dotted iso-grid backdrop and
 * construction-yellow accents.
 */
export default function BangunKokoh() {
  return (
    <div className={`${s.root} ${font.className}`}>
      <header className={s.header}>
        <a href="#top" className={s.logo}>
          <HardHat size={24} aria-hidden /> Bangun Kokoh
        </a>
        <nav aria-label="Navigasi Bangun Kokoh">
          <ul className={s.nav}>
            <li><a href="#rencana">Rencana</a></li>
            <li><a href="#tahap">Tahapan</a></li>
            <li><a href="#proyek">Proyek</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="bk-hero">
          <div>
            <p className={s.tag}>Kontraktor umum · 412 proyek selesai</p>
            <h1 id="bk-hero">Dari gambar kerja sampai kunci di tangan Anda.</h1>
            <p className={s.lead}>Rumah, ruko, dan gudang di Jabodetabek. Harga transparan per m², progres dilaporkan setiap minggu lengkap dengan foto.</p>
            <a href="#rencana" className={s.btn}>
              Rancang bangunan Anda
            </a>
          </div>
          <div className={s.heroArt}>
            <IsoBuilding floors={4} w={2} d={3.5} color={["#8d99ae", "#6c7a93", "#525e75"]} label="Ilustrasi isometrik gedung empat lantai dengan derek" />
          </div>
        </section>

        <section id="rencana" className={s.section} aria-labelledby="bk-plan">
          <h2 id="bk-plan" className={s.h2}>
            Simulator bangunan
          </h2>
          <p className={s.sub}>Pilih jenis dan jumlah lantai — gedung di sebelah akan &ldquo;dibangun&rdquo; langsung.</p>
          <BuildPlanner />
        </section>

        <section id="tahap" className={s.section} aria-labelledby="bk-phase">
          <h2 id="bk-phase" className={s.h2}>
            Tahapan proyek
          </h2>
          <ol className={s.phases}>
            {phases.map((p) => (
              <li key={p.n} className={s.isoCard}>
                <span className={s.phaseNo}>{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.weeks}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="proyek" className={s.section} aria-labelledby="bk-proj">
          <h2 id="bk-proj" className={s.h2}>
            Di lapangan
          </h2>
          <div className={s.gallery}>
            <figure className={s.isoPhoto}>
              <div className={s.photo}>
                <Image src="/images/construction/hero.png" alt="Pekerja konstruksi berhelm kuning bekerja di lokasi proyek" fill sizes="(min-width: 860px) 50vw, 92vw" className={s.cover} />
              </div>
              <figcaption>Ruko 4 lantai, Bekasi</figcaption>
            </figure>
            <figure className={s.isoPhoto}>
              <div className={s.photo}>
                <Image src="/images/construction/blueprint.png" alt="Dua pekerja berhelm dan rompi meninjau rangka besi" fill sizes="(min-width: 860px) 25vw, 92vw" className={s.cover} />
              </div>
              <figcaption>Pemeriksaan tulangan</figcaption>
            </figure>
            <figure className={s.isoPhoto}>
              <div className={s.photo}>
                <Image src="/images/construction/site.png" alt="Pekerja memasang bekisting beton di lokasi proyek" fill sizes="(min-width: 860px) 25vw, 92vw" className={s.cover} />
              </div>
              <figcaption>Bekisting & pengecoran</figcaption>
            </figure>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span>© PT Bangun Kokoh Sejahtera</span>
        <span>Brand fiktif untuk demo desain. Estimasi bukan penawaran resmi.</span>
      </footer>
    </div>
  );
}
