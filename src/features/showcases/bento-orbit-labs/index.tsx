import Image from "next/image";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { ArrowRight, Boxes, Cpu, GitBranch, Globe, Lock, Orbit, Zap } from "lucide-react";
import { Terminal } from "./terminal";
import { LiveCounter } from "./live-counter";
import { PricingToggle } from "./pricing-toggle";
import s from "./styles.module.css";

const sans = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], display: "swap", variable: "--ol-mono" });

// 30-day uptime, deterministic (one partial outage on day 18)
const uptime = Array.from({ length: 30 }, (_, i) => (i === 17 ? 0.6 : i === 24 ? 0.85 : 1));
const integrations = ["GitHub", "Supabase", "Stripe", "Slack", "Postgres", "Redis", "S3", "Sentry"];

export default function OrbitLabs() {
  return (
    <div className={`${s.root} ${sans.className} ${mono.variable}`}>
      <header className={`${s.container} ${s.header}`}>
        <a href="#top" className={s.logo}>
          <Orbit size={22} aria-hidden /> orbit<span>labs</span>
        </a>
        <nav aria-label="Navigasi Orbit Labs">
          <ul className={s.navLinks}>
            <li><a href="#platform">Platform</a></li>
            <li><a href="#harga">Harga</a></li>
            <li><a href="#docs">Docs</a></li>
          </ul>
        </nav>
        <a href="#harga" className={s.btnDark}>Coba gratis</a>
      </header>

      <main id="top" className={s.container}>
        <h1 className={s.srOnly}>Orbit Labs — platform cloud & AI untuk developer</h1>
        <div id="platform" className={s.bento}>
          {/* Hero tile */}
          <section className={`${s.tile} ${s.hero}`} aria-labelledby="ol-hero">
            <p className={s.eyebrow}><Zap size={14} aria-hidden /> v4.0 · Edge AI runtime</p>
            <h2 id="ol-hero">Kirim aplikasi AI ke 42 region dalam satu <em>git push</em>.</h2>
            <p className={s.muted}>Build, deploy, dan pantau dari satu dashboard. Tanpa DevOps, tanpa YAML berlapis.</p>
            <div className={s.row}>
              <a href="#harga" className={s.btnDark}>Mulai gratis <ArrowRight size={16} aria-hidden /></a>
              <a href="#docs" className={s.btnLine}>Baca dokumentasi</a>
            </div>
          </section>

          {/* Photo tile */}
          <figure className={`${s.tile} ${s.photo} ${s.tall}`}>
            <Image src="/images/tech/hero.png" alt="Tim developer berkolaborasi dengan laptop" fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className={s.cover} priority />
            <figcaption className={s.caption}>1.200+ tim membangun di Orbit</figcaption>
          </figure>

          {/* Live metric */}
          <section className={`${s.tile} ${s.accent}`} aria-labelledby="ol-req">
            <h2 id="ol-req" className={s.label}>Request / detik</h2>
            <LiveCounter start={48210} />
            <p className={s.mutedInv}>di seluruh edge network, langsung</p>
          </section>

          {/* Terminal */}
          <section className={`${s.tile} ${s.terminalTile} ${s.wide}`} aria-labelledby="ol-term">
            <h2 id="ol-term" className={s.label}>Deploy dari terminal</h2>
            <Terminal />
          </section>

          {/* Uptime */}
          <section className={s.tile} aria-labelledby="ol-up">
            <h2 id="ol-up" className={s.label}>Uptime 30 hari</h2>
            <p className={s.big}>99,98%</p>
            <div className={s.uptime} role="img" aria-label="Grafik uptime 30 hari: 28 hari normal, 2 hari gangguan parsial">
              {uptime.map((u, i) => (
                <span key={i} style={{ blockSize: `${u * 100}%` }} data-warn={u < 1 || undefined} />
              ))}
            </div>
          </section>

          {/* Features mini tiles */}
          {[
            { icon: GitBranch, t: "Preview tiap PR", d: "URL unik untuk setiap branch." },
            { icon: Lock, t: "Zero-trust", d: "SSO, audit log, & enkripsi default." },
            { icon: Cpu, t: "GPU on-demand", d: "Inferensi model tanpa server." },
          ].map(({ icon: Icon, t, d }) => (
            <section key={t} className={`${s.tile} ${s.mini}`}>
              <span className={s.iconBox} aria-hidden><Icon size={20} /></span>
              <h2 className={s.h3}>{t}</h2>
              <p className={s.muted}>{d}</p>
            </section>
          ))}

          {/* Server photo */}
          <figure className={`${s.tile} ${s.photo} ${s.wide}`}>
            <Image src="/images/tech/server.png" alt="Rak server dengan lampu biru di pusat data" fill sizes="(min-width: 1024px) 600px, 100vw" className={s.cover} />
            <figcaption className={s.caption}><Globe size={16} aria-hidden /> 42 region · latensi rata-rata 38 ms</figcaption>
          </figure>

          {/* Integrations */}
          <section className={s.tile} aria-labelledby="ol-int">
            <h2 id="ol-int" className={s.label}><Boxes size={14} aria-hidden /> Integrasi</h2>
            <ul className={s.chips}>
              {integrations.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </section>

          {/* Testimonial */}
          <figure className={`${s.tile} ${s.quote}`}>
            <blockquote>“Waktu deploy kami turun dari 40 menit ke 90 detik. Tim fokus ke produk, bukan infrastruktur.”</blockquote>
            <figcaption>
              <span className={s.avatar} aria-hidden>
                <Image src="/images/tech/team.png" alt="" fill sizes="48px" className={s.cover} />
              </span>
              <span><strong>Dita Maharani</strong><br />CTO, Kopi Kode</span>
            </figcaption>
          </figure>

          {/* Pricing */}
          <section id="harga" className={`${s.tile} ${s.pricing} ${s.wide}`} aria-labelledby="ol-price">
            <h2 id="ol-price" className={s.h3}>Harga yang ikut tumbuh</h2>
            <PricingToggle />
          </section>

          <section id="docs" className={`${s.tile} ${s.meeting}`}>
            <Image src="/images/tech/meeting.png" alt="" fill sizes="(min-width: 1024px) 300px, 100vw" className={s.cover} />
            <div className={s.meetingText}>
              <h2 className={s.h3}>Onboarding 1-on-1</h2>
              <p>Gratis untuk tim di paket Pro.</p>
            </div>
          </section>
        </div>
      </main>

      <footer className={`${s.container} ${s.footer}`}>
        <span>© Orbit Labs — brand fiktif untuk demo desain.</span>
        <span className={s.status}><span aria-hidden /> Semua sistem normal</span>
      </footer>
    </div>
  );
}
