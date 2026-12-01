"use client";

import { useId, useState } from "react";
import { addons, estimate, idr, idrM, PER_GUEST, venues, type AddonId, type VenueId } from "./content";
import s from "./styles.module.css";

export function PackageBuilder() {
  const id = useId();
  const [venue, setVenue] = useState<VenueId>("ballroom");
  const [guests, setGuests] = useState(400);
  const [picked, setPicked] = useState<AddonId[]>(["photo"]);

  const total = estimate(venue, guests, picked);
  const toggle = (a: AddonId) => setPicked((p) => (p.includes(a) ? p.filter((x) => x !== a) : [...p, a]));

  return (
    <form className={s.builder} onSubmit={(e) => e.preventDefault()} aria-label="Perancang paket pernikahan">
      <div className={s.builderCols}>
        <fieldset className={s.group}>
          <legend>I. Venue</legend>
          {venues.map((v) => (
            <label key={v.id} className={s.option}>
              <input type="radio" name={`${id}-venue`} value={v.id} checked={venue === v.id} onChange={() => setVenue(v.id)} />
              <span>
                <strong>{v.label}</strong>
                <small>
                  {v.note} · mulai {idrM(v.base)}
                </small>
              </span>
            </label>
          ))}
        </fieldset>

        <div className={s.group}>
          <div className={s.groupHead}>
            <label htmlFor={`${id}-guests`}>II. Jumlah tamu</label>
            <output htmlFor={`${id}-guests`}>{guests.toLocaleString("id-ID")} tamu</output>
          </div>
          <input
            id={`${id}-guests`}
            type="range"
            min={100}
            max={1500}
            step={50}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className={s.range}
            aria-valuetext={`${guests} tamu`}
          />
          <small className={s.hint}>Katering {idr.format(PER_GUEST)} per tamu, termasuk dekorasi meja.</small>

          <fieldset className={s.group}>
            <legend>III. Tambahan</legend>
            {addons.map((a) => (
              <label key={a.id} className={s.option}>
                <input type="checkbox" checked={picked.includes(a.id)} onChange={() => toggle(a.id)} />
                <span>
                  <strong>{a.label}</strong>
                  <small>{idrM(a.price)}</small>
                </span>
              </label>
            ))}
          </fieldset>
        </div>
      </div>

      <div className={s.totalPlate} aria-live="polite">
        <span className={s.ornament} aria-hidden>
          ◆
        </span>
        <span>Estimasi investasi</span>
        <strong>{idr.format(total)}</strong>
        <small>Termasuk koordinator hari-H dan gladi resik. Belum termasuk pajak.</small>
      </div>
    </form>
  );
}
