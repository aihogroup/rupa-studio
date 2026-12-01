"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, AlertTriangle, Info, X } from "lucide-react";
import { cn } from "@/lib/cn";

type Tone = "success" | "error" | "info";

export interface ToastOptions {
  message: string;
  tone?: Tone;
  /** Optional quick action — turns the toast into a snackbar (e.g. Undo, Retry). */
  action?: { label: string; onClick: () => void };
  durationMs?: number;
}

interface ToastItem extends ToastOptions {
  id: number;
}

const ToastContext = createContext<((t: ToastOptions) => void) | null>(null);

const icons: Record<Tone, ReactNode> = {
  success: <CheckCircle2 aria-hidden className="size-5 text-success" />,
  error: <AlertTriangle aria-hidden className="size-5 text-danger" />,
  info: <Info aria-hidden className="size-5 text-primary" />,
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const seq = useRef(0);

  const dismiss = useCallback((id: number) => setItems((all) => all.filter((t) => t.id !== id)), []);

  const show = useCallback(
    (t: ToastOptions) => {
      const id = ++seq.current;
      setItems((all) => [...all.slice(-2), { ...t, id }]); // keep at most 3
      window.setTimeout(() => dismiss(id), t.durationMs ?? (t.action ? 6000 : 4000));
    },
    [dismiss],
  );

  const value = useMemo(() => show, [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        role="region"
        aria-label="Notifikasi"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[90] flex flex-col items-center gap-2 p-4 pb-[max(16px,env(safe-area-inset-bottom))]"
      >
        <ol aria-live="polite" className="flex w-full max-w-md flex-col gap-2">
          {items.map((t) => (
            <li
              key={t.id}
              className={cn(
                "pointer-events-auto flex items-center gap-3 rounded-[var(--radius-md)] border border-line bg-surface p-3 ps-4 text-fluid-sm text-fg shadow-3",
                "motion-safe:animate-[rise_var(--dur-base)_var(--ease-emphasized)]",
              )}
            >
              {icons[t.tone ?? "info"]}
              <p className="flex-1">{t.message}</p>
              {t.action && (
                <button
                  type="button"
                  className="min-h-10 rounded-[var(--radius-sm)] px-3 font-semibold text-primary hover:bg-surface-muted"
                  onClick={() => {
                    t.action?.onClick();
                    dismiss(t.id);
                  }}
                >
                  {t.action.label}
                </button>
              )}
              <button
                type="button"
                aria-label="Tutup notifikasi"
                className="grid size-10 place-items-center rounded-full text-muted hover:bg-surface-muted"
                onClick={() => dismiss(t.id)}
              >
                <X aria-hidden className="size-4" />
              </button>
            </li>
          ))}
        </ol>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
