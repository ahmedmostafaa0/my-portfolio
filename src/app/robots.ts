import type { MetadataRoute } from "next";

const SITE_URL = "https://portfolio-site-ahmeds-projects-4ba2076a.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
