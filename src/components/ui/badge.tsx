import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "primary" | "accent";

const tones: Record<Tone, string> = {
  neutral: "bg-surface-muted text-muted",
  primary: "bg-[color-mix(in_oklab,var(--color-primary)_14%,transparent)] text-primary",
  accent: "bg-[color-mix(in_oklab,var(--color-accent)_16%,transparent)] text-fg",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[var(--radius-pill)] px-3 py-1 text-fluid-xs font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
