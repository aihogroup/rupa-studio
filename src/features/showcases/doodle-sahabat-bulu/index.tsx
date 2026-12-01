import Image from "next/image";
import { Caveat, Nunito } from "next/font/google";
import { GroomingBooking } from "./grooming-booking";
import s from "./styles.module.css";

const hand = Caveat({ subsets: ["latin"], weight: ["600", "700"], variable: "--sb-hand", display: "swap" });
const body = Nunito({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--sb-body", display: "swap" });

function Paw({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={`${s.doodle} ${className ?? ""}`}>
      <path d="M22 40c2-8 18-9 21-1 3 7-3 13-10 12-8-1-13-5-11-11Z" />
      <path d="M14 30c-3-3-2-9 2-9s6 6 4 9-4 2-6 0Z" />
      <path d="M24 18c-1-5 2-9 5-8s4 7 2 10-6 2-7-2Z" />
      <path d="M38 18c1-5 5-8 8-6s1 8-2 10-6 0-6-4Z" />
      <path d="M48 30c2-4 7-4 8-1s-2 8-5 8-4-4-3-7Z" />
    </svg>
  );
}
function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={`${s.doodle} ${className ?? ""}`}>
      <path d="M32 54C14 41 6 31 9 21c3-9 15-10 22 0 6-10 19-9 23 0 4 10-5 21-22 33Z" />
    </svg>
  );
}
function Bone({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 40" aria-hidden className={`${s.doodle} ${className ?? ""}`}>
      <path d="M16 14c-6-8-15-1-10 5-5 5 2 13 8 7 8 1 40 1 50 0 6 6 13-2 8-7 5-6-4-13-10-5-10-1-36-1-46 0Z" />
    </svg>
  );
}

const services = [
  { title: "Grooming", body: "Mandi, potong bulu, kuku — sabar dan tanpa paksaan." },
  { title: "Klinik", body: "Vaksin, cek rutin, sterilisasi dengan dokter hewan berpengalaman." },
  { title: "Penitipan", body: "Kamar ber-AC, CCTV yang bisa kamu intip dari ponsel." },
];

/**
 * Hand-drawn Doodle: wobbly hand-drawn borders (irregular radii), sketchy
 * SVG doodles, handwritten headings, washi-tape photos and warm paper tone.
 */
export default function SahabatBulu() {
  return (
    <div className={`${s.root} ${hand.variable} ${body.variable}`}>
      <header className={s.header}>
        <a href="#top" className={s.logo}>
          Sahabat Bulu
          <Paw className={s.logoPaw} />
        </a>
        <nav aria-label="Navigasi Sahabat Bulu">
          <ul className={s.nav}>
            <li><a href="#booking">Booking</a></li>
            <li><a href="#layanan">Layanan</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="sb-hero">
          <div className={s.heroText}>
            <p className={s.note}>klinik & salon hewan · Malang</p>
            <h1 id="sb-hero">
              Bulu rapi,
              <br />
              hati senang! <Heart className={s.inlineHeart} />
            </h1>
            <p className={s.lead}>Groomer bersertifikat dan dokter hewan yang benar-benar sayang binatang. Anjingmu dan kucingmu aman di sini.</p>
            <a href="#booking" className={s.btn}>
              Booking grooming →
            </a>
          </div>
          <div className={s.heroArt}>
            <figure className={s.taped}>
              <div className={s.photo}>
                <Image src="/images/pets/hero.png" alt="Groomer merapikan bulu anjing Yorkshire Terrier" fill priority sizes="(min-width: 960px) 380px, 80vw" className={s.cover} />
              </div>
              <figcaption>Mochi habis potong rambut ✂️</figcaption>
            </figure>
            <Paw className={s.floatPaw} />
            <Bone className={s.floatBone} />
          </div>
        </section>

        <section id="booking" className={s.section} aria-labelledby="sb-book">
          <h2 id="sb-book" className={s.h2}>
            Booking grooming <span className={s.underline} aria-hidden />
          </h2>
          <GroomingBooking />
        </section>

        <section id="layanan" className={s.section} aria-labelledby="sb-svc">
          <h2 id="sb-svc" className={s.h2}>
            Layanan kami
          </h2>
          <ul className={s.services}>
            {services.map((sv, i) => (
              <li key={sv.title} className={s.sketch} data-tilt={i % 2 ? "r" : "l"}>
                <h3>{sv.title}</h3>
                <p>{sv.body}</p>
              </li>
            ))}
          </ul>
          <div className={s.polaroids}>
            <figure className={s.taped}>
              <div className={s.photo}>
                <Image src="/images/pets/vet.png" alt="Dokter hewan dan perawat memeriksa anjing di meja klinik" fill sizes="(min-width: 760px) 30vw, 80vw" className={s.cover} />
              </div>
              <figcaption>Cek rutin bareng drh. Ayu</figcaption>
            </figure>
            <figure className={s.taped}>
              <div className={s.photo}>
                <Image src="/images/pets/friends.png" alt="Kucing belang dan anjing kecil duduk berdampingan" fill sizes="(min-width: 760px) 30vw, 80vw" className={s.cover} />
              </div>
              <figcaption>Teman satu kamar penitipan</figcaption>
            </figure>
            <figure className={s.taped}>
              <div className={s.photo}>
                <Image src="/images/pets/pomeranian.png" alt="Dokter hewan memeriksa anjing pomeranian" fill sizes="(min-width: 760px) 30vw, 80vw" className={s.cover} />
              </div>
              <figcaption>Si kecil berani disuntik!</figcaption>
            </figure>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span>© Sahabat Bulu Pet Care</span>
        <span>Brand fiktif untuk demo desain.</span>
      </footer>
    </div>
  );
}
