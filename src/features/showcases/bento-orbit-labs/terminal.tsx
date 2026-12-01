"use client";

import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { useMediaQuery } from "@/lib/hooks";
import s from "./styles.module.css";

const script = [
  { kind: "cmd", text: "orbit deploy --prod" },
  { kind: "out", text: "✓ Build selesai dalam 14,2 dtk" },
  { kind: "out", text: "✓ 3 fungsi edge dioptimalkan" },
  { kind: "out", text: "✓ Disebar ke 42 region" },
  { kind: "ok", text: "→ https://kopi-kode.orbit.app (aktif)" },
] as const;

/**
 * Replays a short deploy log. Runs only when visible (IntersectionObserver)
 * and only when the user hasn't asked for reduced motion; otherwise the full
 * log is shown immediately.
 */
export function Terminal() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Derived state: reduced-motion users see the whole log at once.
  const shown = reduced ? script.length : step;
  const running = started && !reduced && step < script.length;

  // Start when the terminal scrolls into view (IntersectionObserver callback).
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setStarted(true);
        io.disconnect();
      }
    });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setStep((n) => n + 1), step === 0 ? 400 : 650);
    return () => window.clearTimeout(id);
  }, [running, step]);

  return (
    <div ref={ref} className={s.terminal}>
      <div className={s.termBar} aria-hidden>
        <span /> <span /> <span />
      </div>
      <ol className={s.termBody} aria-live="polite">
        {script.slice(0, shown).map((l, i) => (
          <li key={i} data-kind={l.kind}>
            {l.kind === "cmd" && <span aria-hidden>$ </span>}
            {l.text}
          </li>
        ))}
        {running && <li className={s.cursor} aria-hidden>▍</li>}
      </ol>
      <button
        type="button"
        className={s.termBtn}
        onClick={() => {
          setStep(0);
          setStarted(true);
        }}
        disabled={running}
      >
        {shown >= script.length ? <RotateCcw size={14} aria-hidden /> : <Play size={14} aria-hidden />}
        {shown >= script.length ? "Ulangi" : "Jalankan"}
      </button>
    </div>
  );
}
