"use client";

import { useCallback, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** `false` during SSR/prerender and hydration, `true` afterwards. */
export function useHydrated(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

/** Reactive `matchMedia` (e.g. prefers-reduced-motion). `false` on the server. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (cb: () => void) => {
      const mq = matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);
}

/* ------------------------------------------------- localStorage-backed state */
const EVENT = "local-storage-state";
const cache = new Map<string, { raw: string | null; value: unknown }>();

function read<T>(key: string, fallback: T): T {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    /* storage disabled */
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T; // stable snapshot identity
  let value: T = fallback;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      /* corrupt value → fallback */
    }
  }
  cache.set(key, { raw, value });
  return value;
}

/**
 * State persisted in localStorage and shared across components/tabs.
 * Renders `fallback` on the server, then the stored value after hydration
 * (no hydration mismatch, no setState-in-effect).
 */
export function useLocalStorageState<T>(key: string, fallback: T) {
  const subscribe = useCallback((cb: () => void) => {
    const onStorage = (e: Event) => {
      if (e instanceof StorageEvent ? e.key === key : (e as CustomEvent).detail === key) cb();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener(EVENT, onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(EVENT, onStorage);
    };
  }, [key]);

  const value = useSyncExternalStore(subscribe, () => read(key, fallback), () => fallback);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = read(key, fallback);
      const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      try {
        localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        cache.set(key, { raw: JSON.stringify(resolved), value: resolved });
      }
      window.dispatchEvent(new CustomEvent(EVENT, { detail: key }));
    },
    [key, fallback],
  );

  return [value, set] as const;
}
