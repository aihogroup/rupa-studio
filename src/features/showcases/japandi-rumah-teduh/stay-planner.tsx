"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { idr, rooms, stayTotal, type RoomId } from "./content";
import s from "./styles.module.css";

function Counter({ label, value, min, max, onChange, unit }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void; unit: string }) {
  const id = useId();
  return (
    <div className={s.counter}>
      <span id={id}>{label}</span>
      <div role="group" aria-labelledby={id} className={s.counterCtl}>
        <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`Kurangi ${label.toLowerCase()}`}>
          −
        </button>
        <output aria-live="polite">
          {value} {unit}
        </output>
        <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`Tambah ${label.toLowerCase()}`}>
          +
        </button>
      </div>
    </div>
  );
}

export function StayPlanner() {
  const id = useId();
  const [roomId, setRoomId] = useState<RoomId>("kayu");
  const [nights, setNights] = useState(3);
  const [guests, setGuests] = useState(2);
  const [breakfast, setBreakfast] = useState(true);

  const room = rooms.find((r) => r.id === roomId)!;
  const maxGuests = room.guests + 1;
  const g = Math.min(guests, maxGuests);
  const { subtotal, tax, total } = stayTotal(room.price, nights, g, room.guests, breakfast);

  return (
    <div className={s.planner}>
      <fieldset className={s.roomPick}>
        <legend className={s.srOnly}>Pilih kamar</legend>
        {rooms.map((r) => (
          <label key={r.id} className={s.roomOption}>
            <input type="radio" name={`${id}-room`} value={r.id} checked={roomId === r.id} onChange={() => setRoomId(r.id)} />
            <span className={s.roomCard}>
              <span className={s.roomPhoto}>
                <Image src={r.image} alt={r.alt} fill sizes="(min-width: 960px) 30vw, 90vw" className={s.cover} />
              </span>
              <span className={s.roomMeta}>
                <span className={s.kanji} aria-hidden>
                  {r.kanji}
                </span>
                <strong>{r.name}</strong>
                <small>
                  {r.size} m² · {r.guests} tamu · {idr.format(r.price)}/malam
                </small>
                <small>{r.note}</small>
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className={s.summary}>
        <Counter label="Malam" value={nights} min={1} max={14} onChange={setNights} unit="malam" />
        <Counter label="Tamu" value={g} min={1} max={maxGuests} onChange={setGuests} unit="orang" />
        <label className={s.check}>
          <input type="checkbox" checked={breakfast} onChange={(e) => setBreakfast(e.target.checked)} />
          <span>Sarapan musiman ({idr.format(180_000)}/orang/hari)</span>
        </label>
        <dl className={s.bill} aria-live="polite">
          <div>
            <dt>Subtotal</dt>
            <dd>{idr.format(subtotal)}</dd>
          </div>
          <div>
            <dt>Pajak & layanan 21%</dt>
            <dd>{idr.format(tax)}</dd>
          </div>
          <div className={s.billTotal}>
            <dt>Total</dt>
            <dd>{idr.format(total)}</dd>
          </div>
        </dl>
        {guests > maxGuests && <p className={s.note}>Maksimal {maxGuests} tamu untuk {room.name}.</p>}
        <a href="#kontak" className={s.btn}>
          Minta ketersediaan
        </a>
      </div>
    </div>
  );
}
