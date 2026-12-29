import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SOLUTIONS } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/solutions/", "/services/", "/how-we-work/", "/inside-the-machine/", "/partners/", "/about/", "/team/", "/contact/", "/privacy/"];
  return [...pages, ...SOLUTIONS.map((s) => `/solutions/${s.slug}/`)].map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p.startsWith("/solutions/") ? 0.8 : 0.6,
  }));
}
