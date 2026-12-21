import type { MetadataRoute } from "next";
import { getCaseStudies } from "@/lib/case-studies";
import { livePages, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...livePages.map((p) => ({
      url: `${site.url}${p === "/" ? "" : p}`,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.8,
    })),
    ...getCaseStudies().map((c) => ({
      url: `${site.url}/case-studies/${c.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
