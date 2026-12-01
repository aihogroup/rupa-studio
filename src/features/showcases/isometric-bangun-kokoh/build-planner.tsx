"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { buildingTypes, estimateBuild, finishes, idrShort, type BuildingId, type FinishId } from "./content";
import { IsoBuilding } from "./iso-building";
import s from "./styles.module.css";

export function BuildPlanner() {
  const id = useId();
  const [type, setType] = useState<BuildingId>("rumah");
  const [floors, setFloors] = useState(2);
  const [finish, setFinish] = useState<FinishId>("standar");

  const t = buildingTypes.find((b) => b.id === type)!;
  const f = Math.min(floors, t.maxFloors);
  const est = estimateBuild(type, f, finish);

  return (
    <div className={s.planner}>
      <div className={s.stage}>
        <IsoBuilding key={type} floors={f} w={t.w} d={t.d} color={t.color} label={`Ilustrasi ${t.label} ${f} lantai`} />
        <span className={s.stageTag}>
          {t.label} · {f} lantai
        </span>
      </div>

      <form className={s.panel} onSubmit={(e) => e.preventDefault()} aria-label="Rencana bangunan">
        <fieldset className={s.field}>
          <legend>Jenis bangunan</legend>
          <div className={s.tiles}>
            {buildingTypes.map((b) => (
              <label key={b.id}>
                <input type="radio" name={`${id}-type`} value={b.id} checked={type === b.id} onChange={() => setType(b.id)} />
                <span>
                  <i style={{ background: b.color[0] }} aria-hidden />
                  {b.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={s.field}>
          <span id={`${id}-fl`} className={s.fieldLabel}>
            Jumlah lantai <small>(maks. {t.maxFloors})</small>
          </span>
          <div className={s.stepper} role="group" aria-labelledby={`${id}-fl`}>
            <button type="button" onClick={() => setFloors(Math.max(1, f - 1))} disabled={f <= 1} aria-label="Kurangi lantai">
              <Minus size={18} aria-hidden />
            </button>
            <output aria-live="polite">{f}</output>
            <button type="button" onClick={() => setFloors(Math.min(t.maxFloors, f + 1))} disabled={f >= t.maxFloors} aria-label="Tambah lantai">
              <Plus size={18} aria-hidden />
            </button>
          </div>
        </div>

        <fieldset className={s.field}>
          <legend>Kualitas finishing</legend>
          <div className={s.tiles}>
            {finishes.map((x) => (
              <label key={x.id}>
                <input type="radio" name={`${id}-fin`} value={x.id} checked={finish === x.id} onChange={() => setFinish(x.id)} />
                <span>{x.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <dl className={s.estimate} aria-live="polite">
          <div>
            <dt>Luas bangunan</dt>
            <dd>{est.area.toLocaleString("id-ID")} m²</dd>
          </div>
          <div>
            <dt>Estimasi biaya</dt>
            <dd>{idrShort(est.cost)}</dd>
          </div>
          <div>
            <dt>Durasi</dt>
            <dd>± {est.months} bulan</dd>
          </div>
        </dl>
      </form>
    </div>
  );
}
