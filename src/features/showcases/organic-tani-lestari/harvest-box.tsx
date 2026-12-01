"use client";

import { useId, useState } from "react";
import { useHydrated } from "@/lib/hooks";
import { boxes, idr, inSeason, MONTHS, MONTHS_LONG, type BoxId } from "./content";
import s from "./styles.module.css";

/** Default before hydration is deterministic (prerender-safe); the visitor's
 *  current month is applied once the client is hydrated. */
const DEFAULT_MONTH = 6;

export function HarvestBox() {
  const id = useId();
  const hydrated = useHydrated();
  const [picked, setPicked] = useState<number | null>(null);
  const [box, setBox] = useState<BoxId>("sedang");
  const [weekly, setWeekly] = useState(true);

  const month = picked ?? (hydrated ? new Date().getMonth() : DEFAULT_MONTH);
  const list = inSeason(month);
  const chosen = boxes.find((b) => b.id === box)!;
  const perDelivery = weekly ? chosen.price : Math.round(chosen.price * 1.1);
  const monthly = weekly ? perDelivery * 4 : perDelivery * 2;

  return (
    <div className={s.harvest}>
      <div className={s.calendar}>
        <h3 id={`${id}-cal`} className={s.h3}>
          Kalender panen
        </h3>
        <div className={s.months} role="group" aria-labelledby={`${id}-cal`}>
          {MONTHS.map((m, i) => (
            <button
              key={m}
              type="button"
              aria-pressed={month === i}
              aria-label={MONTHS_LONG[i]}
              className={s.month}
              onClick={() => setPicked(i)}
            >
              {m}
            </button>
          ))}
        </div>
        <p className={s.calNote} aria-live="polite">
          <strong>{list.length} hasil kebun</strong> sedang musim di bulan {MONTHS_LONG[month]}.
        </p>
        <ul className={s.produceList}>
          {list.map((p) => (
            <li key={p.name}>
              <span aria-hidden className={s.produceIcon}>
                {p.emoji}
              </span>
              <span>
                {p.name}
                <small>{p.origin}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <form className={s.boxForm} onSubmit={(e) => e.preventDefault()} aria-labelledby={`${id}-box`}>
        <h3 id={`${id}-box`} className={s.h3}>
          Langganan kotak panen
        </h3>
        <fieldset className={s.fieldset}>
          <legend>Ukuran kotak</legend>
          <div className={s.boxOptions}>
            {boxes.map((b) => (
              <label key={b.id} className={s.boxOption}>
                <input type="radio" name={`${id}-size`} value={b.id} checked={box === b.id} onChange={() => setBox(b.id)} />
                <span>
                  <strong>{b.label}</strong>
                  <small>
                    {b.kg} kg · {b.serves}
                  </small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={s.switchRow}>
          <input type="checkbox" role="switch" checked={weekly} onChange={(e) => setWeekly(e.target.checked)} />
          <span className={s.switchTrack} aria-hidden />
          <span>{weekly ? "Kirim tiap minggu (hemat 10%)" : "Kirim dua minggu sekali"}</span>
        </label>

        <div className={s.total} aria-live="polite">
          <span>
            {idr.format(perDelivery)} <small>/ kiriman</small>
          </span>
          <strong>≈ {idr.format(monthly)} / bulan</strong>
        </div>
        <a href="#petani" className={s.btn}>
          Mulai berlangganan
        </a>
      </form>
    </div>
  );
}
