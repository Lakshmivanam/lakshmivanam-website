import type { MetadataRoute } from "next";
import { RESORT } from "@/data/resort";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = RESORT.siteUrl.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
