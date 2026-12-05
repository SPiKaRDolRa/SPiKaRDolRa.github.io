import type { Metadata, Viewport } from "next";
import { content, homeHref, labItems, LINKEDIN_URL, SITE_URL, type Lang } from "@/content/site";

// Cover images are screenshots of each page's first screen (dark theme), saved in public/og/.
// README → "Cover images" explains how to retake them.
const COVER = { width: 1200, height: 630, type: "image/jpeg" } as const;
const cover = (name: string, lang: Lang) => `/og/${name}-${lang}.jpg`;

const ogLocale = (lang: Lang) => (lang === "en" ? "en_US" : "th_TH");
const otherLang = (lang: Lang): Lang => (lang === "en" ? "th" : "en");

/** Browser UI colour (mobile address bar, tab strip): the page background of each theme. */
export const siteViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f3f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0c" },
  ],
};

type PageInfo = {
  lang: Lang;
  /** Path under the language root: "" for home, "projects/<slug>/" for a project page. */
  path: string;
  title: string;
  description: string;
  image: { url: string; alt: string };
  openGraph: NonNullable<Metadata["openGraph"]>;
};

function buildMetadata({ lang, path, title, description, image, openGraph }: PageInfo): Metadata {
  const { name } = content[lang].hero;
  const images = [{ ...image, ...COVER }];
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: name,
    authors: [{ name, url: `${SITE_URL}${homeHref(lang)}` }],
    creator: name,
    alternates: {
      canonical: `${homeHref(lang)}${path}`,
      languages: { en: `/${path}`, th: `/th/${path}`, "x-default": `/${path}` },
    },
    openGraph: {
      ...openGraph,
      url: `${homeHref(lang)}${path}`,
      siteName: name,
      title,
      description,
      locale: ogLocale(lang),
      alternateLocale: ogLocale(otherLang(lang)),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function pageMetadata(lang: Lang): Metadata {
  const { meta, hero } = content[lang];
  const [firstName, ...rest] = hero.name.split(" ");
  return buildMetadata({
    lang,
    path: "",
    title: meta.title,
    description: meta.description,
    image: { url: cover("home", lang), alt: meta.imageAlt },
    openGraph: { type: "profile", firstName, lastName: rest.join(" ") },
  });
}

/** A lab project's page: its own title, description and cover, with the other language as the alternate. */
export function projectMetadata(lang: Lang, slug: string): Metadata {
  const p = labItems(lang).find((x) => x.slug === slug);
  if (!p) return {};
  const c = content[lang];
  return buildMetadata({
    lang,
    path: `projects/${slug}/`,
    title: `${p.title} — ${c.hero.name}`,
    description: p.summary,
    image: { url: cover(slug, lang), alt: c.labs.coverAlt.replace("{title}", p.title) },
    openGraph: { type: "website" },
  });
}

/**
 * Structured data for the home page (schema.org): who the site is about, the site itself,
 * and this page as their profile page. Only facts already shown on the page.
 */
export function homeJsonLd(lang: Lang) {
  const c = content[lang];
  const person = `${SITE_URL}/#person`;
  const website = `${SITE_URL}/#website`;
  const url = `${SITE_URL}${homeHref(lang)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": person,
        name: content.en.hero.name,
        alternateName: content.th.hero.name,
        jobTitle: "Full Stack Developer",
        url: `${SITE_URL}/`,
        email: `mailto:${c.email}`,
        sameAs: [LINKEDIN_URL],
        address: { "@type": "PostalAddress", addressLocality: "Chiang Mai", addressCountry: "TH" },
        knowsAbout: c.stack,
      },
      {
        "@type": "WebSite",
        "@id": website,
        url: `${SITE_URL}/`,
        name: content.en.hero.name,
        inLanguage: ["en", "th"],
        author: { "@id": person },
      },
      {
        "@type": "ProfilePage",
        "@id": url,
        url,
        name: c.meta.title,
        description: c.meta.description,
        inLanguage: lang,
        isPartOf: { "@id": website },
        mainEntity: { "@id": person },
        primaryImageOfPage: `${SITE_URL}${cover("home", lang)}`,
      },
    ],
  };
}

/** Serialises JSON-LD for a <script> tag; "<" is escaped so the content can never close the tag. */
export const jsonLdScript = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
