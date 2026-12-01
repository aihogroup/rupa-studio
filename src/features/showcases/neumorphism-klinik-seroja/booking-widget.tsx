"use client";

import { useMemo, useState } from "react";
import { CalendarCheck2, RotateCcw } from "lucide-react";
import { useHydrated } from "@/lib/hooks";
import { polis, times, fullTimes } from "./content";
import s from "./styles.module.css";

const fmtDay = new Intl.DateTimeFormat("id-ID", { weekday: "short" });
const fmtDate = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" });
const fmtLong = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long" });

/** Today + the following days. Browser-only (called after hydration). */
function nextDays(n: number): Date[] {
  const t = new Date();
  return Array.from({ length: n }, (_, i) => new Date(t.getFullYear(), t.getMonth(), t.getDate() + i));
}

/** Interactive neumorphic booking: pressed (inset) state = selected. */
export function BookingWidget() {
  // "Today" is only known in the browser — read it after mount so the
  // prerendered shell stays static (dates show as placeholders until then).
  const hydrated = useHydrated();
  const days = useMemo(() => (hydrated ? nextDays(6) : []), [hydrated]);
  const [poli, setPoli] = useState<(typeof polis)[number]>("Umum");
  const [day, setDay] = useState(0);
  const [time, setTime] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className={`${s.booking} ${s.raised}`} role="status">
        <div className={s.success}>
          <span className={`${s.iconWell} ${s.iconLg}`} aria-hidden>
            <CalendarCheck2 size={32} />
          </span>
          <strong>Janji temu dikonfirmasi!</strong>
          <p>
            Poli {poli} · {fmtLong.format(days[day])} · {time}
          </p>
          <button type="button" className={s.btnSoft} onClick={() => (setDone(false), setTime(null))}>
            <RotateCcw size={16} aria-hidden /> Buat janji lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className={`${s.booking} ${s.raised}`}
      aria-label="Formulir booking dokter"
      onSubmit={(e) => {
        e.preventDefault();
        if (time) setDone(true);
      }}
    >
      <fieldset className={s.fieldset}>
        <legend>Pilih poli</legend>
        <div className={s.segment}>
          {polis.map((p) => (
            <label key={p} className={s.toggle}>
              <input type="radio" name="poli" checked={poli === p} onChange={() => setPoli(p)} />
              <span>{p}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={s.fieldset}>
        <legend>Tanggal</legend>
        <div className={s.dayRow}>
          {days.length === 0 &&
            Array.from({ length: 6 }, (_, i) => <span key={i} className={s.dayPlaceholder} aria-hidden />)}
          {days.map((d, i) => (
            <label key={d.toISOString()} className={s.toggle}>
              <input type="radio" name="day" checked={day === i} onChange={() => (setDay(i), setTime(null))} />
              <span className={s.dayChip}>
                <small>{i === 0 ? "Hari ini" : fmtDay.format(d)}</small>
                {fmtDate.format(d)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={s.fieldset}>
        <legend>Jam tersedia</legend>
        <div className={s.timeGrid}>
          {times.map((t) => {
            const full = day === 0 && fullTimes.has(t);
            return (
              <label key={t} className={s.toggle} data-disabled={full || undefined}>
                <input type="radio" name="time" disabled={full} checked={time === t} onChange={() => setTime(t)} />
                <span>
                  {t}
                  {full && <span className={s.srOnly}> (penuh)</span>}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <button type="submit" className={s.btnPrimary} disabled={!time} aria-disabled={!time}>
        {time ? `Konfirmasi · ${time}` : "Pilih jam terlebih dahulu"}
      </button>
    </form>
  );
}
