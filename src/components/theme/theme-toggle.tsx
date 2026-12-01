"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const KEY = "theme";
type Theme = "light" | "dark";

/* Tiny external store over <html data-theme> so every toggle stays in sync. */
const listeners = new Set<() => void>();
const read = (): Theme =>
  (document.documentElement.dataset.theme as Theme | undefined) ?? "light";
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem(KEY, t);
  } catch {
    /* storage unavailable (private mode) — theme still applies for this visit */
  }
  listeners.forEach((l) => l());
}

/**
 * Inline script that applies the saved/system theme before first paint
 * (prevents a flash of the wrong theme). Rendered in <head>.
 */
export const themeInitScript = `(()=>{try{var t=localStorage.getItem('${KEY}');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}})()`;

export function ThemeToggle({ label }: { label: string }) {
  const theme = useSyncExternalStore(subscribe, read, () => "light" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={label}
      aria-pressed={theme === "dark"}
      title={label}
      className="grid size-12 place-items-center rounded-full text-fg transition-colors hover:bg-surface-muted"
    >
      {theme === "dark" ? <Sun aria-hidden className="size-5" /> : <Moon aria-hidden className="size-5" />}
    </button>
  );
}
