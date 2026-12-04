import { content, CV_EN, CV_TH, homeHref, labItems, type DiagramKind, type Lang } from "@/content/site";

export type HeaderProps = {
  name: string;
  brandHref: string;
  /** Page sections in menu order; `id` is used to highlight the one in view. */
  sections: { id: string; href: string; label: string }[];
  projects: { href: string; num: string; title: string; blurb: string; kind: DiagramKind }[];
  labels: {
    main: string;
    projects: string;
    menu: string;
    labs: string;
    labsIntro: string;
    asideTitle: string;
    status: string;
    allWork: string;
    allWorkHref: string;
    themeToggle: string;
    switchLanguage: string;
    switchLanguageLabel: string;
    cv: string;
    based: string;
    localTime: string;
    close: string;
  };
  alt: { href: string; lang: Lang };
  email: string;
  cvHref: string;
  /** Highlight the section in view (home page only). */
  spy: boolean;
};

/**
 * Builds the header's props on the server. On the home page section links are plain #anchors
 * (smooth-scrolled); elsewhere they point back to the home page.
 * `altHref` is the same page in the other language.
 */
export function headerProps(lang: Lang, { onHome, altHref }: { onHome: boolean; altHref: string }): HeaderProps {
  const c = content[lang];
  const home = homeHref(lang);
  const anchor = (id: string) => (onHome ? `#${id}` : `${home}#${id}`);
  return {
    name: c.hero.name,
    brandHref: onHome ? "#top" : home,
    sections: [
      { id: "work", href: anchor("work"), label: c.nav.work },
      { id: "method", href: anchor("method"), label: c.nav.method },
      { id: "ways", href: anchor("ways"), label: c.nav.ways },
      { id: "experience", href: anchor("experience"), label: c.nav.experience },
      { id: "contact", href: anchor("contact"), label: c.nav.contact },
    ],
    projects: labItems(lang).map(({ href, num, title, blurb, kind }) => ({ href, num, title, blurb, kind })),
    labels: {
      main: lang === "th" ? "เมนูหลัก" : "Main",
      projects: c.nav.projects,
      menu: c.nav.menu,
      close: c.nav.close,
      labs: c.labs.label,
      labsIntro: c.labs.intro,
      asideTitle: c.labs.asideTitle,
      status: c.labs.status,
      allWork: c.labs.allWork,
      allWorkHref: anchor("work"),
      themeToggle: c.ui.themeToggle,
      switchLanguage: c.ui.switchLanguage,
      switchLanguageLabel: c.ui.switchLanguageLabel,
      cv: c.hero.ctaCv,
      based: c.footer.basedValue,
      localTime: c.footer.localTime,
    },
    alt: { href: altHref, lang: lang === "en" ? "th" : "en" },
    email: c.email,
    cvHref: lang === "th" ? CV_TH : CV_EN,
    spy: onHome,
  };
}
