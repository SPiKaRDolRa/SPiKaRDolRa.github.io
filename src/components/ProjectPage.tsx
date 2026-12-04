import { content, homeHref, labItems, type Lang } from "@/content/site";
import { ProjectShowcase } from "./devices/Showcase";
import { HeroBackground } from "./HeroBackground";
import { Footer } from "./HomePage";
import { wrap } from "./layout";
import { LinkButton } from "./LinkButton";
import { Eyebrow, Words } from "./motion";
import { headerProps } from "./nav/headerProps";
import { SiteHeader } from "./nav/SiteHeader";
import { RevealObserver } from "./RevealObserver";
import { SmoothScroll } from "./SmoothScroll";

/**
 * A lab project's own page (/projects/<slug>/). Until the demo is published it says "Coming soon";
 * once LAB_PROJECTS has a demoUrl / repoUrl, the same page links out to them.
 */
export function ProjectPage({ lang, slug }: { lang: Lang; slug: string }) {
  const c = content[lang];
  const items = labItems(lang);
  const p = items.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown lab project "${slug}"`);
  const other: Lang = lang === "en" ? "th" : "en";
  const altHref = `${homeHref(other)}projects/${slug}/`;
  const live = Boolean(p.demoUrl || p.repoUrl);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[70] rounded-full bg-accent px-4 py-2 font-medium text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {c.ui.skipToContent}
      </a>
      <SiteHeader {...headerProps(lang, { onHome: false, altHref })} />

      <main id="main">
        <div id="top" className="hero-glow relative isolate flex min-h-[100svh] flex-col">
          <HeroBackground />
          <div aria-hidden className="h-[5.5rem] shrink-0" />

          <section className={`${wrap} grid flex-1 items-center gap-12 pb-16 pt-8 lg:grid-cols-[1fr_1fr] lg:gap-16`}>
            <div className="max-w-2xl">
              <LinkButton href={homeHref(lang)} icon="left" className="text-sm text-muted">
                {c.labs.back}
              </LinkButton>
              <Eyebrow className="mt-10">
                {c.labs.pageEyebrow} · {p.num}
              </Eyebrow>
              <h1 className="words display mt-5 text-[clamp(2.4rem,5.2vw,4.75rem)]">
                <Words text={p.title} />
              </h1>
              <p data-reveal className="mt-6 max-w-xl text-lg text-ink/75 sm:text-xl">
                {p.summary}
              </p>

              {live ? (
                <div data-reveal className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
                  {p.demoUrl && (
                    <LinkButton variant="primary" href={p.demoUrl} external>
                      {c.labs.openDemo}
                    </LinkButton>
                  )}
                  {p.repoUrl && (
                    <LinkButton variant="secondary" href={p.repoUrl} external>
                      {c.labs.viewCode}
                    </LinkButton>
                  )}
                </div>
              ) : (
                <div data-reveal className="mt-10">
                  <p className="coming-soon inline-flex items-center gap-3 rounded-full bg-surface-2 py-2 pl-4 pr-5 text-lg font-medium">
                    <span aria-hidden className="size-2 animate-blink rounded-full bg-amber" />
                    {c.labs.status}
                    <span aria-hidden className="coming-dots">
                      <i>.</i>
                      <i>.</i>
                      <i>.</i>
                    </span>
                  </p>
                  <p className="mt-4 max-w-md text-muted">{c.labs.comingSoonBody}</p>
                </div>
              )}

              <div data-reveal className="mt-10 border-t border-line pt-6">
                <Eyebrow>{c.labs.plannedLabel}</Eyebrow>
                <ul className="mt-4 space-y-2.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-ink" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-muted">{p.tags.join(" · ")}</p>
              </div>
            </div>

            <div data-reveal className="tone-dark grain stage aspect-[16/11] overflow-hidden rounded-[14px] shadow-2xl">
              <ProjectShowcase kind={p.kind} label={`${p.title} — ${c.ui.illustration}`} />
            </div>
          </section>
        </div>
      </main>

      <Footer c={c} lang={lang} altHref={altHref} />
      <RevealObserver />
      <SmoothScroll />
    </>
  );
}
