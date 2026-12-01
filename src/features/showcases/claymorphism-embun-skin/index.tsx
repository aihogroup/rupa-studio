import Image from "next/image";
import { Fredoka } from "next/font/google";
import { Droplets, Leaf, Rabbit, ShieldCheck, Sparkles } from "lucide-react";
import { idr, products } from "./content";
import { ClayBottle } from "./clay-bottle";
import { SkinQuiz } from "./skin-quiz";
import s from "./styles.module.css";

const font = Fredoka({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

const promises = [
  { icon: Leaf, title: "Bahan lokal", body: "Centella Jawa, air kelapa Bali, dan rumput laut Sulawesi." },
  { icon: Rabbit, title: "Tanpa uji hewan", body: "Formula diuji dermatologis pada relawan." },
  { icon: ShieldCheck, title: "BPOM & halal", body: "Seluruh produk terdaftar dan bersertifikat." },
  { icon: Droplets, title: "Tanpa pewangi", body: "Aman untuk kulit sensitif & ibu hamil." },
];

export default function EmbunSkin() {
  return (
    <div className={`${s.root} ${font.className}`}>
      <header className={`${s.container} ${s.header}`}>
        <a href="#top" className={s.logo}>
          <span aria-hidden className={s.logoBlob} /> embun
        </a>
        <nav aria-label="Navigasi Embun Skin">
          <ul className={s.nav}>
            <li><a href="#kuis">Kuis kulit</a></li>
            <li><a href="#produk">Produk</a></li>
            <li><a href="#janji">Janji kami</a></li>
          </ul>
        </nav>
        <a href="#kuis" className={s.btnSmall}>
          <Sparkles size={16} aria-hidden /> Kuis
        </a>
      </header>

      <main id="top">
        <section className={`${s.container} ${s.hero}`} aria-labelledby="es-hero">
          <div className={s.heroText}>
            <p className={s.chip}>Skincare lembut untuk iklim tropis</p>
            <h1 id="es-hero">
              Kulit sehat itu{" "}
              <span className={s.nowrap}>
                <span className={s.squish}>empuk</span>,
              </span>{" "}
              bukan rumit.
            </h1>
            <p className={s.lead}>Rutinitas 4 langkah yang diracik dari bahan Nusantara. Jawab 2 pertanyaan, kami susunkan untuk Anda.</p>
            <div className={s.actions}>
              <a href="#kuis" className={s.btn}>Mulai kuis kulit</a>
              <a href="#produk" className={s.btnGhost}>Lihat produk</a>
            </div>
          </div>

          <div className={s.heroArt}>
            <div className={`${s.clay} ${s.photoCard}`}>
              <Image src="/images/beauty/cream.png" alt="Perempuan mengoleskan krim wajah dengan latar merah muda" fill priority sizes="(min-width: 960px) 420px, 80vw" className={s.cover} />
            </div>
            <span className={`${s.floater} ${s.f1}`}><ClayBottle shape="dropper" tint={["#FFD1E0", "#F49AB8"]} size={88} /></span>
            <span className={`${s.floater} ${s.f2}`}><ClayBottle shape="jar" tint={["#FFFFFF", "#E7DDF0"]} size={80} /></span>
            <span className={`${s.floater} ${s.f3}`}><ClayBottle shape="tube" tint={["#FFF2A8", "#F3D24E"]} size={72} /></span>
            <div className={`${s.clay} ${s.ratingCard}`} aria-hidden>
              <strong>4,9</strong>
              <span>★★★★★</span>
              <small>12rb ulasan</small>
            </div>
          </div>
        </section>

        <section id="kuis" className={`${s.container} ${s.section}`} aria-labelledby="es-quiz">
          <div className={s.sectionHead}>
            <h2 id="es-quiz">Kuis kulit 30 detik</h2>
            <p>Tanpa daftar akun. Hasilnya langsung muncul di sini.</p>
          </div>
          <SkinQuiz />
        </section>

        <section id="produk" className={`${s.container} ${s.section}`} aria-labelledby="es-products">
          <div className={s.sectionHead}>
            <h2 id="es-products">Semua produk</h2>
            <p>Delapan formula, satu filosofi: cukup yang kulit butuhkan.</p>
          </div>
          <ul className={s.productGrid}>
            {products.map((p) => (
              <li key={p.id} className={`${s.clay} ${s.product}`} style={{ "--t1": p.tint[0], "--t2": p.tint[1] } as React.CSSProperties}>
                <div className={s.productStage}>
                  <ClayBottle shape={p.shape} tint={p.tint} />
                </div>
                <small>{p.step}</small>
                <h3>{p.name}</h3>
                <p>{p.note}</p>
                <div className={s.productFoot}>
                  <data value={p.price}>{idr.format(p.price)}</data>
                  <span className={s.size}>30 ml</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="janji" className={`${s.container} ${s.section} ${s.promise}`} aria-labelledby="es-promise">
          <div className={`${s.clay} ${s.photoWide}`}>
            <Image src="/images/beauty/routine.png" alt="Perempuan berhanduk memakai masker wajah di depan cermin" fill sizes="(min-width: 960px) 520px, 92vw" className={s.cover} />
          </div>
          <div>
            <h2 id="es-promise">Janji kecil yang kami pegang</h2>
            <ul className={s.promiseList}>
              {promises.map(({ icon: Icon, title, body }) => (
                <li key={title} className={s.clay}>
                  <span className={s.iconBlob} aria-hidden><Icon size={22} /></span>
                  <div>
                    <strong>{title}</strong>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className={`${s.container} ${s.footer}`}>
        <span>© Embun Skin</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
