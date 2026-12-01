"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { filters, works, type Category } from "./content";
import s from "./styles.module.css";

/**
 * Filterable portfolio with a native <dialog> lightbox: focus is trapped and
 * restored by the browser, Esc closes, arrow keys navigate.
 */
export function Gallery() {
  const [filter, setFilter] = useState<Category | "semua">("semua");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const list = works.filter((w) => filter === "semua" || w.category === filter);
  const current = open !== null ? list[open] : null;

  const show = (i: number) => {
    setOpen(i);
    dialogRef.current?.showModal();
  };
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length));

  return (
    <>
      <div className={s.filters} role="group" aria-label="Filter karya">
        {filters.map((f) => (
          <button key={f.id} type="button" aria-pressed={filter === f.id} className={s.filter} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
        <span className={s.count} aria-live="polite">
          {String(list.length).padStart(2, "0")} karya
        </span>
      </div>

      <ul className={s.grid}>
        {list.map((w, i) => (
          <li key={w.id} className={s.item} data-wide={i % 3 === 0 || undefined}>
            <button type="button" className={s.thumb} onClick={() => show(i)} aria-label={`Buka ${w.title}`}>
              <Image src={w.image} alt={w.alt} fill sizes="(min-width: 960px) 40vw, 92vw" className={s.cover} />
            </button>
            <div className={s.caption}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <strong>{w.title}</strong>
              <span>{w.year}</span>
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={s.lightbox}
        aria-label={current ? current.title : "Pratinjau karya"}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          // Click on the backdrop (the dialog element itself) closes it.
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        {current && (
          <div className={s.lightboxInner}>
            <div className={s.lightboxImg}>
              <Image key={current.id} src={current.image} alt={current.alt} fill sizes="90vw" className={s.contain} />
            </div>
            <div className={s.lightboxBar}>
              <div>
                <strong>{current.title}</strong>
                <span>
                  {current.client} · {current.year}
                </span>
              </div>
              <div className={s.lightboxNav}>
                <button type="button" onClick={() => step(-1)} aria-label="Karya sebelumnya">
                  <ChevronLeft size={22} aria-hidden />
                </button>
                <span aria-live="polite">
                  {(open ?? 0) + 1} / {list.length}
                </span>
                <button type="button" onClick={() => step(1)} aria-label="Karya berikutnya">
                  <ChevronRight size={22} aria-hidden />
                </button>
                <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Tutup" autoFocus>
                  <X size={22} aria-hidden />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
