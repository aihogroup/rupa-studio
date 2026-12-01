"use client";

import { useId, useMemo, useState } from "react";
import s from "./styles.module.css";

const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

/** Future value of a monthly contribution: FV = P × ((1+r)^n − 1) / r */
export function futureValue(monthly: number, annualRate: number, years: number) {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  return r === 0 ? monthly * n : monthly * ((Math.pow(1 + r, n) - 1) / r);
}

export function GrowthCalculator() {
  const id = useId();
  const [monthly, setMonthly] = useState(1_000_000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(7);

  const { total, invested } = useMemo(
    () => ({ total: futureValue(monthly, rate, years), invested: monthly * years * 12 }),
    [monthly, rate, years],
  );
  const gainPct = Math.round(((total - invested) / total) * 100);

  const sliders = [
    { key: "m", label: "Setoran bulanan", value: monthly, set: setMonthly, min: 100_000, max: 10_000_000, step: 100_000, fmt: idr.format },
    { key: "y", label: "Jangka waktu", value: years, set: setYears, min: 1, max: 30, step: 1, fmt: (v: number) => `${v} tahun` },
    { key: "r", label: "Imbal hasil / tahun", value: rate, set: setRate, min: 2, max: 14, step: 0.5, fmt: (v: number) => `${v.toLocaleString("id-ID")}%` },
  ];

  return (
    <form className={s.calc} aria-label="Kalkulator investasi" onSubmit={(e) => e.preventDefault()}>
      {sliders.map((sl) => (
        <div key={sl.key} className={s.sliderRow}>
          <div className={s.holdRow}>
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
            aria-valuetext={sl.fmt(sl.value)}
            onChange={(e) => sl.set(Number(e.target.value))}
            className={s.range}
            style={{ "--fill": `${((sl.value - sl.min) / (sl.max - sl.min)) * 100}%` } as React.CSSProperties}
          />
        </div>
      ))}

      <div className={`${s.glass} ${s.result}`} aria-live="polite">
        <small>Estimasi nilai akhir</small>
        <strong className={s.gradientText}>{idr.format(Math.round(total))}</strong>
        <div className={s.split2}>
          <span>Modal: {idr.format(invested)}</span>
          <span>Hasil: {gainPct}%</span>
        </div>
        <div className={s.stack} aria-hidden>
          <span style={{ inlineSize: `${100 - gainPct}%` }} />
          <span style={{ inlineSize: `${gainPct}%` }} />
        </div>
      </div>
    </form>
  );
}
