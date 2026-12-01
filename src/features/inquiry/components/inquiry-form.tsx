"use client";

import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, Send, Trash2, WifiOff } from "lucide-react";
import { dict } from "@/i18n/id";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { submitInquiry } from "../actions";
import { BUDGETS, validateField, type FieldErrors, type InquiryField, type InquiryState } from "../schema";
import { Field, controlClass } from "./field";

const t = dict.inquiry;
const DRAFT_KEY = "inquiry-draft-v1";

type Values = Record<InquiryField, string>;
const EMPTY: Values = { name: "", email: "", phone: "", company: "", design: "", budget: "", message: "" };

/* navigator.onLine as an external store → offline state */
const subscribeOnline = (cb: () => void) => {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
};

function loadDraft(): Partial<Values> {
  try {
    return JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function InquiryForm({ designs }: { designs: { slug: string; label: string }[] }) {
  const params = useSearchParams();
  const toast = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState<InquiryState, FormData>(submitInquiry, { status: "idle" });
  const online = useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);

  // Restore draft (state preservation) — query param design wins over draft.
  const [values, setValues] = useState<Values>(() => {
    const draft = typeof window === "undefined" ? {} : loadDraft();
    const fromUrl = params.get("desain");
    const design = designs.some((d) => d.slug === fromUrl) ? fromUrl! : (draft.design ?? "");
    return { ...EMPTY, ...draft, design };
  });
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({});
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [startedAt] = useState(() => Date.now());

  // Server-side errors take precedence after a submit.
  const errors: FieldErrors = { ...clientErrors, ...(state.status === "invalid" ? state.fieldErrors : {}) };

  // Auto-save draft (debounced) so nothing is lost on refresh or connection drop.
  useEffect(() => {
    if (state.status === "success") return;
    const id = window.setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
        setSavedAt(Date.now());
      } catch {
        /* storage full / disabled — autosave silently unavailable */
      }
    }, 500);
    return () => window.clearTimeout(id);
  }, [values, state.status]);

  // React to server results.
  useEffect(() => {
    if (state.status === "success") {
      localStorage.removeItem(DRAFT_KEY);
      toast({ tone: "success", message: t.success });
      if ("vibrate" in navigator) navigator.vibrate?.(30); // haptic confirmation
    } else if (state.status === "error") {
      toast({
        tone: "error",
        message: `${t.error} ${state.message}`,
        action: { label: t.retry, onClick: () => formRef.current?.requestSubmit() },
      });
    } else if (state.status === "invalid") {
      // Move focus to the first invalid field for keyboard & screen reader users.
      const first = Object.keys(state.fieldErrors)[0];
      if (first) document.getElementById(`f-${first}`)?.focus();
    }
  }, [state, toast]);

  function change(field: InquiryField, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    // Inline validation once the user has interacted with the field.
    if (touched[field]) setClientErrors((e) => ({ ...e, [field]: validateField(field, value) }));
  }

  function blur(field: InquiryField) {
    setTouched((t) => ({ ...t, [field]: true }));
    setClientErrors((e) => ({ ...e, [field]: validateField(field, values[field]) }));
  }

  function clearDraft() {
    const snapshot = values;
    setValues({ ...EMPTY });
    setClientErrors({});
    setTouched({});
    toast({
      message: t.cleared,
      action: { label: t.undo, onClick: () => setValues(snapshot) },
    });
  }

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-4 rounded-[var(--radius-lg)] border border-line bg-surface p-12 text-center shadow-1">
        <CheckCircle2 aria-hidden className="size-14 text-success" />
        <h2 className="font-display text-fluid-xl font-semibold">{t.success}</h2>
        <p className="text-muted">{t.successBody}</p>
        <Button variant="secondary" onClick={() => window.location.reload()}>
          {t.sendAnother}
        </Button>
      </div>
    );
  }

  const bind = (field: InquiryField) => ({
    name: field,
    value: values[field],
    onBlur: () => blur(field),
  });

  const hasDraft = Object.values(values).some((v) => v !== "");

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      aria-describedby="form-note"
      className="flex flex-col gap-6 rounded-[var(--radius-lg)] border border-line bg-surface p-6 shadow-1 sm:p-8"
    >
      {!online && (
        <p role="alert" className="flex items-start gap-2 rounded-[var(--radius-md)] bg-[color-mix(in_oklab,var(--color-warning)_14%,transparent)] p-4 text-fluid-sm">
          <WifiOff aria-hidden className="mt-0.5 size-5 shrink-0 text-warning" />
          {t.offline}
        </p>
      )}

      {/* Spam guards (hidden from humans and assistive tech) */}
      <div aria-hidden className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="f-name" label={t.fields.name} required error={errors.name}>
          {(a) => <input {...a} {...bind("name")} onChange={(e) => change("name", e.target.value)} autoComplete="name" maxLength={80} className={controlClass} />}
        </Field>
        <Field id="f-company" label={t.fields.company} error={errors.company}>
          {(a) => <input {...a} {...bind("company")} onChange={(e) => change("company", e.target.value)} autoComplete="organization" maxLength={100} className={controlClass} />}
        </Field>
        <Field id="f-email" label={t.fields.email} required error={errors.email}>
          {(a) => (
            <input {...a} {...bind("email")} onChange={(e) => change("email", e.target.value)} type="email" inputMode="email" autoComplete="email" maxLength={120} className={controlClass} />
          )}
        </Field>
        <Field id="f-phone" label={t.fields.phone} required hint={t.hints.phone} error={errors.phone}>
          {(a) => (
            <input {...a} {...bind("phone")} onChange={(e) => change("phone", e.target.value.replace(/[^\d+\s-]/g, ""))} type="tel" inputMode="tel" autoComplete="tel" maxLength={18} className={controlClass} />
          )}
        </Field>
      </div>

      <Field id="f-design" label={t.fields.design} error={errors.design}>
        {(a) => (
          <select {...a} {...bind("design")} onChange={(e) => change("design", e.target.value)} className={controlClass}>
            <option value="">{t.fields.designNone}</option>
            {designs.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.label}
              </option>
            ))}
          </select>
        )}
      </Field>

      <fieldset aria-describedby={errors.budget ? "f-budget-error" : undefined}>
        <legend className="mb-2 text-fluid-sm font-semibold">
          {t.fields.budget} <span aria-hidden className="text-danger">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {BUDGETS.map((b, i) => (
            <label
              key={b}
              className="flex min-h-12 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-line px-3 text-center text-fluid-sm font-medium transition-colors hover:bg-surface-muted has-[:checked]:border-primary has-[:checked]:bg-[color-mix(in_oklab,var(--color-primary)_12%,transparent)] has-[:checked]:text-primary has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-[var(--color-focus)] has-[:focus-visible]:outline"
            >
              <input
                type="radio"
                name="budget"
                value={b}
                checked={values.budget === b}
                onChange={() => {
                  change("budget", b);
                  setClientErrors((e) => ({ ...e, budget: undefined }));
                }}
                className="sr-only"
                required
              />
              {t.budgets[i]}
            </label>
          ))}
        </div>
        {errors.budget && (
          <p id="f-budget-error" className="mt-2 text-fluid-sm text-danger">
            {errors.budget}
          </p>
        )}
      </fieldset>

      <Field id="f-message" label={t.fields.message} required hint={t.hints.message} error={errors.message}>
        {(a) => (
          <div className="relative">
            <textarea {...a} {...bind("message")} onChange={(e) => change("message", e.target.value)} rows={5} maxLength={2000} className={`${controlClass} resize-y`} />
            <span aria-hidden className="pointer-events-none absolute end-3 bottom-2 text-fluid-xs text-muted">
              {values.message.length}/2000
            </span>
          </div>
        )}
      </Field>

      <div className="flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 text-fluid-xs text-muted" id="form-note" aria-live="polite">
          {savedAt && hasDraft ? <span>✓ {t.draftSaved}</span> : null}
          {hasDraft && (
            <Button variant="ghost" onClick={clearDraft} iconStart={<Trash2 aria-hidden className="size-4" />}>
              {t.clearDraft}
            </Button>
          )}
        </div>
        <Button
          type="submit"
          size="lg"
          disabled={pending || !online}
          aria-disabled={pending || !online}
          iconStart={pending ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <Send aria-hidden className="size-5" />}
        >
          {pending ? t.submitting : t.submit}
        </Button>
      </div>
    </form>
  );
}
