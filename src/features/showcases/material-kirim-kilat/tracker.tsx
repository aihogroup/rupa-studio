"use client";

import { useId, useState } from "react";
import { CheckCircle2, PackageSearch, Search, Truck } from "lucide-react";
import { shipments } from "./content";
import s from "./styles.module.css";

const PATTERN = /^KK\d{10}$/;

export function Tracker() {
  const id = useId();
  const [value, setValue] = useState("");
  const [query, setQuery] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const normalized = value.trim().toUpperCase().replace(/\s+/g, "");
  const formatError = touched && normalized !== "" && !PATTERN.test(normalized) ? "Format resi: KK diikuti 10 angka, contoh KK2026120101" : "";
  const result = query ? shipments[query] : undefined;

  return (
    <div className={s.trackerCard}>
      <form
        className={s.searchRow}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setTouched(true);
          if (PATTERN.test(normalized)) setQuery(normalized);
        }}
      >
        <div className={s.textField} data-invalid={Boolean(formatError) || undefined}>
          <label htmlFor={`${id}-resi`}>Nomor resi</label>
          <input
            id={`${id}-resi`}
            value={value}
            maxLength={16}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder="KK2026120101"
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => setTouched(true)}
            aria-invalid={Boolean(formatError)}
            aria-describedby={`${id}-help`}
          />
          <span id={`${id}-help`} className={s.supporting}>
            {formatError || "Coba KK2026120101 atau KK2026113007"}
          </span>
        </div>
        <button type="submit" className={s.fabSmall} aria-label="Lacak paket">
          <Search size={22} aria-hidden />
        </button>
      </form>

      <div aria-live="polite">
        {query && !result && (
          <div className={s.emptyState}>
            <PackageSearch size={32} aria-hidden />
            <p>
              Resi <strong>{query}</strong> belum terdaftar. Pastikan nomor sesuai struk pengiriman.
            </p>
          </div>
        )}
        {query && result && (
          <div className={s.trackResult}>
            <div className={s.statusRow}>
              <span className={s.statusChip} data-status={result.status}>
                {result.status === "delivered" ? <CheckCircle2 size={18} aria-hidden /> : <Truck size={18} aria-hidden />}
                {result.status === "delivered" ? "Terkirim" : "Dalam perjalanan"}
              </span>
              <span>Tujuan: {result.to}</span>
            </div>
            <ol className={s.timeline}>
              {[...result.events].reverse().map((ev, i) => (
                <li key={ev.time} data-current={i === 0 || undefined}>
                  <span className={s.dot} aria-hidden />
                  <div>
                    <strong>{ev.label}</strong>
                    <span>
                      {ev.place} · {ev.time}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
