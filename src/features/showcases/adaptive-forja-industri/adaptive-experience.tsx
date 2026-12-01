"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { useHydrated, useLocalStorageState } from "@/lib/hooks";
import { Bot, Factory, Gauge, Sparkles, Wand2, Wrench, Briefcase, ShoppingCart, ArrowRight, AlertTriangle, CheckCircle2 } from "lucide-react";
import { generate, roleConfig, type Block, type Role } from "./engine";
import s from "./styles.module.css";

const ROLE_KEY = "forja-role";
const roles: { id: Role; icon: typeof Briefcase }[] = [
  { id: "direktur", icon: Briefcase },
  { id: "operator", icon: Wrench },
  { id: "pembeli", icon: ShoppingCart },
];
const DEFAULT_ROLE: Role = "pembeli";
const isRole = (v: string | null | undefined): v is Role => v === "direktur" || v === "operator" || v === "pembeli";
const greetingFor = (h: number) => (h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 18 ? "Selamat sore" : "Selamat malam");

const kpis: Record<Role, { label: string; value: string; tone: "good" | "warn" | "neutral" }[]> = {
  direktur: [
    { label: "OEE pabrik", value: "86,4%", tone: "good" },
    { label: "Pendapatan MTD", value: "Rp 42,8 M", tone: "neutral" },
    { label: "Pesanan terlambat", value: "3", tone: "warn" },
    { label: "Scrap rate", value: "1,2%", tone: "good" },
  ],
  operator: [
    { label: "Mesin aktif", value: "18/20", tone: "good" },
    { label: "Target shift", value: "7.200 pcs", tone: "neutral" },
    { label: "Alarm terbuka", value: "2", tone: "warn" },
    { label: "Sisa waktu shift", value: "3j 40m", tone: "neutral" },
  ],
  pembeli: [
    { label: "Ketepatan kirim", value: "98,1%", tone: "good" },
    { label: "Lead time rata-rata", value: "12 hari", tone: "neutral" },
    { label: "Sertifikasi", value: "ISO 9001 · IATF", tone: "good" },
    { label: "Minimum order", value: "100 pcs", tone: "neutral" },
  ],
};

export function AdaptiveExperience() {
  const params = useSearchParams();
  const hydrated = useHydrated();
  // Remembered role (localStorage). A ?peran= deep link wins on first load.
  const [savedRole, setSavedRole] = useLocalStorageState<Role>(ROLE_KEY, DEFAULT_ROLE);
  const [urlRole, setUrlRole] = useState(() => params.get("peran"));
  const role: Role = isRole(urlRole) ? urlRole : isRole(savedRole) ? savedRole : DEFAULT_ROLE;
  const cfg = roleConfig[role];
  // Context adaptation: time-of-day greeting, computed in the browser only.
  const greeting = useMemo(() => (hydrated ? greetingFor(new Date().getHours()) : "Selamat datang"), [hydrated]);

  function pickRole(r: Role) {
    setUrlRole(r);
    setSavedRole(r);
    const url = new URL(window.location.href);
    url.searchParams.set("peran", r);
    window.history.replaceState(null, "", url);
  }

  const sections = {
    metrics: <Metrics key="metrics" role={role} />,
    gallery: <Gallery key="gallery" />,
    capabilities: <Capabilities key="capabilities" />,
  };

  return (
    <div data-role={role} data-density={cfg.density} className={s.experience}>
      <header className={`${s.container} ${s.header}`}>
        <a href="#top" className={s.logo}>
          <Factory size={22} aria-hidden /> Forja<span>Industri</span>
        </a>
        <div role="radiogroup" aria-label="Tampilkan sebagai" className={s.roleSwitch}>
          {roles.map(({ id, icon: Icon }) => (
            <button key={id} type="button" role="radio" aria-checked={role === id} onClick={() => pickRole(id)}>
              <Icon size={16} aria-hidden />
              <span>{roleConfig[id].label}</span>
            </button>
          ))}
        </div>
      </header>

      <main id="top">
        <section className={`${s.container} ${s.hero}`} aria-labelledby="fj-hero">
          <div className={s.heroText}>
            <p className={s.adaptTag} aria-live="polite">
              <Sparkles size={14} aria-hidden /> {greeting} · tampilan disesuaikan untuk <strong>{cfg.label}</strong>
            </p>
            <h1 id="fj-hero" key={role} className={s.morph}>
              {cfg.headline}
            </h1>
            <p key={`${role}-sub`} className={`${s.lead} ${s.morph}`}>
              {cfg.sub}
            </p>
            <a href="#generator" className={s.btnPrimary}>
              {cfg.cta} <ArrowRight size={18} aria-hidden />
            </a>
          </div>
          <div className={s.heroImg}>
            <Image src="/images/manufacturing/hero.png" alt="Lengan robot industri di lini produksi Forja" fill priority sizes="(min-width: 960px) 520px, 92vw" className={s.cover} />
            <div className={s.liveChip} aria-hidden>
              <span className={s.liveDot} /> Line A · berjalan 98%
            </div>
          </div>
        </section>

        <Generator role={role} placeholder={cfg.placeholder} />

        {cfg.order.map((k) => sections[k])}
      </main>
    </div>
  );
}

/* ------------------------------------------------------------ generator */
function Generator({ role, placeholder }: { role: Role; placeholder: string }) {
  const [intent, setIntent] = useState("");
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [visible, setVisible] = useState(0);
  const [pending, startTransition] = useTransition();
  const [thinking, setThinking] = useState(false);
  const lastIntent = useRef("");

  function run(text: string) {
    lastIntent.current = text;
    setThinking(true);
    setVisible(0);
    // Simulated latency so the progressive "streaming" reveal is perceivable.
    window.setTimeout(() => {
      startTransition(() => {
        setBlocks(generate(text, role));
        setThinking(false);
      });
    }, 550);
  }

  // Regenerate for the new role so the same question adapts to the viewer.
  useEffect(() => {
    if (lastIntent.current) run(lastIntent.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role]);

  // Stream blocks in one by one (progressive rendering).
  useEffect(() => {
    if (visible >= blocks.length) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setVisible((v) => v + 1), reduce ? 0 : 140);
    return () => window.clearTimeout(id);
  }, [visible, blocks]);

  const examples = ["5.000 bracket baja galvanis", "20rb baut M8 stainless", "300 casing aluminium IP67"];

  return (
    <section id="generator" className={s.container} aria-labelledby="fj-gen">
      <div className={s.genCard}>
        <div className={s.genHead}>
          <span className={s.botIcon} aria-hidden>
            <Bot size={22} />
          </span>
          <div>
            <h2 id="fj-gen" className={s.h2}>Asisten produksi</h2>
            <p className={s.muted}>Tulis kebutuhan Anda — antarmuka di bawah akan dibentuk otomatis sesuai peran Anda.</p>
          </div>
        </div>
        <form
          className={s.genForm}
          onSubmit={(e) => {
            e.preventDefault();
            if (intent.trim()) run(intent);
          }}
        >
          <label htmlFor="fj-intent" className={s.srOnly}>
            Kebutuhan produksi
          </label>
          <input
            id="fj-intent"
            value={intent}
            maxLength={300}
            onChange={(e) => setIntent(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            enterKeyHint="go"
          />
          <button type="submit" className={s.btnPrimary} disabled={!intent.trim() || thinking}>
            <Wand2 size={18} aria-hidden /> Buat
          </button>
        </form>
        <div className={s.examples}>
          {examples.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => {
                setIntent(ex);
                run(ex);
              }}
            >
              {ex}
            </button>
          ))}
        </div>

        <div aria-live="polite" aria-busy={thinking || pending} className={s.genOut}>
          {thinking && (
            <div className={s.genSkeleton} role="status" aria-label="Menyusun antarmuka">
              <span />
              <span />
              <span />
            </div>
          )}
          {!thinking && blocks.length === 0 && (
            <p className={s.empty}>Hasil akan muncul di sini. Coba salah satu contoh di atas.</p>
          )}
          {!thinking && blocks.length > 0 && (
            <div className={s.blocks}>
              {blocks.slice(0, visible).map((b, i) => (
                <BlockView key={`${role}-${i}`} block={b} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Schema → component renderer. New block types plug in here. */
function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "summary":
      return (
        <article className={`${s.block} ${s.blockWide}`}>
          <h3>{block.title}</h3>
          <p className={s.muted}>{block.body}</p>
        </article>
      );
    case "metric":
      return (
        <article className={s.block} data-tone={block.tone}>
          <p className={s.metricLabel}>{block.label}</p>
          <p className={s.metricValue}>{block.value}</p>
          {block.hint && <p className={s.muted}>{block.hint}</p>}
        </article>
      );
    case "timeline": {
      const total = block.steps.reduce((a, b) => a + b.days, 0);
      return (
        <article className={`${s.block} ${s.blockWide}`}>
          <h3>{block.title}</h3>
          <ol className={s.timeline}>
            {block.steps.map((st) => (
              <li key={st.label} style={{ flexGrow: st.days }}>
                <span className={s.tlBar} />
                <span>
                  {st.label} · {st.days}h
                </span>
              </li>
            ))}
          </ol>
          <p className={s.muted}>Total ±{total} hari</p>
        </article>
      );
    }
    case "recommendation":
      return (
        <article className={`${s.block} ${s.blockWide}`}>
          <h3>
            <Sparkles size={16} aria-hidden /> {block.title}
          </h3>
          <ul className={s.recs}>
            {block.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </article>
      );
    case "action":
      return (
        <a href={block.href} className={`${s.btnPrimary} ${s.blockAction}`}>
          {block.label} <ArrowRight size={18} aria-hidden />
        </a>
      );
  }
}

/* ------------------------------------------------------ static sections */
function Metrics({ role }: { role: Role }) {
  return (
    <section className={s.container} aria-labelledby="fj-metrics">
      <h2 id="fj-metrics" className={s.h2}>
        <Gauge size={20} aria-hidden /> {role === "pembeli" ? "Kenapa memilih kami" : "Status hari ini"}
      </h2>
      <ul className={s.kpis}>
        {kpis[role].map((k) => (
          <li key={k.label} className={s.block} data-tone={k.tone}>
            <p className={s.metricLabel}>
              {k.tone === "warn" ? <AlertTriangle size={14} aria-hidden /> : k.tone === "good" ? <CheckCircle2 size={14} aria-hidden /> : null}
              {k.label}
            </p>
            <p className={s.metricValue}>{k.value}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Gallery() {
  const items = [
    { src: "/images/manufacturing/team.png", alt: "Tim insinyur berdiskusi dengan tablet di pabrik" },
    { src: "/images/manufacturing/engineer.png", alt: "Insinyur memantau produksi melalui tablet" },
    { src: "/images/manufacturing/robots.png", alt: "Deretan lengan robot kuning di laboratorium otomasi" },
  ];
  return (
    <section className={s.container} aria-label="Fasilitas">
      <ul className={s.gallery}>
        {items.map((it) => (
          <li key={it.src}>
            <Image src={it.src} alt={it.alt} fill sizes="(min-width: 960px) 380px, 92vw" className={s.cover} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Capabilities() {
  const caps = [
    ["Stamping & press", "hingga 400 ton"],
    ["CNC 5-axis", "toleransi ±0,01 mm"],
    ["Die casting aluminium", "hingga 12 kg/part"],
    ["Surface treatment", "galvanis, powder coat, anodize"],
  ];
  return (
    <section id="rfq" className={s.container} aria-labelledby="fj-caps">
      <h2 id="fj-caps" className={s.h2}>Kapabilitas</h2>
      <dl className={s.caps}>
        {caps.map(([t, d]) => (
          <div key={t}>
            <dt>{t}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
