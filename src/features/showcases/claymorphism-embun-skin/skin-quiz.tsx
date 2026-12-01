"use client";

import { useId, useRef, useState } from "react";
import { ArrowLeft, RotateCcw, Sparkles } from "lucide-react";
import { concerns, idr, recommend, skinTypes, type Concern, type SkinType } from "./content";
import { ClayBottle } from "./clay-bottle";
import s from "./styles.module.css";

/**
 * Two-question skin quiz → routine. Each step is a native radio group, so it
 * works with keyboard and screen readers without custom roving tabindex.
 */
export function SkinQuiz() {
  const id = useId();
  const [type, setType] = useState<SkinType | null>(null);
  const [concern, setConcern] = useState<Concern | null>(null);
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const go = (next: 0 | 1 | 2) => {
    setStep(next);
    // Move focus to the new step heading so screen-reader users hear the change.
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const routine = type && concern ? recommend(type, concern) : [];
  const total = routine.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className={`${s.clay} ${s.quiz}`}>
      <ol className={s.progress} aria-label="Langkah kuis">
        {["Jenis kulit", "Masalah utama", "Rutinitas"].map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined} data-done={i < step || undefined}>
            <span aria-hidden>{i + 1}</span> {label}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <fieldset className={s.fieldset}>
          <legend>
            <h3 ref={headingRef} tabIndex={-1} className={s.quizTitle}>
              Bagaimana kulit Anda biasanya?
            </h3>
          </legend>
          <div className={s.choiceGrid}>
            {skinTypes.map((t) => (
              <label key={t.id} className={s.choice}>
                <input type="radio" name={`${id}-type`} value={t.id} checked={type === t.id} onChange={() => setType(t.id)} />
                <span className={s.choicePill}>
                  <strong>{t.label}</strong>
                  <small>{t.hint}</small>
                </span>
              </label>
            ))}
          </div>
          <div className={s.quizNav}>
            <span />
            <button type="button" className={s.btn} disabled={!type} onClick={() => go(1)}>
              Lanjut
            </button>
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <fieldset className={s.fieldset}>
          <legend>
            <h3 ref={headingRef} tabIndex={-1} className={s.quizTitle}>
              Apa yang paling ingin Anda perbaiki?
            </h3>
          </legend>
          <div className={s.choiceGrid}>
            {concerns.map((c) => (
              <label key={c.id} className={s.choice}>
                <input type="radio" name={`${id}-concern`} value={c.id} checked={concern === c.id} onChange={() => setConcern(c.id)} />
                <span className={s.choicePill}>
                  <strong>{c.label}</strong>
                </span>
              </label>
            ))}
          </div>
          <div className={s.quizNav}>
            <button type="button" className={s.btnGhost} onClick={() => go(0)}>
              <ArrowLeft size={18} aria-hidden /> Kembali
            </button>
            <button type="button" className={s.btn} disabled={!concern} onClick={() => go(2)}>
              <Sparkles size={18} aria-hidden /> Lihat rutinitas
            </button>
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <div aria-live="polite">
          <h3 ref={headingRef} tabIndex={-1} className={s.quizTitle}>
            Rutinitas kulit {skinTypes.find((t) => t.id === type)?.label.toLowerCase()} Anda
          </h3>
          <ol className={s.routine}>
            {routine.map((p, i) => (
              <li key={p.id} className={s.routineItem} style={{ animationDelay: `${i * 70}ms` }}>
                <ClayBottle shape={p.shape} tint={p.tint} size={56} />
                <div>
                  <small>
                    Langkah {i + 1} · {p.step}
                  </small>
                  <strong>{p.name}</strong>
                  <span>{p.note}</span>
                </div>
                <data value={p.price}>{idr.format(p.price)}</data>
              </li>
            ))}
          </ol>
          <div className={s.quizTotal}>
            <span>Paket {routine.length} produk</span>
            <strong>{idr.format(Math.round(total * 0.85))}</strong>
            <s>{idr.format(total)}</s>
          </div>
          <div className={s.quizNav}>
            <button
              type="button"
              className={s.btnGhost}
              onClick={() => {
                setType(null);
                setConcern(null);
                go(0);
              }}
            >
              <RotateCcw size={18} aria-hidden /> Ulangi kuis
            </button>
            <a href="#produk" className={s.btn}>
              Ambil paket hemat 15%
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
