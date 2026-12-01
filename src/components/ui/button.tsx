import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-semibold whitespace-nowrap " +
  "select-none transition-[background-color,color,box-shadow,transform] duration-[var(--dur-fast)] ease-standard " +
  "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-on-primary shadow-1 hover:shadow-2 hover:brightness-110",
  secondary: "bg-surface text-fg border border-line hover:bg-surface-muted",
  ghost: "text-fg hover:bg-surface-muted",
};

// 48px min height on md → comfortable touch target (WCAG 2.5.5)
const sizes: Record<Size, string> = {
  md: "min-h-12 px-5 text-fluid-sm",
  lg: "min-h-14 px-7 text-fluid-base",
};

interface Common {
  variant?: Variant;
  size?: Size;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
}

export function buttonClass({ variant = "primary", size = "md" }: Common = {}, extra?: string) {
  return cn(base, variants[variant], sizes[size], extra);
}

export function Button({
  variant,
  size,
  iconStart,
  iconEnd,
  className,
  children,
  type = "button",
  ...rest
}: Common & ComponentProps<"button">) {
  return (
    <button type={type} className={buttonClass({ variant, size }, className)} {...rest}>
      {iconStart}
      {children}
      {iconEnd}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  iconStart,
  iconEnd,
  className,
  children,
  ...rest
}: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClass({ variant, size }, className)} {...rest}>
      {iconStart}
      {children}
      {iconEnd}
    </Link>
  );
}
