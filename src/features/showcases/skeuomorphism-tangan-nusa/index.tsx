import Image from "next/image";
import { Fraunces, Karla } from "next/font/google";
import { Hand, Leaf, MapPin } from "lucide-react";
import { Configurator } from "./configurator";
import s from "./styles.module.css";

const serif = Fraunces({ subsets: ["latin"], weight: ["400", "600", "700"], style: ["normal", "italic"], display: "swap", variable: "--tn-serif" });
const sans = Karla({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

const products = [
  { name: "Keranjang Rotan Lombok", price: "Rp 285.000", img: "/images/craft/baskets.png", alt: "Tumpukan keranjang anyaman rotan", origin: "Lombok, NTB", rotate: -2 },
  { name: "Tatakan Anyam Bundar", price: "Rp 95.000", img: "/images/craft/rattan.png", alt: "Tatakan anyaman rotan bundar di atas meja kayu", origin: "Cirebon, Jabar", rotate: 1.5 },
  { name: "Panel Anyaman Bambu", price: "Rp 420.000", img: "/images/craft/weave.png", alt: "Detail anyaman bambu yang sedang dikerjakan", origin: "Tasikmalaya, Jabar", rotate: -1 },
];

export default function TanganNusa() {
  return (
    <div className={`${s.root} ${sans.className} ${serif.variable}`}>
      <header className={s.leatherBar}>
        <div className={`${s.container} ${s.headerInner}`}>
          <a href="#top" className={s.logo}>
            <span className={s.seal} aria-hidden>TN</span>
            Tangan Nusa
          </a>
          <nav aria-label="Navigasi Tangan Nusa">
            <ul className={s.nav}>
              <li><a href="#koleksi">Koleksi</a></li>
              <li><a href="#cerita">Cerita</a></li>
              <li><a href="#pesan">Pesan Custom</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className={`${s.container} ${s.hero}`} aria-labelledby="tn-hero">
          <div className={s.paper}>
            <span className={s.tape} aria-hidden />
            <p className={s.stamp}>Buatan tangan · Sejak 1998</p>
            <h1 id="tn-hero">
              Setiap goresan punya <em>cerita</em>.
            </h1>
            <p className={s.lead}>
              Gerabah, anyaman, dan kriya dari 140 pengrajin di 9 provinsi. Dibuat perlahan, dikirim dengan hati-hati.
            </p>
            <div className={s.actions}>
              <a href="#koleksi" className={s.brassBtn}>Lihat Koleksi</a>
              <a href="#pesan" className={s.woodBtn}>Pesan Custom</a>
            </div>
          </div>
          <figure className={s.polaroid} style={{ "--rot": "3deg" } as React.CSSProperties}>
            <div className={s.polaroidImg}>
              <Image src="/images/craft/hero.png" alt="Tangan pengrajin membentuk gerabah di roda putar" fill priority sizes="(min-width: 960px) 420px, 80vw" className={s.cover} />
            </div>
            <figcaption>Pak Darto, Kasongan — 32 tahun di roda putar</figcaption>
          </figure>
        </section>

        <section id="koleksi" className={s.container} aria-labelledby="tn-collection">
          <h2 id="tn-collection" className={s.h2}>Rak koleksi</h2>
          <div className={s.shelf}>
            <ul className={s.products}>
              {products.map((p) => (
                <li key={p.name} className={s.product} style={{ "--rot": `${p.rotate}deg` } as React.CSSProperties}>
                  <div className={s.polaroidImg}>
                    <Image src={p.img} alt={p.alt} fill sizes="(min-width: 960px) 320px, 80vw" className={s.cover} />
                  </div>
                  <h3>{p.name}</h3>
                  <p className={s.origin}>
                    <MapPin size={14} aria-hidden /> {p.origin}
                  </p>
                  <span className={s.priceTag}>{p.price}</span>
                </li>
              ))}
            </ul>
            <div className={s.plank} aria-hidden />
          </div>
        </section>

        <section id="cerita" className={`${s.container} ${s.story}`} aria-labelledby="tn-story">
          <figure className={s.polaroid} style={{ "--rot": "-2.5deg" } as React.CSSProperties}>
            <div className={s.polaroidImg}>
              <Image src="/images/craft/potter.png" alt="Tangan berlumur tanah liat membentuk mangkuk" fill sizes="(min-width: 960px) 380px, 80vw" className={s.cover} />
            </div>
            <figcaption>Tanah liat Kasongan, dibakar 900°C</figcaption>
          </figure>
          <div className={s.notebook}>
            <h2 id="tn-story" className={s.h2}>Dari tangan, untuk rumah Anda</h2>
            <p>
              Kami bekerja langsung dengan sanggar di desa. 60% harga jual kembali ke pengrajin, dan setiap produk diberi kartu
              bertanda tangan pembuatnya.
            </p>
            <ul className={s.values}>
              <li><Hand size={20} aria-hidden /> 100% buatan tangan, bukan pabrik</li>
              <li><Leaf size={20} aria-hidden /> Bahan alami & pewarna tumbuhan</li>
              <li><MapPin size={20} aria-hidden /> Asal-usul tercatat di setiap produk</li>
            </ul>
          </div>
        </section>

        <section id="pesan" className={s.container} aria-labelledby="tn-custom">
          <h2 id="tn-custom" className={s.h2}>Meja kerja pesanan custom</h2>
          <Configurator />
        </section>
      </main>

      <footer className={`${s.leatherBar} ${s.footer}`}>
        <div className={s.container}>
          <p>Tangan Nusa · Brand fiktif untuk demo desain.</p>
        </div>
      </footer>
    </div>
  );
}
