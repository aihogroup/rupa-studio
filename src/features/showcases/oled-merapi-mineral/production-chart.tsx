"use client";

import { useMemo, useState } from "react";
import { months, series, type Commodity } from "./content";
import s from "./styles.module.css";

const W = 720;
const H = 260;
const PAD = 32;

/** Accessible SVG line chart with a data-table fallback for screen readers. */
export function ProductionChart() {
  const [key, setKey] = useState<Commodity>("emas");
  const [hover, setHover] = useState<number | null>(null);
  const sr = series[key];

  const pts = useMemo(() => {
    const max = Math.max(...sr.data) * 1.1;
    const step = (W - PAD * 2) / (sr.data.length - 1);
    return sr.data.map((v, i) => ({ x: PAD + i * step, y: H - PAD - (v / max) * (H - PAD * 2), v }));
  }, [sr]);

  const line = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts.at(-1)!.x},${H - PAD} L${pts[0].x},${H - PAD} Z`;
  const total = sr.data.reduce((a, b) => a + b, 0);
  const active = hover ?? pts.length - 1;

  return (
    <div className={s.chartCard}>
      <div className={s.chartHead}>
        <div role="group" aria-label="Pilih komoditas" className={s.segment}>
          {(Object.keys(series) as Commodity[]).map((k) => (
            <button key={k} type="button" aria-pressed={key === k} onClick={() => setKey(k)}>
              {series[k].label}
            </button>
          ))}
        </div>
        <p className={s.readout} aria-live="polite">
          <span>{months[active]}</span>
          <strong>
            {pts[active].v.toLocaleString("id-ID")} {sr.unit}
          </strong>
          <small>Total 12 bln: {total.toLocaleString("id-ID", { maximumFractionDigits: 1 })} {sr.unit}</small>
        </p>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={s.chart}
        aria-hidden
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="mm-g" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#d4a537" stopOpacity="0.35" />
            <stop offset="1" stopColor="#d4a537" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={PAD} x2={W - PAD} y1={PAD + f * (H - PAD * 2)} y2={PAD + f * (H - PAD * 2)} className={s.grid} />
        ))}
        <path d={area} fill="url(#mm-g)" className={s.anim} />
        <path d={line} fill="none" stroke="#d4a537" strokeWidth="2.5" strokeLinejoin="round" className={s.anim} />
        {pts.map((p, i) => (
          <g key={i}>
            <rect
              x={p.x - (W - PAD * 2) / 22}
              y={0}
              width={(W - PAD * 2) / 11}
              height={H}
              fill="transparent"
              onPointerEnter={() => setHover(i)}
            />
            <circle cx={p.x} cy={p.y} r={i === active ? 6 : 3} className={i === active ? s.dotActive : s.dot} />
            <text x={p.x} y={H - 8} textAnchor="middle" className={s.axis}>
              {months[i]}
            </text>
          </g>
        ))}
      </svg>

      <table className={s.srOnly}>
        <caption>Produksi {sr.label} per bulan ({sr.unit})</caption>
        <thead>
          <tr><th scope="col">Bulan</th><th scope="col">Produksi</th></tr>
        </thead>
        <tbody>
          {sr.data.map((v, i) => (
            <tr key={i}><th scope="row">{months[i]}</th><td>{v}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
