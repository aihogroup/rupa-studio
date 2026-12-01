import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { showcaseSlugs } from "@/features/showcases/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/pesan`, changeFrequency: "monthly", priority: 0.8 },
    ...showcaseSlugs.map((slug) => ({ url: `${base}/showcase/${slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
