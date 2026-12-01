import Image from "next/image";
import { Newsreader, Playfair_Display } from "next/font/google";
import { idrShort, units } from "./content";
import { MortgageCalculator } from "./mortgage-calculator";
import s from "./styles.module.css";

const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "700", "900"], style: ["normal", "italic"], variable: "--gl-display", display: "swap" });
const text = Newsreader({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--gl-text", display: "swap" });

/**
 * Editorial / Magazine layout: masthead, cover story, drop cap, multi-column
 * body copy, pull quotes, captions and folios — content-first storytelling.
 */
export default function GriyaLamtoro() {
  return (
    <div className={`${s.root} ${display.variable} ${text.variable}`}>
      <header className={s.masthead}>
        <div className={s.container}>
          <div className={s.mastTop}>
            <span>Edisi 12 · Desember</span>
            <span>Kawasan hunian di Bogor Selatan</span>
          </div>
          <a href="#top" className={s.wordmark}>
            Griya Lamtoro
          </a>
          <nav aria-label="Navigasi Griya Lamtoro">
            <ul className={s.nav}>
              <li><a href="#cerita">Cerita</a></li>
              <li><a href="#unit">Tipe Unit</a></li>
              <li><a href="#kpr">Simulasi KPR</a></li>
              <li><a href="#kunjungi">Kunjungi</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="top">
        <article>
          <section className={`${s.container} ${s.cover}`} aria-labelledby="gl-cover">
            <figure className={s.coverFigure}>
              <div className={s.coverPhoto}>
                <Image src="/images/property/villa.png" alt="Rumah modern minimalis dengan kolam renang di halaman depan" fill priority sizes="(min-width: 1100px) 1060px, 100vw" className={s.img} />
              </div>
              <figcaption>Rumah contoh tipe Trembesi, dipotret pukul 16.40.</figcaption>
            </figure>
            <div className={s.coverText}>
              <p className={s.overline}>Laporan utama</p>
              <h1 id="gl-cover" className={s.headline}>
                Rumah yang <em>bernapas</em> bersama bukit.
              </h1>
              <p className={s.dek}>
                Seratus dua puluh rumah di lahan 14 hektare, separuhnya dibiarkan menjadi hutan lamtoro. Kami menulis ulang arti tinggal di pinggir kota.
              </p>
              <p className={s.byline}>Oleh Tim Redaksi · 6 menit baca</p>
            </div>
          </section>

          <section id="cerita" className={`${s.container} ${s.story}`} aria-label="Cerita kawasan">
            <div className={s.columns}>
              <p className={s.dropcap}>
                Pagi di Lamtoro dimulai dengan kabut yang turun dari Gunung Salak. Jalan setapak berbatu menghubungkan setiap rumah dengan kebun bersama, dan
                tidak ada satu pun pagar tinggi yang memutus pandangan. Arsitek kami, Laksmi Hadiprana, menyebutnya &ldquo;kampung yang dirancang ulang&rdquo;.
              </p>
              <p>
                Setiap unit menghadap utara–selatan agar cahaya masuk tanpa panas berlebih. Atap ditanami rumput, air hujan ditampung untuk menyiram taman,
                dan panel surya menanggung hingga 60% kebutuhan listrik harian. Hasilnya: tagihan bulanan yang lebih ringan dan udara yang tetap sejuk tanpa
                pendingin ruangan sepanjang hari.
              </p>
              <blockquote className={s.pull}>
                <p>&ldquo;Kami tidak membangun rumah di tengah alam. Kami menyisakan alam di antara rumah.&rdquo;</p>
                <footer>— Laksmi Hadiprana, arsitek kepala</footer>
              </blockquote>
              <p>
                Stasiun Bogor berjarak 18 menit, akses tol Bocimi 6 menit. Di dalam kawasan ada sekolah alam, klinik, pasar akhir pekan, dan jalur lari 3,2
                kilometer yang mengitari danau resapan. Seluruh utilitas ditanam di bawah tanah, sehingga langit tetap bersih dari kabel.
              </p>
              <p>
                Tahap pertama sudah dihuni 46 keluarga. Tahap kedua, yang dibuka bulan ini, menawarkan tiga tipe rumah dengan pilihan material lokal: batu
                candi, kayu jati bersertifikat, dan terakota dari Plered.
              </p>
            </div>
          </section>
        </article>

        <section id="unit" className={`${s.container} ${s.section}`} aria-labelledby="gl-units">
          <header className={s.sectionHead}>
            <p className={s.overline}>Tipe unit</p>
            <h2 id="gl-units">Tiga cara untuk pulang</h2>
          </header>
          <ol className={s.units}>
            {units.map((u, i) => (
              <li key={u.id} className={s.unit}>
                <div className={s.unitPhoto}>
                  <Image src={u.image} alt={u.alt} fill sizes="(min-width: 960px) 33vw, 100vw" className={s.img} />
                </div>
                <span className={s.folio}>0{i + 1}</span>
                <h3>
                  {u.name} <em>{u.type}</em>
                </h3>
                <dl className={s.specs}>
                  <div><dt>Luas tanah</dt><dd>{u.land} m²</dd></div>
                  <div><dt>Luas bangunan</dt><dd>{u.building} m²</dd></div>
                  <div><dt>Kamar tidur</dt><dd>{u.beds}</dd></div>
                  <div><dt>Mulai</dt><dd>{idrShort(u.price)}</dd></div>
                </dl>
              </li>
            ))}
          </ol>
        </section>

        <section id="kpr" className={`${s.container} ${s.section} ${s.kpr}`} aria-labelledby="gl-kpr">
          <header className={s.sectionHead}>
            <p className={s.overline}>Hitung-hitungan</p>
            <h2 id="gl-kpr">Simulasi KPR</h2>
            <p className={s.dek}>Geser uang muka dan pilih tenor. Hasilnya diperbarui saat Anda mengubah angka.</p>
          </header>
          <MortgageCalculator />
        </section>

        <section id="kunjungi" className={`${s.container} ${s.section} ${s.visit}`} aria-labelledby="gl-visit">
          <h2 id="gl-visit">
            Datang di akhir pekan, <em>minum kopi di beranda contoh.</em>
          </h2>
          <p>Sabtu–Minggu, 09.00–17.00. Jl. Raya Lamtoro No. 1, Caringin, Bogor.</p>
          <a href="#kpr" className={s.btn}>Jadwalkan kunjungan</a>
        </section>
      </main>

      <footer className={`${s.container} ${s.footer}`}>
        <span>Griya Lamtoro — Edisi 12</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
