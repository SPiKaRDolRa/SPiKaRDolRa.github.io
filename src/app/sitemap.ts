import type { MetadataRoute } from "next";
import { LAB_PROJECTS, SITE_URL } from "@/content/site";

// Written to /sitemap.xml at build time (static export).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...LAB_PROJECTS.map(({ slug }) => `projects/${slug}/`)];
  return paths.flatMap((path) => {
    const languages = { en: `${SITE_URL}/${path}`, th: `${SITE_URL}/th/${path}` };
    return [languages.en, languages.th].map((url) => ({ url, alternates: { languages } }));
  });
}
