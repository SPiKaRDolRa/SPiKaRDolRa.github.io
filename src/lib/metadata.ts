import type { Metadata } from "next";
import { content, SITE_URL, type Lang } from "@/content/site";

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
