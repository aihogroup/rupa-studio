"use server";

import { getSupabase } from "@/lib/supabase/server";
import { hasShowcase } from "@/features/showcases/registry";
import { inquirySchema, toFieldErrors, type InquiryState } from "./schema";

const MIN_FILL_MS = 3000; // bots submit instantly

/**
 * Server Action: validates, sanitises and stores a client inquiry.
 * The database insert uses the public key; RLS only allows INSERT on
 * `inquiries`, so nobody can read submissions with that key.
 */
export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  // Spam guards: hidden honeypot + minimum fill time. Pretend success to bots.
  const honeypot = formData.get("website");
  const startedAt = Number(formData.get("startedAt"));
  if ((typeof honeypot === "string" && honeypot.length > 0) || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    return { status: "success" };
  }

  const raw = Object.fromEntries(
    ["name", "email", "phone", "company", "design", "budget", "message"].map((k) => [k, String(formData.get(k) ?? "")]),
  );
  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) return { status: "invalid", fieldErrors: toFieldErrors(parsed.error) };

  const data = parsed.data;
  const design = data.design && hasShowcase(data.design) ? data.design : null;

  const supabase = getSupabase();
  if (!supabase) {
    console.error("[inquiry] Supabase env vars are missing — inquiry not stored.");
    return { status: "error", message: "Layanan formulir sedang dalam pemeliharaan. Silakan coba beberapa saat lagi." };
  }

  const { error } = await supabase.from("inquiries").insert({
    name: data.name,
    email: data.email.toLowerCase(),
    phone: data.phone,
    company: data.company || null,
    design_slug: design,
    budget: data.budget,
    message: data.message,
  });

  if (error) {
    console.error("[inquiry] insert failed:", error.message);
    return { status: "error", message: "Terjadi gangguan saat menyimpan permintaan Anda." };
  }
  return { status: "success" };
}
