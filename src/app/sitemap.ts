import type { MetadataRoute } from "next";
import { RESORT, STAYS } from "@/data/resort";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = RESORT.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/stays`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/gallery`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/policies`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
  ];

  const stayRoutes: MetadataRoute.Sitemap = STAYS.map((stay) => ({
    url: `${baseUrl}/stays/${stay.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...stayRoutes];
}
