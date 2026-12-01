import { z } from "zod";

/** Removes control characters and collapses whitespace (secure input handling). */
export const sanitize = (v: string) =>
  v
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();

const text = (min: number, max: number, msgMin: string, msgMax: string) =>
  z.string().transform(sanitize).pipe(z.string().min(min, msgMin).max(max, msgMax));

export const BUDGETS = ["lt5", "5to15", "15to30", "gt30"] as const;

/** Shared by the client (inline validation) and the server action (authoritative). */
export const inquirySchema = z.object({
  name: text(2, 80, "Nama minimal 2 karakter.", "Nama maksimal 80 karakter."),
  email: z
    .string()
    .transform(sanitize)
    .pipe(z.string().max(120, "Email terlalu panjang.").email("Format email belum benar, contoh: nama@bisnis.com")),
  phone: z
    .string()
    .transform((v) => sanitize(v).replace(/[\s-]/g, ""))
    .pipe(z.string().regex(/^(\+62|62|0)8\d{7,12}$/, "Gunakan nomor WhatsApp Indonesia, contoh: 081234567890")),
  company: text(0, 100, "", "Nama bisnis maksimal 100 karakter."),
  design: z.string().max(80).default(""),
  budget: z.enum(BUDGETS, { message: "Pilih perkiraan anggaran." }),
  message: text(20, 2000, "Ceritakan minimal 20 karakter agar kami memahami kebutuhan Anda.", "Maksimal 2000 karakter."),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type InquiryField = keyof InquiryInput;
export type FieldErrors = Partial<Record<InquiryField, string>>;

export type InquiryState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; fieldErrors: FieldErrors }
  | { status: "error"; message: string };

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as InquiryField;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

/** Validates a single field for inline feedback. Returns an error message or undefined. */
export function validateField(field: InquiryField, value: string): string | undefined {
  const res = inquirySchema.shape[field].safeParse(value);
  return res.success ? undefined : res.error.issues[0]?.message;
}
