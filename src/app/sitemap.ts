import type { MetadataRoute } from "next";

const SITE_URL = "https://portfolio-site-ahmeds-projects-4ba2076a.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
