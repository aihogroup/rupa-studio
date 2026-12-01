"use client";

import { useEffect, useState } from "react";
import s from "./styles.module.css";

const fmt = new Intl.NumberFormat("id-ID");

/**
 * Number that drifts like live traffic. The drift sequence is deterministic
 * (no Math.random) and pauses when the tab is hidden to save battery.
 */
export function LiveCounter({ start }: { start: number }) {
  const [value, setValue] = useState(start);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tick = 0;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      tick++;
      setValue(start + Math.round(Math.sin(tick / 3) * 900 + tick * 7));
    }, 1200);
    return () => window.clearInterval(id);
  }, [start]);

  return (
    <p className={s.counter}>
      <span className={s.pulse} aria-hidden />
      <span>{fmt.format(value)}</span>
    </p>
  );
}
