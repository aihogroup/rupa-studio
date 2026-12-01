import Image from "next/image";
import { Archivo_Black, Work_Sans } from "next/font/google";
import { Clock, Flame, MapPin, Star } from "lucide-react";
import { marquee } from "./content";
import { MenuSection } from "./menu-section";
import s from "./styles.module.css";

const display = Archivo_Black({ subsets: ["latin"], weight: "400", display: "swap", variable: "--bb-display" });
const body = Work_Sans({ subsets: ["latin"], weight: ["400", "600", "800"], display: "swap" });

export default function BakarBareng() {
  return (
    <div className={`${s.root} ${body.className} ${display.variable}`}>
      <div className={s.marquee} aria-label="Pengumuman">
        <div className={s.marqueeTrack}>
          {[0, 1].map((k) => (
            <p key={k} aria-hidden={k === 1 || undefined}>
              {marquee.map((m) => (
                <span key={m}>
                  {m} <Star size={14} aria-hidden />
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>

      <MenuSection
        hero={
          <section className={`${s.container} ${s.hero}`} aria-labelledby="bb-hero">
            <div>
              <p className={s.sticker}>
                <Flame size={16} aria-hidden /> Dibakar di atas arang
              </p>
              <h1 id="bb-hero" className={s.display}>
                BURGER BESAR.
                <br />
                <mark>RASA</mark> LEBIH BESAR.
              </h1>
              <p className={s.lead}>
                Smash burger lokal, sambal racikan sendiri, dan tempat nongkrong paling berisik di Jakarta Selatan.
              </p>
              <div className={s.actions}>
                <a href="#menu" className={`${s.btn} ${s.btnPink}`}>
                  Pesan Sekarang
                </a>
                <a href="#reservasi" className={`${s.btn} ${s.btnWhite}`}>
                  Reservasi Meja
                </a>
              </div>
            </div>
            <div className={s.heroArt}>
              <div className={s.photoBox}>
                <Image src="/images/restaurant/hero.png" alt="Dua burger keju besar dengan kentang goreng" fill priority sizes="(min-width: 960px) 520px, 92vw" className={s.cover} />
              </div>
              <div className={s.badge} aria-hidden>
                <span>4.9</span>★ 12rb ulasan
              </div>
            </div>
          </section>
        }
        extra={
          <>
            <section className={`${s.container} ${s.split}`} aria-labelledby="bb-chef">
              <div className={`${s.photoBox} ${s.tiltLeft}`}>
                <Image src="/images/restaurant/chef.png" alt="Koki memasak dengan api besar di dapur" fill sizes="(min-width: 960px) 480px, 92vw" className={s.cover} />
              </div>
              <div className={s.card}>
                <h2 id="bb-chef" className={s.display}>API. ASAP. SABAR.</h2>
                <p>
                  Setiap patty kami smash di plat besi 250°C, lalu disentuh asap arang kayu. Tidak ada jalan pintas — itu
                  sebabnya antrean kami panjang.
                </p>
                <ul className={s.facts}>
                  <li><strong>180 kg</strong> daging / hari</li>
                  <li><strong>12</strong> sambal racikan</li>
                  <li><strong>0</strong> pengawet</li>
                </ul>
              </div>
            </section>

            <section id="reservasi" className={`${s.container}`} aria-labelledby="bb-res">
              <div className={`${s.card} ${s.resCard}`}>
                <div>
                  <h2 id="bb-res" className={s.display}>NONGKRONG BARENG?</h2>
                  <p className={s.info}><MapPin size={18} aria-hidden /> Jl. Wijaya I No. 21, Jakarta Selatan</p>
                  <p className={s.info}><Clock size={18} aria-hidden /> Setiap hari 11.00 – 02.00</p>
                </div>
                <div className={s.photoStack}>
                  <div className={s.photoBox}>
                    <Image src="/images/restaurant/burgers.png" alt="Tiga burger mini dengan kentang goreng" fill sizes="240px" className={s.cover} />
                  </div>
                  <div className={s.photoBox}>
                    <Image src="/images/restaurant/plate.png" alt="Burger dan kentang goreng di piring" fill sizes="240px" className={s.cover} />
                  </div>
                </div>
              </div>
            </section>
          </>
        }
      />

      <footer className={`${s.container} ${s.footer}`}>
        <p className={s.display}>BAKAR BARENG</p>
        <small>Brand fiktif untuk demo desain · Dibuat dengan lapar.</small>
      </footer>
    </div>
  );
}
