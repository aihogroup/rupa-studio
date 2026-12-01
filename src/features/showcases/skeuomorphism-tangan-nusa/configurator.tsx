"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import s from "./styles.module.css";

const materials = [
  { id: "rotan", label: "Rotan", base: 180_000 },
  { id: "gerabah", label: "Gerabah", base: 150_000 },
  { id: "bambu", label: "Bambu", base: 120_000 },
] as const;
const sizes = [
  { id: "S", mult: 1 },
  { id: "M", mult: 1.5 },
  { id: "L", mult: 2.2 },
] as const;

const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

/** Physical-feeling controls: rocker switches, a dial-like size selector,
 *  brass stepper and a paper receipt that updates live. */
export function Configurator() {
  const id = useId();
  const [material, setMaterial] = useState<(typeof materials)[number]["id"]>("rotan");
  const [size, setSize] = useState<(typeof sizes)[number]["id"]>("M");
  const [qty, setQty] = useState(2);
  const [engrave, setEngrave] = useState(false);

  const m = materials.find((x) => x.id === material)!;
  const sz = sizes.find((x) => x.id === size)!;
  const unit = Math.round(m.base * sz.mult + (engrave ? 35_000 : 0));
  const total = unit * qty;

  return (
    <div className={s.workbench}>
      <form className={s.controls} aria-label="Konfigurasi pesanan" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className={s.label}>Bahan</legend>
          <div className={s.rockers}>
            {materials.map((x) => (
              <label key={x.id} className={s.rocker}>
                <input type="radio" name={`${id}-mat`} checked={material === x.id} onChange={() => setMaterial(x.id)} />
                <span>{x.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={s.label}>Ukuran</legend>
          <div className={s.dial} data-pos={size}>
            <span className={s.dialKnob} aria-hidden />
            {sizes.map((x) => (
              <label key={x.id} className={s.dialStop}>
                <input type="radio" name={`${id}-size`} checked={size === x.id} onChange={() => setSize(x.id)} />
                <span>{x.id}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={s.row}>
          <div>
            <span className={s.label} id={`${id}-qty`}>Jumlah</span>
            <div className={s.stepper} role="group" aria-labelledby={`${id}-qty`}>
              <button type="button" className={s.brassRound} onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Kurangi jumlah" disabled={qty <= 1}>
                <Minus size={18} aria-hidden />
              </button>
              <output className={s.odometer} aria-live="polite">{String(qty).padStart(2, "0")}</output>
              <button type="button" className={s.brassRound} onClick={() => setQty((q) => Math.min(50, q + 1))} aria-label="Tambah jumlah" disabled={qty >= 50}>
                <Plus size={18} aria-hidden />
              </button>
            </div>
          </div>
          <div className={s.toggleWrap}>
            <span className={s.label} id={`${id}-engrave`}>Ukir nama</span>
            <button
              type="button"
              role="switch"
              aria-checked={engrave}
              aria-labelledby={`${id}-engrave`}
              onClick={() => setEngrave((v) => !v)}
              className={s.toggle}
            />
          </div>
        </div>
      </form>

      <div className={s.receipt} aria-live="polite">
        <p className={s.receiptHead}>NOTA PESANAN</p>
        <dl>
          <div><dt>Bahan</dt><dd>{m.label}</dd></div>
          <div><dt>Ukuran</dt><dd>{size}</dd></div>
          <div><dt>Ukir nama</dt><dd>{engrave ? "Ya (+Rp35.000)" : "Tidak"}</dd></div>
          <div><dt>Harga satuan</dt><dd>{idr.format(unit)}</dd></div>
          <div><dt>Jumlah</dt><dd>× {qty}</dd></div>
        </dl>
        <p className={s.receiptTotal}>
          <span>Total</span>
          <strong>{idr.format(total)}</strong>
        </p>
        <p className={s.receiptNote}>Estimasi selesai 14–21 hari kerja</p>
        <button type="button" className={s.brassBtn}>Kirim ke pengrajin</button>
      </div>
    </div>
  );
}
