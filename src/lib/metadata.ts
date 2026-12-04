import type { Metadata } from "next";
import { content, homeHref, labItems, SITE_URL, type Lang } from "@/content/site";

export function pageMetadata(lang: Lang): Metadata {
  const { meta } = content[lang];
  const path = lang === "en" ? "/" : "/th/";
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: { en: "/", th: "/th/" },
    },
    openGraph: {
      type: "website",
      url: path,
      title: meta.title,
      description: meta.description,
      locale: lang === "en" ? "en_US" : "th_TH",
    },
  };
}

/** A lab project's page: its own title and description, with the other language as the alternate. */
export function projectMetadata(lang: Lang, slug: string): Metadata {
  const p = labItems(lang).find((x) => x.slug === slug);
  if (!p) return {};
  const { hero } = content[lang];
  const path = `${homeHref(lang)}projects/${slug}/`;
  const title = `${p.title} — ${hero.name}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: p.summary,
    alternates: {
      canonical: path,
      languages: { en: `/projects/${slug}/`, th: `/th/projects/${slug}/` },
    },
    openGraph: {
      type: "website",
      url: path,
      title,
      description: p.summary,
      locale: lang === "en" ? "en_US" : "th_TH",
    },
  };
}
