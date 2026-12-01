"use client";

import { useRef, useState } from "react";
import { useLocalStorageState } from "@/lib/hooks";
import { classes, days, daysLong } from "./content";
import s from "./styles.module.css";

const KEY = "gc-bookings-v1";
const NONE: string[] = [];

/** ARIA tabs per weekday; booking toggles persist across reloads. */
export function ClassSchedule() {
  const [day, setDay] = useState(0);
  const [booked, setBooked] = useLocalStorageState<string[]>(KEY, NONE);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (d: number) => {
    const next = (d + days.length) % days.length;
    setDay(next);
    tabs.current[next]?.focus();
  };
  const onKey = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: day + 1, ArrowLeft: day - 1, Home: 0, End: days.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key]);
    }
  };

  const list = classes.filter((c) => c.day === day);
  const toggle = (id: string) => setBooked((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]));

  return (
    <div className={s.schedule}>
      <div role="tablist" aria-label="Hari" className={s.dayTabs} onKeyDown={onKey}>
        {days.map((d, i) => (
          <button
            key={d}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`gc-tab-${i}`}
            aria-selected={day === i}
            aria-controls="gc-panel"
            aria-label={daysLong[i]}
            tabIndex={day === i ? 0 : -1}
            className={s.dayTab}
            onClick={() => setDay(i)}
          >
            {d}
          </button>
        ))}
      </div>

      <div id="gc-panel" role="tabpanel" aria-labelledby={`gc-tab-${day}`}>
        <p className={s.bookedNote} aria-live="polite">
          Kamu sudah booking <strong>{booked.length}</strong> kelas minggu ini.
        </p>
        <ul className={s.classList}>
          {list.map((c) => {
            const mine = booked.includes(c.id);
            const taken = c.booked + (mine ? 1 : 0);
            const full = taken >= c.capacity && !mine;
            return (
              <li key={c.id} className={s.classCard} data-color={c.color}>
                <span className={s.classTime}>{c.time}</span>
                <div className={s.classInfo}>
                  <h3>{c.name}</h3>
                  <p>
                    {c.coach} · {c.level}
                  </p>
                  <div className={s.spots} aria-hidden>
                    <span style={{ inlineSize: `${Math.min(100, (taken / c.capacity) * 100)}%` }} />
                  </div>
                  <small>{full ? "Penuh — masuk daftar tunggu" : `${c.capacity - taken} slot tersisa`}</small>
                </div>
                <button
                  type="button"
                  className={s.bookBtn}
                  aria-pressed={mine}
                  disabled={full}
                  onClick={() => toggle(c.id)}
                  aria-label={`${mine ? "Batalkan" : "Booking"} ${c.name} ${daysLong[day]} ${c.time}`}
                >
                  {mine ? "✓ Booked" : full ? "Penuh" : "Booking"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
