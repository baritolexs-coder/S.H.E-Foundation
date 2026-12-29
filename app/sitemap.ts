import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { PILLARS } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "about", "work", ...PILLARS.map((p) => `work/${p.slug}`), "impact", "volunteer", "events", "membership", "partner", "propose", "donate", "stories", "get-help", "contact", "privacy", "terms", "safeguarding"];
  return pages.map((p) => ({ url: `${SITE.url}/${p}` }));
}
