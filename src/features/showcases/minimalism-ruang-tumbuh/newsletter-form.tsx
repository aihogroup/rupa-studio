"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import s from "./styles.module.css";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Demo-only signup with inline validation (no data leaves the browser). */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const error = touched && !EMAIL.test(email.trim()) ? "Masukkan email yang valid, contoh: nama@email.com" : "";

  if (done) {
    return (
      <p role="status" className={s.done}>
        <Check size={20} aria-hidden /> Terkirim! Cek kotak masuk {email.trim()}.
      </p>
    );
  }

  return (
    <form
      noValidate
      className={s.newsletter}
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
        if (EMAIL.test(email.trim())) setDone(true);
      }}
    >
      <label htmlFor="rt-email" className={s.srOnly}>
        Email
      </label>
      <input
        id="rt-email"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="nama@email.com"
        value={email}
        maxLength={120}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={() => setTouched(true)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "rt-email-err" : undefined}
      />
      <button type="submit" className={s.btn}>
        Kirim
      </button>
      {error && (
        <p id="rt-email-err" className={s.error}>
          {error}
        </p>
      )}
    </form>
  );
}
