"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import s from "./styles.module.css";

const plans = [
  { name: "Hobby", monthly: 0, perks: ["3 proyek", "100 GB bandwidth", "Domain kustom"] },
  { name: "Pro", monthly: 299_000, perks: ["Proyek tanpa batas", "1 TB bandwidth", "Preview per PR", "Dukungan prioritas"], featured: true },
  { name: "Tim", monthly: 899_000, perks: ["Semua fitur Pro", "SSO & audit log", "SLA 99,99%"] },
];

const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

export function PricingToggle() {
  const [yearly, setYearly] = useState(true);

  return (
    <div className={s.priceWrap}>
      <div className={s.switchRow}>
        <span id="ol-billing">Bulanan</span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-labelledby="ol-billing ol-billing-y"
          onClick={() => setYearly((v) => !v)}
          className={s.switch}
        >
          <span />
        </button>
        <span id="ol-billing-y">
          Tahunan <em className={s.save}>hemat 20%</em>
        </span>
      </div>
      <ul className={s.plans}>
        {plans.map((p) => {
          const price = yearly ? Math.round(p.monthly * 0.8) : p.monthly;
          return (
            <li key={p.name} className={s.plan} data-featured={p.featured || undefined}>
              <h3>{p.name}</h3>
              <p className={s.price} aria-live="polite">
                {price === 0 ? "Gratis" : idr.format(price)}
                {price > 0 && <small>/bln</small>}
              </p>
              <ul>
                {p.perks.map((k) => (
                  <li key={k}>
                    <Check size={14} aria-hidden /> {k}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
