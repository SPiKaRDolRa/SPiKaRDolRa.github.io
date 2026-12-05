import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

// Written to /robots.txt at build time (static export).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
