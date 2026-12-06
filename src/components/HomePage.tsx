import { content, CV_EN, CV_TH, LINKEDIN_URL, type Lang, type Project, type SiteContent } from "@/content/site";
import { homeJsonLd, jsonLdScript } from "@/lib/metadata";
import { HeroShowcase, ProjectShowcase } from "./devices/Showcase";
import { HeroBackground } from "./HeroBackground";
import { wrap } from "./layout";
import { ProjectDiagram } from "./illustrations/ProjectDiagram";
import { LocalTime } from "./LocalTime";
import { LinkButton } from "./LinkButton";
import { Eyebrow, Words } from "./motion";
import { RevealObserver } from "./RevealObserver";
import { SmoothScroll } from "./SmoothScroll";
import { ThemeToggle } from "./ThemeToggle";
import { headerProps } from "./nav/headerProps";
import { SiteHeader } from "./nav/SiteHeader";
import { InlineTile, VideoMosaic } from "./VideoWall";

export function HomePage({ lang }: { lang: Lang }) {
  const c = content[lang];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(homeJsonLd(lang)) }} />
      <a
        href="#main"
        className="sr-only z-[70] rounded-full bg-accent px-4 py-2 font-medium text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {c.ui.skipToContent}
      </a>
      <SiteHeader {...headerProps(lang, { onHome: true, altHref: otherLang(lang).href })} />
      <Hero c={c} lang={lang} />
      <main id="main">
        <Intro c={c} />
        <StackMarquee items={c.stack} />
        <Work c={c} />
        <Method c={c} />
        <Ways c={c} lang={lang} />
        <Experience c={c} />
        <Skills c={c} />
        <Closing c={c} />
      </main>
      <Footer c={c} lang={lang} />
      <RevealObserver />
      <SmoothScroll />
    </>
  );
}

function otherLang(lang: Lang) {
  return lang === "en" ? { href: "/th/", code: "th" } : { href: "/", code: "en" };
}

function Hero({ c, lang }: { c: SiteContent; lang: Lang }) {
  return (
    <div id="top" className="hero-glow relative isolate flex min-h-[100svh] flex-col">
      <HeroBackground />
      {/* Room for the fixed site header. */}
      <div aria-hidden className="h-[5.5rem] shrink-0" />

      <section className={`${wrap} grid flex-1 items-end gap-12 pb-12 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-16`}>
        <div className="max-w-3xl">
          <Eyebrow>{c.hero.eyebrow}</Eyebrow>
          <h1 className="words display mt-6 text-[clamp(2.6rem,6.2vw,5.6rem)]">
            <Words text={c.hero.title} />
          </h1>
          <p data-reveal className="mt-8 max-w-xl text-lg text-ink/75 sm:text-xl">
            {c.hero.lead}
          </p>
          <p data-reveal className="mt-4 flex items-center gap-2 text-sm text-muted">
            <span className="animate-blink size-1.5 rounded-full bg-live" />
            {c.hero.availability}
          </p>
          <div data-reveal className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            <LinkButton variant="primary" href={lang === "th" ? CV_TH : CV_EN} download>
              {c.hero.ctaCv}
            </LinkButton>
            <LinkButton variant="secondary" href={`mailto:${c.email}`}>
              {c.hero.ctaEmail}
            </LinkButton>
            <LinkButton href={LINKEDIN_URL} external className="sm:ml-3">
              {c.hero.ctaLinkedIn}
            </LinkButton>
          </div>
        </div>
        <div data-reveal className="lg:self-center">
          <HeroShowcase label={c.hero.visualLabel} />
        </div>
      </section>
      <div className={`${wrap} flex justify-end pb-8 text-sm text-muted`}>
        <a href="#main" className="flex items-center gap-2 transition hover:text-ink">
          {c.ui.scroll}
          <span aria-hidden className="grid h-6 w-4 place-items-start justify-center rounded-full border border-current pt-1">
            <span className="animate-blink h-1.5 w-px bg-current" />
          </span>
        </a>
      </div>
    </div>
  );
}

function Intro({ c }: { c: SiteContent }) {
  return (
    <section className={`${wrap} py-24 sm:py-32`}>
      <h2 className="words display max-w-5xl text-[clamp(2.2rem,5.2vw,4.75rem)]">
        <Words text={c.intro.heading} />
      </h2>
      <div className="mt-14 grid gap-6 md:grid-cols-[1fr_2fr] md:gap-10">
        <Eyebrow>{c.intro.label}</Eyebrow>
        <div data-reveal className="max-w-3xl">
          <p className="text-xl leading-relaxed sm:text-2xl">{c.intro.body}</p>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-lg">
            <LinkButton href="#method">{c.intro.linkMethod}</LinkButton>
            <LinkButton href="#experience">{c.intro.linkExperience}</LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function StackMarquee({ items }: { items: string[] }) {
  const track = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-12 whitespace-nowrap text-3xl font-medium tracking-tight text-muted sm:text-4xl">
          {t}
          <span aria-hidden className="size-2 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Tech stack" className="border-y border-line py-8">
      <div className="marquee">
        {track(false)}
        {track(true)}
      </div>
    </section>
  );
}

function ProjectCard({ p, c, featured }: { p: Project; c: SiteContent; featured?: boolean }) {
  return (
    <article data-reveal className={`group ${featured ? "md:col-span-2" : ""}`}>
      <div className={`tone-dark grain stage overflow-hidden rounded-[10px] ${featured ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[16/10]"}`}>
        <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-safe:group-hover:-translate-y-[1.5%]">
          <ProjectShowcase kind={p.diagram} label={`${p.title} — ${c.ui.illustration}`} />
        </div>
      </div>
      {/* On phones the metric / link / status drops below the title so neither gets squeezed. */}
      <div className="mt-5 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-medium tracking-tight sm:text-2xl">{p.title}</h3>
          <p className="mt-1 text-muted">{p.role}</p>
        </div>
        <div className="sm:shrink-0 sm:text-right">
          {p.metric ? (
            <>
              <p className="text-2xl font-medium tracking-tight sm:text-3xl">{p.metric}</p>
              <p className="mt-1 max-w-[14rem] text-sm text-muted">{p.metricLabel}</p>
            </>
          ) : p.link ? (
            <>
              <LinkButton href={p.link.href} external>
                {p.link.label}
              </LinkButton>
              <p className="mt-2 max-w-[15rem] text-sm text-muted">{c.ui.liveSiteNote}</p>
            </>
          ) : p.badge ? (
            <p className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1 text-sm">
              <span className="size-1.5 rounded-full bg-muted" />
              {p.badge}
            </p>
          ) : (
            <p className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1 text-sm">
              <span className="animate-blink size-1.5 rounded-full bg-amber" />
              {c.ui.statusInProgress}
            </p>
          )}
        </div>
      </div>
      <details className="group mt-4 border-t border-line pt-4">
        <summary className="round-btn h-9 list-none px-4 [&::-webkit-details-marker]:hidden">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="size-3.5 transition-transform duration-300 group-open:rotate-45"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          {c.ui.details}
        </summary>
        <div className={`mt-4 grid gap-8 text-[0.95rem] ${featured ? "lg:grid-cols-[1.15fr_0.85fr] lg:gap-12" : ""}`}>
          <div className="max-w-2xl">
            <p className="text-muted">{p.summary}</p>
            <ul className="mt-4 space-y-2.5">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-ink" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">{p.tags.join(" · ")}</p>
          </div>
          <figure className="max-w-md self-start rounded-[10px] border border-line bg-surface p-4 sm:p-5">
            <figcaption className="eyebrow mb-3">{c.ui.architecture}</figcaption>
            <ProjectDiagram kind={p.diagram} label={`${c.ui.architecture}: ${p.title}`} />
          </figure>
        </div>
      </details>
    </article>
  );
}

function Work({ c }: { c: SiteContent }) {
  return (
    <section aria-labelledby="work" className={`${wrap} py-24 sm:py-32`}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="work" className="words display text-[clamp(2.4rem,5.5vw,5rem)]">
          <Words text={c.work.title} />
        </h2>
        <p className="max-w-sm text-muted">{c.work.note}</p>
      </div>
      <div className="mt-14 grid gap-x-6 gap-y-16 md:grid-cols-2">
        {c.work.projects.map((p) => (
          <ProjectCard key={p.id} p={p} c={c} featured={p.featured} />
        ))}
      </div>
    </section>
  );
}

function Method({ c }: { c: SiteContent }) {
  return (
    <section aria-labelledby="method" className="tone-dark grain relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-0 hidden w-[58%] p-4 lg:block">
        <VideoMosaic />
      </div>
      <div className={`${wrap} relative`}>
        <Eyebrow className="text-white/60">{c.method.label}</Eyebrow>
        <h2 id="method" className="words display mt-6 max-w-5xl text-[clamp(2.4rem,6vw,5.4rem)] uppercase">
          <Words text={c.method.statement} />
        </h2>
        <p data-reveal className="mt-8 max-w-xl text-lg text-white/75 sm:text-xl">
          {c.method.body}
        </p>
        <ol className="mt-16 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">
          {c.method.steps.map((s, i) => (
            <li key={s.title} data-reveal>
              <p className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-2xl font-medium tracking-tight">{s.title}</h3>
              <p className="mt-3 text-white/70">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Ways({ c, lang }: { c: SiteContent; lang: Lang }) {
  return (
    <section aria-labelledby="ways" className={`${wrap} py-24 sm:py-32`}>
      <div className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-10">
        <Eyebrow>{c.ways.label}</Eyebrow>
        <div>
          <h2 id="ways" className="words display text-[clamp(2.4rem,5.5vw,5rem)]">
            <Words text={c.ways.title} />
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-xl text-muted">
            {c.ways.intro}
          </p>
        </div>
      </div>
      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:gap-10 lg:px-10">
        {c.ways.cards.map((card, i) => {
          const dark = i === 0;
          return (
            <article
              key={card.label}
              data-reveal
              className={`flex flex-col rounded-[14px] p-8 shadow-xl sm:p-10 ${
                dark ? "tone-dark lg:-rotate-[1.6deg]" : "border border-line bg-surface lg:translate-y-10 lg:rotate-[1.4deg]"
              }`}
            >
              <p className="eyebrow flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${dark ? "bg-accent" : "bg-ink"}`} />
                {card.label}
              </p>
              <h3 className="mt-5 text-2xl font-medium leading-snug tracking-tight sm:text-3xl">{card.title}</h3>
              <p className="mt-4 text-muted">{card.body}</p>
              <ul className="mt-6 space-y-2">
                {card.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3">
                    <span aria-hidden className="text-muted">
                      +
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                <p className="text-sm text-muted">{card.note}</p>
                {card.cta === "email" ? (
                  <LinkButton variant="primary" href={`mailto:${c.email}`}>
                    {card.ctaLabel}
                  </LinkButton>
                ) : (
                  <LinkButton variant="primary" href={lang === "th" ? CV_TH : CV_EN} download>
                    {card.ctaLabel}
                  </LinkButton>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function JobPoints({ points }: { points: string[] }) {
  return (
    <ul className="mt-4 max-w-3xl space-y-2.5 text-[1.05rem]">
      {points.map((p) => (
        <li key={p} className="flex gap-3">
          <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-ink" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

function Experience({ c }: { c: SiteContent }) {
  return (
    <section aria-labelledby="experience" className={`${wrap} py-24 sm:py-32`}>
      <h2 id="experience" className="words display text-[clamp(2.4rem,5.5vw,5rem)]">
        <Words text={c.experience.title} />
      </h2>
      <ol className="mt-14">
        {c.experience.jobs.map((j) => (
          <li key={j.org + j.period} data-reveal className="grid gap-4 border-t border-line py-10 md:grid-cols-[1fr_2fr] md:gap-10">
            <div>
              <p className="font-medium">{j.period}</p>
              {j.mode && <p className="mt-1 text-muted">{j.mode}</p>}
            </div>
            <div>
              <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">{j.role}</h3>
              <p className="mt-1 text-muted">{j.org}</p>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted">{j.summary}</p>
              {j.points && <JobPoints points={j.points} />}
              {j.groups?.map((g) => (
                <div key={g.title} className="mt-7">
                  <h4 className="eyebrow">{g.title}</h4>
                  <JobPoints points={g.points} />
                </div>
              ))}
            </div>
          </li>
        ))}
        <li data-reveal className="grid gap-4 border-y border-line py-10 md:grid-cols-[1fr_2fr] md:gap-10">
          <p className="font-medium">{c.experience.educationLabel}</p>
          <p className="text-lg">{c.experience.education}</p>
        </li>
      </ol>
    </section>
  );
}

function Skills({ c }: { c: SiteContent }) {
  return (
    <section aria-labelledby="skills" className={`${wrap} pb-24 sm:pb-32`}>
      <h2 id="skills" className="words display text-[clamp(2.4rem,5.5vw,5rem)]">
        <Words text={c.skills.title} />
      </h2>
      <dl className="mt-14">
        {c.skills.groups.map((g) => (
          <div key={g.name} data-reveal className="grid gap-2 border-t border-line py-6 md:grid-cols-[1fr_2fr] md:gap-10">
            <dt className="font-medium">{g.name}</dt>
            <dd className="text-lg leading-relaxed text-muted">
              {/* Each name stays whole; lines may only break at the separators. */}
              {g.items.map((item, i) => (
                <span key={item}>
                  <span className="whitespace-nowrap text-ink">{item}</span>
                  {i < g.items.length - 1 && <span aria-hidden>{"  ·  "}</span>}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Closing({ c }: { c: SiteContent }) {
  return (
    <section aria-label={`${c.closing.before} ${c.closing.after}`} className={`${wrap} border-t border-line py-24 sm:py-32`}>
      <p data-reveal className="display text-[clamp(2.6rem,8.5vw,8rem)] uppercase">
        {c.closing.before}
        <InlineTile />
        {c.closing.after}
      </p>
    </section>
  );
}

export function Footer({ c, lang, altHref }: { c: SiteContent; lang: Lang; altHref?: string }) {
  const other = { ...otherLang(lang), ...(altHref ? { href: altHref } : {}) };
  return (
    <footer id="contact" className="tone-dark grain">
      <div className={`${wrap} pt-24 sm:pt-32`}>
        <div className="grid gap-10 xl:grid-cols-[auto_1fr] xl:items-end xl:gap-16">
          <h2 className="words display text-[clamp(3.4rem,13vw,12rem)] leading-[0.92]">
            <Words text={c.footer.title} />
          </h2>
          <div data-reveal className="xl:justify-self-end xl:pb-[0.9vw] xl:text-right">
            <p className="max-w-lg text-xl text-white/70 xl:ml-auto">{c.footer.sub}</p>
            <div className="mt-8 text-2xl sm:text-3xl">
              <LinkButton href={`mailto:${c.email}`}>{c.email}</LinkButton>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-10 md:grid-cols-4">
          <div>
            <Eyebrow className="text-white/50">{c.footer.contactLabel}</Eyebrow>
            <ul className="mt-4 space-y-3">
              <li>
                <LinkButton href={`mailto:${c.email}`}>Email</LinkButton>
              </li>
              <li>
                <LinkButton href={LINKEDIN_URL} external>
                  LinkedIn
                </LinkButton>
              </li>
            </ul>
          </div>
          <div>
            <Eyebrow className="text-white/50">{c.footer.cvLabel}</Eyebrow>
            <ul className="mt-4 space-y-3">
              <li>
                <LinkButton href={CV_EN} download>
                  {c.footer.cvEn}
                </LinkButton>
              </li>
              <li>
                <LinkButton href={CV_TH} download>
                  {c.footer.cvTh}
                </LinkButton>
              </li>
            </ul>
          </div>
          <div>
            <Eyebrow className="text-white/50">{c.footer.basedLabel}</Eyebrow>
            <p className="mt-4">{c.footer.basedValue}</p>
            <p className="mt-1 text-sm text-white/50">
              <LocalTime suffix={c.footer.localTime} />
            </p>
          </div>
          <div>
            <Eyebrow className="text-white/50">{c.footer.siteLabel}</Eyebrow>
            <div className="mt-4 flex items-center gap-4">
              <a href={other.href} hrefLang={other.code} lang={other.code} className="round-btn">
                {c.ui.switchLanguageLabel}
              </a>
              <ThemeToggle label={c.ui.themeToggle} />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 py-6 text-sm text-white/45">
          <p>
            © {new Date().getFullYear()} {c.hero.name}
          </p>
          <a href="#top" className="group/top flex items-center gap-2 transition hover:text-white">
            {c.ui.backToTop}
            <span aria-hidden className="transition-transform group-hover/top:-translate-y-0.5">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
