"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { useLocalStorageState } from "@/lib/hooks";
import { categories, idr, items, type Category } from "./content";
import s from "./styles.module.css";

const WISH_KEY = "kk-wishlist-v1";
const EMPTY: string[] = [];

/** Filterable drop grid with a wishlist persisted across reloads. */
export function DropGrid() {
  const [filter, setFilter] = useState<Category | "semua">("semua");
  const [wish, setWish] = useLocalStorageState<string[]>(WISH_KEY, EMPTY);
  const [onlyWish, setOnlyWish] = useState(false);

  const visible = items.filter((i) => (filter === "semua" || i.category === filter) && (!onlyWish || wish.includes(i.id)));

  const toggle = (id: string) => setWish((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <div>
      <div className={s.toolbar}>
        <div className={s.chips} role="group" aria-label="Filter kategori">
          {categories.map((c) => (
            <button key={c.id} type="button" className={s.chip} aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <button type="button" className={s.wishToggle} aria-pressed={onlyWish} onClick={() => setOnlyWish((v) => !v)}>
          <Heart size={16} aria-hidden fill={onlyWish ? "currentColor" : "none"} /> Wishlist ({wish.length})
        </button>
      </div>

      <p className={s.srOnly} role="status">
        {visible.length} produk ditampilkan
      </p>

      {visible.length === 0 ? (
        <div className={s.empty}>
          <p>Wishlist masih kosong. Ketuk ♥ pada produk favoritmu.</p>
          <button type="button" className={s.bubbleBtn} onClick={() => setOnlyWish(false)}>
            Lihat semua drop
          </button>
        </div>
      ) : (
        <ul className={s.dropGrid}>
          {visible.map((i) => {
            const liked = wish.includes(i.id);
            const soldOut = i.tag === "HABIS";
            return (
              <li key={i.id} className={s.window}>
                <div className={s.titleBar} aria-hidden>
                  <span>{i.id}.exe</span>
                  <span className={s.winDots}>
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className={s.stage}>
                  <span
                    aria-hidden
                    className={s.blob}
                    style={{ "--c1": i.chrome[0], "--c2": i.chrome[1], "--c3": i.chrome[2] } as React.CSSProperties}
                  />
                  {i.tag && <span className={s.sticker}>{i.tag}</span>}
                  <button
                    type="button"
                    className={s.heart}
                    aria-pressed={liked}
                    aria-label={`${liked ? "Hapus" : "Simpan"} ${i.name} ${liked ? "dari" : "ke"} wishlist`}
                    onClick={() => toggle(i.id)}
                  >
                    <Heart size={20} aria-hidden fill={liked ? "currentColor" : "none"} />
                  </button>
                </div>
                <div className={s.itemBody}>
                  <h3>{i.name}</h3>
                  <p className={s.price}>
                    {i.tag === "-30%" ? (
                      <>
                        <data value={Math.round(i.price * 0.7)}>{idr.format(Math.round(i.price * 0.7))}</data> <s>{idr.format(i.price)}</s>
                      </>
                    ) : (
                      <data value={i.price}>{idr.format(i.price)}</data>
                    )}
                  </p>
                  <p className={s.sizes}>{soldOut ? "Stok habis — restock Januari" : `Ukuran: ${i.sizes.join(" · ")}`}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
