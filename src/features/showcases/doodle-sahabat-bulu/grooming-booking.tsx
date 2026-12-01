"use client";

import { useId, useState } from "react";
import { groomingQuote, idr, pets, services, sizes, slots, takenSlots, type PetId, type ServiceId, type SizeId } from "./content";
import s from "./styles.module.css";

export function GroomingBooking() {
  const id = useId();
  const [pet, setPet] = useState<PetId>("anjing");
  const [size, setSize] = useState<SizeId>("kecil");
  const [picked, setPicked] = useState<ServiceId[]>(["mandi", "kuku"]);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);

  const quote = groomingQuote(pet, size, picked);
  const toggle = (sid: ServiceId) => setPicked((p) => (p.includes(sid) ? p.filter((x) => x !== sid) : [...p, sid]));
  const nameError = touched && name.trim().length < 2 ? "Tulis nama hewanmu (min. 2 huruf)." : "";
  const slotError = touched && !slot ? "Pilih jam kedatangan dulu ya." : "";

  if (done) {
    return (
      <div className={`${s.sketch} ${s.success}`} role="status">
        <p className={s.successTitle}>Yay! {name.trim()} sudah dijadwalkan 🎉</p>
        <p>
          Hari ini jam {slot}, estimasi {quote.minutes} menit, total {idr.format(quote.price)}. Sampai jumpa di salon!
        </p>
        <button
          type="button"
          className={s.btnSecondary}
          onClick={() => {
            setDone(false);
            setSlot(null);
            setName("");
            setTouched(false);
          }}
        >
          Buat booking lain
        </button>
      </div>
    );
  }

  return (
    <form
      className={s.booking}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
        if (name.trim().length >= 2 && slot) {
          setDone(true);
          return;
        }
        // Move focus to the first invalid control so the error is announced.
        const form = e.currentTarget;
        const target = name.trim().length < 2 ? form.querySelector<HTMLElement>(`#${CSS.escape(`${id}-name`)}`) : form.querySelector<HTMLElement>(`input[name="${id}-slot"]:not(:disabled)`);
        target?.focus();
      }}
    >
      <div className={s.bookingCols}>
        <div className={s.col}>
          <fieldset className={s.group}>
            <legend>1. Siapa yang datang?</legend>
            <div className={s.chips}>
              {pets.map((p) => (
                <label key={p.id}>
                  <input type="radio" name={`${id}-pet`} value={p.id} checked={pet === p.id} onChange={() => setPet(p.id)} />
                  <span className={s.sketchChip}>
                    <span aria-hidden>{p.emoji}</span> {p.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className={s.group}>
            <label htmlFor={`${id}-name`} className={s.legendLike}>
              Nama hewan
            </label>
            <input
              id={`${id}-name`}
              className={s.input}
              value={name}
              maxLength={30}
              autoComplete="off"
              placeholder="contoh: Mochi"
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched(true)}
              aria-invalid={Boolean(nameError)}
              aria-describedby={nameError ? `${id}-name-err` : undefined}
            />
            {nameError && (
              <p id={`${id}-name-err`} className={s.error}>
                {nameError}
              </p>
            )}
          </div>

          <fieldset className={s.group}>
            <legend>2. Ukuran badan</legend>
            <div className={s.chips}>
              {sizes.map((z) => (
                <label key={z.id}>
                  <input type="radio" name={`${id}-size`} value={z.id} checked={size === z.id} onChange={() => setSize(z.id)} />
                  <span className={s.sketchChip}>
                    {z.label} <small>{z.hint}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className={s.col}>
          <fieldset className={s.group}>
            <legend>3. Mau perawatan apa?</legend>
            <div className={s.checklist}>
              {services.map((sv) => (
                <label key={sv.id} className={s.check}>
                  <input
                    type="checkbox"
                    checked={picked.includes(sv.id)}
                    disabled={"required" in sv && sv.required}
                    onChange={() => toggle(sv.id)}
                  />
                  <span className={s.box} aria-hidden />
                  <span>
                    {sv.label}
                    {"required" in sv && sv.required ? <small> (wajib)</small> : null}
                  </span>
                  <span className={s.svPrice}>{idr.format(sv.price)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className={s.group}>
            <legend>4. Jam kedatangan (hari ini)</legend>
            <div className={s.chips}>
              {slots.map((t) => {
                const taken = takenSlots.includes(t);
                return (
                  <label key={t}>
                    <input type="radio" name={`${id}-slot`} value={t} checked={slot === t} disabled={taken} onChange={() => setSlot(t)} aria-describedby={slotError ? `${id}-slot-err` : undefined} />
                    <span className={s.sketchChip} data-taken={taken || undefined}>
                      {t}
                      {taken && <small> penuh</small>}
                    </span>
                  </label>
                );
              })}
            </div>
            {slotError && (
              <p id={`${id}-slot-err`} className={s.error}>
                {slotError}
              </p>
            )}
          </fieldset>
        </div>
      </div>

      <div className={`${s.sketch} ${s.summary}`} aria-live="polite">
        <div>
          <span>Total</span>
          <strong>{idr.format(quote.price)}</strong>
          <small>± {quote.minutes} menit · dijemput gratis radius 3 km</small>
        </div>
        <button type="submit" className={s.btn}>
          Jadwalkan grooming
        </button>
      </div>
    </form>
  );
}
