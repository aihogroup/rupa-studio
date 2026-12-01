"use client";

import { useId, useState } from "react";
import { idr, idrShort, monthlyInstallment, units } from "./content";
import s from "./styles.module.css";

const TENORS = [10, 15, 20, 25];

export function MortgageCalculator() {
  const id = useId();
  const [unitId, setUnitId] = useState(units[1].id);
  const [dp, setDp] = useState(20);
  const [tenor, setTenor] = useState(15);
  const [rateText, setRateText] = useState("7,5");

  // Keep the raw text so typing is never fought; derive a safe, clamped rate.
  const parsed = Number(rateText.replace(",", "."));
  const rateValid = rateText.trim() !== "" && !Number.isNaN(parsed) && parsed >= 3 && parsed <= 15;
  const rate = rateValid ? parsed : 7.5;

  const unit = units.find((u) => u.id === unitId)!;
  const down = Math.round((unit.price * dp) / 100);
  const loan = unit.price - down;
  const monthly = monthlyInstallment(loan, rate, tenor);
  // Banks typically cap installments at ~30% of income.
  const income = monthly / 0.3;

  return (
    <form className={s.calc} onSubmit={(e) => e.preventDefault()} aria-label="Simulasi KPR">
      <fieldset className={s.calcField}>
        <legend>Pilih tipe rumah</legend>
        <div className={s.unitRadios}>
          {units.map((u) => (
            <label key={u.id}>
              <input type="radio" name={`${id}-unit`} value={u.id} checked={unitId === u.id} onChange={() => setUnitId(u.id)} />
              <span>
                <em>{u.name}</em> {idrShort(u.price)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={s.calcField}>
        <div className={s.calcRow}>
          <label htmlFor={`${id}-dp`}>Uang muka</label>
          <output htmlFor={`${id}-dp`}>
            {dp}% · {idrShort(down)}
          </output>
        </div>
        <input
          id={`${id}-dp`}
          type="range"
          min={10}
          max={50}
          step={5}
          value={dp}
          onChange={(e) => setDp(Number(e.target.value))}
          aria-valuetext={`${dp} persen`}
          className={s.range}
        />
      </div>

      <div className={s.calcSplit}>
        <div className={s.calcField}>
          <label htmlFor={`${id}-tenor`}>Tenor</label>
          <select id={`${id}-tenor`} value={tenor} onChange={(e) => setTenor(Number(e.target.value))} className={s.select}>
            {TENORS.map((t) => (
              <option key={t} value={t}>
                {t} tahun
              </option>
            ))}
          </select>
        </div>
        <div className={s.calcField}>
          <label htmlFor={`${id}-rate`}>Bunga / tahun (%)</label>
          <input
            id={`${id}-rate`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={rateText}
            onChange={(e) => setRateText(e.target.value.replace(/[^0-9.,]/g, "").slice(0, 5))}
            aria-invalid={!rateValid}
            aria-describedby={`${id}-rate-hint`}
            className={s.select}
          />
          <small id={`${id}-rate-hint`} className={rateValid ? s.hint : s.hintError}>
            {rateValid ? "Rentang 3–15%" : "Isi 3–15%. Sementara dihitung 7,5%."}
          </small>
        </div>
      </div>

      <div className={s.calcResult} aria-live="polite">
        <span className={s.overline}>Cicilan per bulan</span>
        <strong>{idr.format(Math.round(monthly))}</strong>
        <p>
          Pokok pinjaman {idrShort(loan)}. Disarankan penghasilan minimal {idr.format(Math.round(income / 100_000) * 100_000)} per bulan. Simulasi
          bunga tetap; angka final mengikuti kebijakan bank.
        </p>
      </div>
    </form>
  );
}
