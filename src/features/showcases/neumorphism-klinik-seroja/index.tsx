import Image from "next/image";
import { Nunito } from "next/font/google";
import { Activity, Baby, Brain, HeartPulse, Pill, Smile, Stethoscope, Phone, MapPin, Clock } from "lucide-react";
import { BookingWidget } from "./booking-widget";
import { services, doctors, vitals, nav } from "./content";
import s from "./styles.module.css";

const font = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800"], display: "swap" });

const icons = { HeartPulse, Baby, Brain, Smile, Pill, Stethoscope } as const;

export default function KlinikSeroja() {
  return (
    <div className={`${s.root} ${font.className}`}>
      <header className={s.header}>
        <div className={s.container}>
          <nav aria-label="Navigasi Klinik Seroja" className={s.nav}>
            <a href="#top" className={s.logo}>
              <span className={s.logoMark} aria-hidden>
                <HeartPulse size={20} />
              </span>
              Klinik Seroja
            </a>
            <ul className={s.navLinks}>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
            <a href="#booking" className={s.btnPrimary}>
              Buat Janji
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className={`${s.container} ${s.hero}`} aria-labelledby="ks-hero">
          <div className={s.heroText}>
            <p className={s.pill}>
              <span className={s.dot} aria-hidden /> Buka hari ini · 07.00–21.00
            </p>
            <h1 id="ks-hero">Perawatan yang lembut, untuk seluruh keluarga.</h1>
            <p className={s.lead}>
              Dokter umum & spesialis, laboratorium, dan telekonsultasi dalam satu klinik yang nyaman. Antrean online, tanpa
              menunggu lama.
            </p>
            <div className={s.heroActions}>
              <a href="#booking" className={s.btnPrimary}>
                Booking Dokter
              </a>
              <a href="#layanan" className={s.btnSoft}>
                Lihat Layanan
              </a>
            </div>
            <dl className={s.heroStats}>
              <div className={s.inset}>
                <dt>Dokter</dt>
                <dd>24</dd>
              </div>
              <div className={s.inset}>
                <dt>Pasien / bulan</dt>
                <dd>3.2k</dd>
              </div>
              <div className={s.inset}>
                <dt>Rating</dt>
                <dd>4.9</dd>
              </div>
            </dl>
          </div>

          <div className={s.heroVisual}>
            <div className={s.photoFrame}>
              <Image
                src="/images/health/hero.png"
                alt="Dokter Klinik Seroja tersenyum dengan stetoskop"
                fill
                priority
                sizes="(min-width: 960px) 480px, 90vw"
                className={s.photo}
              />
            </div>
            <div className={`${s.floatCard} ${s.raised}`} aria-hidden>
              <span className={s.iconWell}>
                <Clock size={18} />
              </span>
              <div>
                <small>Antrean Anda</small>
                <strong>No. 12 · ±15 menit</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="layanan" className={s.container} aria-labelledby="ks-services">
          <header className={s.sectionHead}>
            <h2 id="ks-services">Layanan kami</h2>
            <p>Tekan kartu untuk melihat detail — setiap tombol memberi umpan balik seperti tombol fisik.</p>
          </header>
          <ul className={s.services}>
            {services.map((sv) => {
              const Icon = icons[sv.icon];
              return (
                <li key={sv.title}>
                  <button type="button" className={s.serviceCard}>
                    <span className={s.iconWell} aria-hidden>
                      <Icon size={24} />
                    </span>
                    <strong>{sv.title}</strong>
                    <span>{sv.body}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="booking" className={`${s.container} ${s.bookingSection}`} aria-labelledby="ks-booking">
          <div>
            <header className={s.sectionHead}>
              <h2 id="ks-booking">Booking dalam 30 detik</h2>
              <p>Pilih poli, tanggal, dan jam. Konfirmasi dikirim lewat WhatsApp.</p>
            </header>
            <div className={s.vitals}>
              {vitals.map((v) => (
                <figure key={v.label} className={s.dial} style={{ "--p": v.percent } as React.CSSProperties}>
                  <div className={s.dialRing} role="img" aria-label={`${v.label}: ${v.value} ${v.unit}`}>
                    <span>{v.value}</span>
                    <small>{v.unit}</small>
                  </div>
                  <figcaption>{v.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <BookingWidget />
        </section>

        <section id="dokter" className={s.container} aria-labelledby="ks-doctors">
          <header className={s.sectionHead}>
            <h2 id="ks-doctors">Tim dokter</h2>
          </header>
          <ul className={s.doctors}>
            {doctors.map((d) => (
              <li key={d.name} className={s.doctorCard}>
                <div className={s.doctorPhoto}>
                  <Image src={d.photo} alt={d.alt} fill sizes="(min-width: 960px) 320px, 90vw" className={s.photo} />
                </div>
                <div>
                  <strong>{d.name}</strong>
                  <span>{d.role}</span>
                  <span className={s.schedule}>
                    <Activity size={14} aria-hidden /> {d.schedule}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.container} aria-label="Testimoni">
          <blockquote className={`${s.quote} ${s.inset}`}>
            <p>“Anak saya biasanya takut ke dokter, tapi di Seroja suasananya tenang. Antrean online-nya juga sangat membantu.”</p>
            <footer>— Rina, ibu dua anak</footer>
          </blockquote>
        </section>
      </main>

      <footer className={s.footer} id="kontak">
        <div className={`${s.container} ${s.footerGrid}`}>
          <p className={s.logo}>Klinik Seroja</p>
          <p>
            <MapPin size={16} aria-hidden /> Jl. Seroja No. 8, Bandung
          </p>
          <p>
            <Phone size={16} aria-hidden /> (022) 555-0123
          </p>
          <small>© Klinik Seroja — brand fiktif untuk demo desain.</small>
        </div>
      </footer>
    </div>
  );
}
