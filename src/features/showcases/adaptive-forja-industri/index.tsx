import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { AdaptiveExperience } from "./adaptive-experience";
import s from "./styles.module.css";

const sans = Geist({ subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--fj-mono" });

export default function ForjaIndustri() {
  return (
    <div className={`${s.root} ${sans.className} ${mono.variable}`}>
      {/* Role/time adaptation needs browser APIs → client island behind Suspense */}
      <Suspense fallback={<div className={s.shellSkeleton} aria-label="Menyiapkan tampilan" role="status" />}>
        <AdaptiveExperience />
      </Suspense>
      <footer className={`${s.container} ${s.footer}`}>
        <span>© Forja Industri — brand fiktif untuk demo desain.</span>
        <span>Insight AI pada demo ini disimulasikan di perangkat Anda; tidak ada data yang dikirim.</span>
      </footer>
    </div>
  );
}
