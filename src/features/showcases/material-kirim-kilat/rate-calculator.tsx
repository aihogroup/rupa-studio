"use client";

import { useId, useState } from "react";
import { ArrowLeftRight, Minus, Plus } from "lucide-react";
import { cities, idr, services, shippingCost, type City, type ServiceId } from "./content";
import s from "./styles.module.css";

export function RateCalculator() {
  const id = useId();
  const [from, setFrom] = useState<City>("Jakarta");
  const [to, setTo] = useState<City>("Surabaya");
  const [kg, setKg] = useState(2);
  const [service, setService] = useState<ServiceId>("reguler");

  const svc = services.find((x) => x.id === service)!;
  const cost = shippingCost(from, to, kg, service);
  const eta = svc.days[0] === svc.days[1] ? `${svc.days[0]} hari` : `${svc.days[0]}–${svc.days[1]} hari`;

  const step = (d: number) => setKg((v) => Math.min(30, Math.max(0.5, Math.round((v + d) * 2) / 2)));

  return (
    <form className={s.rateCard} onSubmit={(e) => e.preventDefault()} aria-label="Cek ongkos kirim">
      <div className={s.routeRow}>
        <div className={s.selectField}>
          <label htmlFor={`${id}-from`}>Asal</label>
          <select id={`${id}-from`} value={from} onChange={(e) => setFrom(e.target.value as City)}>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className={s.iconBtn}
          aria-label="Tukar asal dan tujuan"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
        >
          <ArrowLeftRight size={20} aria-hidden />
        </button>
        <div className={s.selectField}>
          <label htmlFor={`${id}-to`}>Tujuan</label>
          <select id={`${id}-to`} value={to} onChange={(e) => setTo(e.target.value as City)}>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={s.weightRow}>
        <span id={`${id}-kg`}>Berat paket</span>
        <div className={s.stepper} role="group" aria-labelledby={`${id}-kg`}>
          <button type="button" className={s.iconBtn} onClick={() => step(-0.5)} disabled={kg <= 0.5} aria-label="Kurangi 0,5 kg">
            <Minus size={18} aria-hidden />
          </button>
          <output aria-live="polite">{kg.toLocaleString("id-ID")} kg</output>
          <button type="button" className={s.iconBtn} onClick={() => step(0.5)} disabled={kg >= 30} aria-label="Tambah 0,5 kg">
            <Plus size={18} aria-hidden />
          </button>
        </div>
      </div>

      <fieldset className={s.segmentedField}>
        <legend>Layanan</legend>
        <div className={s.segmented}>
          {services.map((x) => (
            <label key={x.id}>
              <input type="radio" name={`${id}-svc`} value={x.id} checked={service === x.id} onChange={() => setService(x.id)} />
              <span>{x.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={s.costPanel} aria-live="polite">
        <span>Estimasi ongkir</span>
        <strong>{idr.format(cost)}</strong>
        <span>
          {from} → {to} · tiba {eta}
        </span>
      </div>
    </form>
  );
}
