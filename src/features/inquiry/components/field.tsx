import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";

export const controlClass =
  "w-full min-h-12 rounded-[var(--radius-md)] border bg-surface px-4 py-3 text-fluid-base text-fg shadow-1 " +
  "placeholder:text-muted transition-colors focus:border-primary aria-[invalid=true]:border-danger";

/**
 * Accessible form field wrapper: label, hint and error wired to the control
 * via aria-describedby. The control is passed as a render prop so any input
 * type (input / select / textarea) can be used (slot flexibility).
 */
export function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: (a11y: { id: string; "aria-describedby"?: string; "aria-invalid": boolean; required?: boolean }) => ReactNode;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-error` : undefined;
  const describedBy = [errId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-fluid-sm font-semibold">
        {label}
        {required ? (
          <span aria-hidden className="text-danger">
            {" "}*
          </span>
        ) : (
          <span className="font-normal text-muted"> (opsional)</span>
        )}
      </label>
      {children({ id, "aria-describedby": describedBy, "aria-invalid": Boolean(error), required })}
      {error && (
        <p id={errId} className={cn("flex items-start gap-1 text-fluid-sm text-danger")}>
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={hintId} className="text-fluid-xs text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
