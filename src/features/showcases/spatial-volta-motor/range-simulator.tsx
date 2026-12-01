"use client";

import { useId, useState } from "react";
import { BatteryCharging, Gauge, Snowflake, Thermometer, Zap } from "lucide-react";
import { chargeMinutes, estimateRange, idr, styles, variants, type DriveStyle, type VariantId } from "./content";
import s from "./styles.module.css";

const ROUTES = [
  { km: 60, label: "Jakarta → Bogor" },
  { km: 150, label: "Jakarta → Bandung" },
  { km: 330, label: "Bandung → Semarang" },
  { km: 450, label: "Jakarta → Semarang" },
];

export function RangeSimulator() {
  const id = useId();
  const [variantId, setVariantId] = useState<VariantId>("jauh");
  const [style, setStyle] = useState<DriveStyle>("normal");
  const [ac, setAc] = useState(true);
  const [temp, setTemp] = useState(30);

  const v = variants.find((x) => x.id === variantId)!;
  const factor = styles.find((x) => x.id === style)!.factor;
  const range = estimateRange(v.battery, v.efficiency, factor, ac, temp);
  const minutes = chargeMinutes(v.battery, v.dcPeak);
  const max = 650;

  return (
    <div className={s.simGrid}>
      <form className={`${s.panel} ${s.controls}`} onSubmit={(e) => e.preventDefault()} aria-label="Pengaturan simulasi">
        <fieldset className={s.fieldset}>
          <legend>Varian</legend>
          <div className={s.segmented}>
            {variants.map((x) => (
              <label key={x.id}>
                <input type="radio" name={`${id}-v`} value={x.id} checked={variantId === x.id} onChange={() => setVariantId(x.id)} />
                <span>{x.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={s.fieldset}>
          <legend>Mode berkendara</legend>
          <div className={s.segmented}>
            {styles.map((x) => (
              <label key={x.id}>
                <input type="radio" name={`${id}-s`} value={x.id} checked={style === x.id} onChange={() => setStyle(x.id)} />
                <span>{x.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={s.fieldset}>
          <div className={s.rowBetween}>
            <label htmlFor={`${id}-t`}>
              <Thermometer size={16} aria-hidden /> Suhu luar
            </label>
            <output htmlFor={`${id}-t`}>{temp}°C</output>
          </div>
          <input id={`${id}-t`} type="range" min={18} max={38} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className={s.range} aria-valuetext={`${temp} derajat Celsius`} />
        </div>

        <label className={s.toggle}>
          <span>
            <Snowflake size={16} aria-hidden /> AC menyala
          </span>
          <input type="checkbox" role="switch" checked={ac} onChange={(e) => setAc(e.target.checked)} />
          <span className={s.toggleTrack} aria-hidden />
        </label>
      </form>

      <div className={`${s.panel} ${s.result}`} aria-live="polite">
        <span className={s.overline}>Estimasi jarak tempuh</span>
        <strong className={s.bigNumber}>
          {range}
          <small> km</small>
        </strong>
        <div className={s.meter} role="img" aria-label={`${range} dari ${max} kilometer`}>
          <span style={{ inlineSize: `${Math.min(100, (range / max) * 100)}%` }} />
        </div>
        <ul className={s.routes}>
          {ROUTES.map((r) => {
            const ok = range >= r.km;
            return (
              <li key={r.label} data-ok={ok}>
                <span>{r.label}</span>
                <span>{ok ? "Sekali isi ✓" : "Perlu 1× isi daya"}</span>
              </li>
            );
          })}
        </ul>
        <dl className={s.specRow}>
          <div>
            <dt>
              <BatteryCharging size={16} aria-hidden /> Baterai
            </dt>
            <dd>{v.battery} kWh</dd>
          </div>
          <div>
            <dt>
              <Zap size={16} aria-hidden /> 10–80%
            </dt>
            <dd>{minutes} mnt</dd>
          </div>
          <div>
            <dt>
              <Gauge size={16} aria-hidden /> 0–100
            </dt>
            <dd>{v.zeroTo100.toLocaleString("id-ID")} dtk</dd>
          </div>
        </dl>
        <p className={s.price}>
          Mulai <strong>{idr.format(v.price)}</strong> OTR Jakarta
        </p>
      </div>
    </div>
  );
}
