"use client";

import { useRef } from "react";
import { Nfc } from "lucide-react";
import s from "./styles.module.css";

/**
 * Liquid-glass card that tilts and moves its specular highlight with the
 * pointer. Pure CSS variables + rAF → no React re-renders while moving.
 * Disabled automatically for reduced-motion users and touch-only devices.
 */
export function TiltCard() {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 18}deg`);
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
    });
  }

  function reset() {
    cancelAnimationFrame(frame.current);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <div className={s.tiltStage} onPointerMove={onMove} onPointerLeave={reset}>
      <div ref={ref} className={`${s.card} ${s.glass}`} role="img" aria-label="Kartu debit virtual Lumina berwarna kaca dengan saldo Rp 24.350.000">
        <div className={s.cardTop}>
          <span className={s.cardBrand}>Lumina</span>
          <Nfc size={22} aria-hidden />
        </div>
        <div className={s.chip3d} aria-hidden />
        <div>
          <small>Saldo tersedia</small>
          <p className={s.balance}>Rp 24.350.000</p>
        </div>
        <div className={s.cardBottom}>
          <span>•••• 4821</span>
          <span>12/29</span>
        </div>
      </div>
      <div className={`${s.glass} ${s.miniCard}`} aria-hidden>
        <small>Cashback bulan ini</small>
        <strong>+Rp 186.000</strong>
      </div>
    </div>
  );
}
