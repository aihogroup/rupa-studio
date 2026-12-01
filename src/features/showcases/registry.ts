import type { ComponentType } from "react";

type ShowcaseModule = { default: ComponentType };

/**
 * Showcase registry. Each entry is lazily imported so every demo site is its
 * own code-split chunk (fonts and CSS load only on that route).
 * To add a design: create a folder in this directory and register it here.
 */
export const showcaseLoaders = {
  "neumorphism-klinik-seroja": () => import("./neumorphism-klinik-seroja"),
  "glassmorphism-lumina-finance": () => import("./glassmorphism-lumina-finance"),
  "bento-orbit-labs": () => import("./bento-orbit-labs"),
  "neobrutalism-bakar-bareng": () => import("./neobrutalism-bakar-bareng"),
  "minimalism-ruang-tumbuh": () => import("./minimalism-ruang-tumbuh"),
  "skeuomorphism-tangan-nusa": () => import("./skeuomorphism-tangan-nusa"),
  "oled-merapi-mineral": () => import("./oled-merapi-mineral"),
  "adaptive-forja-industri": () => import("./adaptive-forja-industri"),
  "claymorphism-embun-skin": () => import("./claymorphism-embun-skin"),
  "swiss-adiwangsa-rekan": () => import("./swiss-adiwangsa-rekan"),
  "y2k-kilau-kolektif": () => import("./y2k-kilau-kolektif"),
  "editorial-griya-lamtoro": () => import("./editorial-griya-lamtoro"),
  "organic-tani-lestari": () => import("./organic-tani-lestari"),
  "spatial-volta-motor": () => import("./spatial-volta-motor"),
  "kinetic-jelajah-timur": () => import("./kinetic-jelajah-timur"),
  "material-kirim-kilat": () => import("./material-kirim-kilat"),
  "japandi-rumah-teduh": () => import("./japandi-rumah-teduh"),
  "cyberpunk-nusa-arena": () => import("./cyberpunk-nusa-arena"),
  "artdeco-gala-sentosa": () => import("./artdeco-gala-sentosa"),
  "memphis-gerak-ceria": () => import("./memphis-gerak-ceria"),
  "groovy-piringan-senja": () => import("./groovy-piringan-senja"),
  "aurora-surya-lintas": () => import("./aurora-surya-lintas"),
  "isometric-bangun-kokoh": () => import("./isometric-bangun-kokoh"),
  "mono-lensa-hitam": () => import("./mono-lensa-hitam"),
  "doodle-sahabat-bulu": () => import("./doodle-sahabat-bulu"),
} satisfies Record<string, () => Promise<ShowcaseModule>>;

export type ShowcaseSlug = keyof typeof showcaseLoaders;

export const showcaseSlugs = Object.keys(showcaseLoaders) as ShowcaseSlug[];

export function hasShowcase(slug: string): slug is ShowcaseSlug {
  return Object.hasOwn(showcaseLoaders, slug);
}
