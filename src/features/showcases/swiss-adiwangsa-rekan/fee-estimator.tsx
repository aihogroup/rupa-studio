"use client";

import { useId, useState } from "react";
import { idr, practices } from "./content";
import s from "./styles.module.css";

const URGENCY = [
  { id: "normal", label: "Normal", hint: "5–10 hari kerja", factor: 1 },
  { id: "cepat", label: "Prioritas", hint: "2–4 hari kerja", factor: 1.25 },
  { id: "segera", label: "Darurat", hint: "≤ 24 jam", factor: 1.6 },
] as const;

/** Pure fee formula, kept separate for testing. */
export function estimateFee(rate: number, hours: number, factor: number) {
  const base = rate * hours * factor;
  return { low: Math.round((base * 0.85) / 100_000) * 100_000, high: Math.round((base * 1.15) / 100_000) * 100_000 };
}

export function FeeEstimator() {
  const id = useId();
  const [area, setArea] = useState(practices[0].id);
  const [hours, setHours] = useState(10);
  const [urgency, setUrgency] = useState<(typeof URGENCY)[number]["id"]>("normal");

  const practice = practices.find((p) => p.id === area)!;
  const factor = URGENCY.find((u) => u.id === urgency)!.factor;
  const { low, high } = estimateFee(practice.rate, hours, factor);

  return (
    <form className={s.estimator} onSubmit={(e) => e.preventDefault()} aria-label="Estimasi biaya jasa hukum">
      <div className={s.field}>
        <label htmlFor={`${id}-area`}>A — Bidang</label>
        <select id={`${id}-area`} value={area} onChange={(e) => setArea(e.target.value)} className={s.select}>
          {practices.map((p) => (
            <option key={p.id} value={p.id}>
              {p.no} {p.title}
            </option>
          ))}
        </select>
      </div>

      <div className={s.field}>
        <div className={s.fieldRow}>
          <label htmlFor={`${id}-hours`}>B — Perkiraan jam kerja</label>
          <output htmlFor={`${id}-hours`}>{hours} jam</output>
        </div>
        <input
          id={`${id}-hours`}
          type="range"
          min={2}
          max={80}
          step={1}
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
          className={s.range}
          aria-valuetext={`${hours} jam`}
        />
      </div>

      <fieldset className={s.field}>
        <legend>C — Urgensi</legend>
        <div className={s.segment}>
          {URGENCY.map((u) => (
            <label key={u.id}>
              <input type="radio" name={`${id}-urg`} value={u.id} checked={urgency === u.id} onChange={() => setUrgency(u.id)} />
              <span>
                {u.label}
                <small>{u.hint}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={s.estimate} aria-live="polite">
        <span className={s.kicker}>Estimasi</span>
        <strong>
          {idr.format(low)} – {idr.format(high)}
        </strong>
        <p>
          Ditangani oleh {practice.lead}. Tarif {idr.format(practice.rate)}/jam. Angka indikatif, belum termasuk PPN dan biaya pihak ketiga.
        </p>
      </div>
    </form>
  );
}
