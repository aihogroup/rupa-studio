/**
 * Site-wide configuration. Everything brand- or deployment-specific lives here
 * (or in environment variables) so it can change without touching components.
 */
export const siteConfig = {
  name: process.env.NEXT_PUBLIC_STUDIO_NAME ?? "Rupa Studio",
  tagline: "Katalog desain website & landing page",
  description:
    "Jelajahi 15 konsep desain website modern untuk 15 sektor bisnis — dari Neumorphism hingga Kinetic Typography. Pilih gaya favorit Anda dan kami bangun versi untuk bisnis Anda.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "id-ID",
  lang: "id",
  dir: "ltr" as "ltr" | "rtl",
  contact: {
    whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  },
  techStack: ["Next.js", "Supabase", "Vercel", "GitHub"],
} as const;

export type SiteConfig = typeof siteConfig;
