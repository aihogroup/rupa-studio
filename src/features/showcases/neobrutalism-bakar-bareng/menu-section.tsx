"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { useLocalStorageState } from "@/lib/hooks";
import { categories, idr, menu, type Category } from "./content";
import s from "./styles.module.css";

const CART_KEY = "bb-cart-v1";
type Cart = Record<string, number>;
const EMPTY_CART: Cart = {};

/**
 * Client island holding the cart. Server-rendered sections are passed in as
 * slots (`hero`, `extra`) so they stay static and are not shipped as JS.
 */
export function MenuSection({ hero, extra }: { hero: ReactNode; extra: ReactNode }) {
  // Cart persists across refreshes and tabs (state preservation).
  const [cart, setCart] = useLocalStorageState<Cart>(CART_KEY, EMPTY_CART);
  const [tab, setTab] = useState<Category>("burger");
  const [bump, setBump] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((sum, [id, q]) => sum + (menu.find((m) => m.id === id)?.price ?? 0) * q, 0);

  const change = (id: string, delta: number) =>
    setCart((c) => {
      const q = Math.max(0, Math.min(20, (c[id] ?? 0) + delta));
      const next = { ...c, [id]: q };
      if (q === 0) delete next[id];
      return next;
    });

  function add(id: string) {
    change(id, 1);
    setBump((b) => b + 1);
    navigator.vibrate?.(15);
  }

  // Roving focus for the tablist (Left/Right/Home/End).
  function onTabKey(e: KeyboardEvent) {
    const i = categories.findIndex((c) => c.id === tab);
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: categories.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = categories[(map[e.key] + categories.length) % categories.length].id;
    setTab(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <>
      <header className={`${s.container} ${s.header}`}>
        <a href="#top" className={`${s.logo} ${s.display}`}>
          BAKAR<span>BARENG</span>
        </a>
        <nav aria-label="Navigasi Bakar Bareng" className={s.nav}>
          <a href="#menu">Menu</a>
          <a href="#reservasi">Lokasi</a>
        </nav>
        <button
          type="button"
          className={`${s.btn} ${s.btnYellow} ${s.cartBtn}`}
          onClick={() => dialogRef.current?.showModal()}
          aria-haspopup="dialog"
        >
          <ShoppingCart size={18} aria-hidden />
          <span className={s.srOnly}>Keranjang,</span>
          <span key={bump} className={s.count} aria-live="polite">
            {count}
          </span>
          <span className={s.srOnly}>item</span>
        </button>
      </header>

      <main id="top">
        {hero}

        <section id="menu" className={s.container} aria-labelledby="bb-menu">
          <h2 id="bb-menu" className={`${s.display} ${s.h2}`}>
            MENU HARI INI
          </h2>
          <div role="tablist" aria-label="Kategori menu" className={s.tabs} onKeyDown={onTabKey}>
            {categories.map((c) => (
              <button
                key={c.id}
                ref={(el) => {
                  tabRefs.current[c.id] = el;
                }}
                role="tab"
                id={`bb-tab-${c.id}`}
                aria-selected={tab === c.id}
                aria-controls="bb-panel"
                tabIndex={tab === c.id ? 0 : -1}
                className={s.tab}
                onClick={() => setTab(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <ul id="bb-panel" role="tabpanel" aria-labelledby={`bb-tab-${tab}`} className={s.menuGrid}>
            {menu
              .filter((m) => m.category === tab)
              .map((m) => (
                <li key={m.id} className={s.menuCard} style={{ "--c": m.color } as React.CSSProperties}>
                  {m.tag && <span className={s.tag}>{m.tag}</span>}
                  <h3 className={s.display}>{m.name}</h3>
                  <p>{m.desc}</p>
                  <div className={s.menuFoot}>
                    <strong>{idr.format(m.price)}</strong>
                    <button type="button" className={`${s.btn} ${s.btnBlack}`} onClick={() => add(m.id)}>
                      <Plus size={16} aria-hidden /> Tambah<span className={s.srOnly}> {m.name}</span>
                    </button>
                  </div>
                  {cart[m.id] ? <span className={s.inCart}>{cart[m.id]}× di keranjang</span> : null}
                </li>
              ))}
          </ul>
        </section>

        {extra}
      </main>

      <dialog
        ref={dialogRef}
        className={s.cartDialog}
        aria-labelledby="bb-cart-title"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
      >
        <div className={s.cartInner}>
          <div className={s.cartHead}>
            <h2 id="bb-cart-title" className={s.display}>KERANJANG</h2>
            <button type="button" className={`${s.btn} ${s.btnWhite} ${s.iconBtn}`} onClick={() => dialogRef.current?.close()} aria-label="Tutup keranjang">
              <X size={18} aria-hidden />
            </button>
          </div>
          {count === 0 ? (
            <p className={s.empty}>Keranjang masih kosong. Perut jangan dibiarkan kosong juga — pilih menu dulu!</p>
          ) : (
            <ul className={s.cartList}>
              {Object.entries(cart).map(([id, q]) => {
                const m = menu.find((x) => x.id === id);
                if (!m) return null;
                return (
                  <li key={id}>
                    <span>
                      <strong>{m.name}</strong>
                      <small>{idr.format(m.price * q)}</small>
                    </span>
                    <span className={s.qty}>
                      <button type="button" onClick={() => change(id, -1)} aria-label={`Kurangi ${m.name}`}>
                        {q === 1 ? <Trash2 size={16} aria-hidden /> : <Minus size={16} aria-hidden />}
                      </button>
                      <output aria-label={`Jumlah ${m.name}`}>{q}</output>
                      <button type="button" onClick={() => change(id, 1)} aria-label={`Tambah ${m.name}`}>
                        <Plus size={16} aria-hidden />
                      </button>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
          <div className={s.cartTotal}>
            <span>Total</span>
            <strong>{idr.format(total)}</strong>
          </div>
          <button type="button" className={`${s.btn} ${s.btnPink} ${s.full}`} disabled={count === 0}>
            Checkout via WhatsApp
          </button>
        </div>
      </dialog>
    </>
  );
}
