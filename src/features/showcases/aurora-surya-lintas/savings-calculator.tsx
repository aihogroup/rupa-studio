"use client";

import { useId, useState } from "react";
import { Leaf, PanelsTopLeft, Timer, Wallet } from "lucide-react";
import { idr, solarPlan } from "./content";
import s from "./styles.module.css";

const SHARES = [
  { v: 0.5, label: "50%" },
  { v: 0.75, label: "75%" },
  { v: 1, label: "100%" },
];

export function SavingsCalculator() {
  const id = useId();
  const [bill, setBill] = useState(1_500_000);
  const [roof, setRoof] = useState(40);
  const [share, setShare] = useState(0.75);

  const p = solarPlan(bill, roof, share);

  const sliders = [
    { key: "bill", label: "Tagihan listrik / bulan", value: bill, set: setBill, min: 300_000, max: 10_000_000, step: 100_000, fmt: (v: number) => idr.format(v) },
    { key: "roof", label: "Luas atap yang kena matahari", value: roof, set: setRoof, min: 10, max: 200, step: 5, fmt: (v: number) => `${v} m²` },
  ];

  return (
    <div className={s.calc}>
      <form className={`${s.glow} ${s.inputs}`} onSubmit={(e) => e.preventDefault()} aria-label="Data rumah Anda">
        {sliders.map((sl) => (
          <div key={sl.key} className={s.field}>
            <div className={s.fieldHead}>
              <label htmlFor={`${id}-${sl.key}`}>{sl.label}</label>
              <output htmlFor={`${id}-${sl.key}`}>{sl.fmt(sl.value)}</output>
            </div>
            <input
              id={`${id}-${sl.key}`}
              type="range"
              min={sl.min}
              max={sl.max}
              step={sl.step}
              value={sl.value}
              onChange={(e) => sl.set(Number(e.target.value))}
              aria-valuetext={sl.fmt(sl.value)}
              className={s.range}
              style={{ "--fill": `${((sl.value - sl.min) / (sl.max - sl.min)) * 100}%` } as React.CSSProperties}
            />
          </div>
        ))}
        <fieldset className={s.field}>
          <legend>Target penghematan</legend>
          <div className={s.pills}>
            {SHARES.map((x) => (
              <label key={x.v}>
                <input type="radio" name={`${id}-share`} checked={share === x.v} onChange={() => setShare(x.v)} />
                <span>{x.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {p.roofLimited && (
          <p className={s.warn} role="status">
            Atap Anda membatasi ukuran sistem. Tambah luas atap untuk mencapai target.
          </p>
        )}
      </form>

      <div className={s.results} aria-live="polite">
        <div className={`${s.glow} ${s.bigCard}`}>
          <Wallet size={22} aria-hidden />
          <span>Hemat per bulan</span>
          <strong className={s.gradientText}>{idr.format(p.savingMonth)}</strong>
          <small>≈ {idr.format(p.savingMonth * 12)} per tahun</small>
        </div>
        <div className={`${s.glow} ${s.stat}`}>
          <PanelsTopLeft size={20} aria-hidden />
          <span>Sistem</span>
          <strong>{p.kwp.toLocaleString("id-ID")} kWp</strong>
          <small>{p.panels} panel 550 Wp</small>
        </div>
        <div className={`${s.glow} ${s.stat}`}>
          <Timer size={20} aria-hidden />
          <span>Balik modal</span>
          <strong>{Number.isFinite(p.payback) ? `${p.payback.toLocaleString("id-ID", { maximumFractionDigits: 1 })} th` : "—"}</strong>
          <small>Investasi {idr.format(p.cost)}</small>
        </div>
        <div className={`${s.glow} ${s.stat}`}>
          <Leaf size={20} aria-hidden />
          <span>CO₂ dihindari</span>
          <strong>{(p.co2Year / 1000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} ton</strong>
          <small>per tahun</small>
        </div>
      </div>
    </div>
  );
}
