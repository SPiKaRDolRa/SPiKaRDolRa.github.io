"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { wrap } from "../layout";
import { LinkButton } from "../LinkButton";
import { LocalTime } from "../LocalTime";
import { lockPage, unlockPage } from "../pageLock";
import { ThemeToggle } from "../ThemeToggle";
import type { HeaderProps } from "./headerProps";
import { ProjectThumb } from "./ProjectThumb";

// The site header. Styles live under "Site header" in globals.css.
//  · At the top of the page: name, the full menu (with a Projects dropdown card), language and theme.
//  · Once the page scrolls: it stays pinned but tucks into two glass pills — the name and a Menu button.
//  · Menu opens a full-screen panel (always the way in on phones): big numbered links, the lab
//    projects and contact; the page behind is locked and inert until it closes.

const COMPACT_AFTER = 48;

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}
const scrolledPast = () => window.scrollY > COMPACT_AFTER;

/** The section crossing a line ~45% down the viewport. */
function useSectionInView(ids: string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(" ");
  useEffect(() => {
    if (!enabled) return;
    const list = key.split(" ");
    const shown = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) shown.set((entry.target as HTMLElement).dataset.spy ?? "", entry.isIntersecting);
        setActive(list.find((id) => shown.get(id)) ?? null);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const id of list) {
      const anchor = document.getElementById(id);
      const block = anchor?.closest<HTMLElement>("section, footer") ?? anchor;
      if (!block) continue;
      block.dataset.spy = id;
      observer.observe(block);
    }
    return () => observer.disconnect();
  }, [key, enabled]);
  return enabled ? active : null;
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function SiteHeader({ name, brandHref, sections, projects, labels, alt, email, cvHref, spy }: HeaderProps) {
  const compact = useSyncExternalStore(subscribeScroll, scrolledPast, () => false);
  const active = useSectionInView(
    sections.map((s) => s.id),
    spy,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  // Who opened the dropdown: a hover opens it softly, a click pins it open.
  const [dropdown, setDropdown] = useState<null | "hover" | "click">(null);
  const dropdownOpen = dropdown !== null && !compact && !menuOpen;

  const rootRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const ddRef = useRef<HTMLLIElement>(null);
  const ddButtonRef = useRef<HTMLButtonElement>(null);
  const ddPanelRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const menuId = useId();
  const ddId = useId();

  // Full-screen menu: lock the page, move focus in, close on Escape.
  useEffect(() => {
    if (!menuOpen || !rootRef.current) return;
    lockPage(rootRef.current);
    const focusFirst = window.setTimeout(() => overlayRef.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true }), 120);
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusFirst);
      document.removeEventListener("keydown", onKey);
      unlockPage();
    };
  }, [menuOpen]);

  // Dropdown: close on a click outside, Escape, or once the header tucks away on scroll
  // (so a pinned dropdown doesn't pop back up when returning to the top).
  useEffect(() => {
    if (!dropdownOpen) return;
    const onScroll = () => {
      if (scrolledPast()) setDropdown(null);
    };
    const onDown = (e: globalThis.PointerEvent) => {
      if (!ddRef.current?.contains(e.target as Node)) setDropdown(null);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDropdown(null);
      ddButtonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [dropdownOpen]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const hoverOpen = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setDropdown((d) => d ?? "hover"), 70);
  };
  const hoverClose = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setDropdown((d) => (d === "hover" ? null : d)), 180);
  };
  const toggleDropdown = () => {
    window.clearTimeout(hoverTimer.current);
    setDropdown((d) => (d === "click" ? null : "click"));
  };
  const onDropdownKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    setDropdown("click");
    requestAnimationFrame(() => ddPanelRef.current?.querySelector<HTMLElement>("a")?.focus());
  };

  // A link inside the menu: unlock first so the smooth scroll can run, then let the panel lift.
  const leaveMenu = () => {
    unlockPage();
    setMenuOpen(false);
  };

  // Projects sits after Experience, just before Contact.
  const contactAt = sections.findIndex((s) => s.id === "contact");
  const navItems = [...sections.slice(0, contactAt), "projects" as const, ...sections.slice(contactAt)];

  return (
    <div ref={rootRef}>
      <header className="site-header" data-compact={compact} data-menu={menuOpen}>
        <div className={`${wrap} header-bar`}>
          <a href={brandHref} className="brand nav-pill" onClick={() => menuOpen && leaveMenu()}>
            <span aria-hidden className="brand-dot" />
            <span className="whitespace-nowrap">{name}</span>
          </a>

          <div className="header-right">
            <nav aria-label={labels.main} className="desktop-nav">
              <ul className="flex items-center">
                {navItems.map((item, i) =>
                  item === "projects" ? (
                    <li
                      key="projects"
                      ref={ddRef}
                      className="nav-item relative"
                      style={order(i)}
                      onPointerEnter={hoverOpen}
                      onPointerLeave={hoverClose}
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDropdown(null);
                      }}
                    >
                      <button
                        ref={ddButtonRef}
                        type="button"
                        className="nav-link"
                        aria-expanded={dropdownOpen}
                        aria-controls={ddId}
                        onClick={toggleDropdown}
                        onKeyDown={onDropdownKey}
                      >
                        {labels.projects}
                        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="nav-chevron size-3.5">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                      <div id={ddId} ref={ddPanelRef} className="nav-dropdown" data-open={dropdownOpen} inert={!dropdownOpen}>
                        {/* Any link inside closes the card. */}
                        <div className="dropdown-card" onClick={(e) => (e.target as Element).closest("a") && setDropdown(null)}>
                          <ul className="grid gap-1">
                            {projects.map((p, j) => (
                              <li key={p.href} className="dd-item" style={order(j)}>
                                <a href={p.href} className="dd-link">
                                  <ProjectThumb kind={p.kind} className="h-[4.75rem] w-[6.75rem] shrink-0" />
                                  <span className="min-w-0 flex-1">
                                    <span className="flex items-center gap-2 text-xs text-muted">
                                      <span className="font-mono">{p.num}</span>
                                      <span className="status-chip">
                                        <span className="size-1.5 animate-blink rounded-full bg-amber" />
                                        {labels.status}
                                      </span>
                                    </span>
                                    <span className="mt-1.5 block font-medium leading-snug text-ink">{p.title}</span>
                                    <span className="mt-1 block text-sm leading-snug text-muted">{p.blurb}</span>
                                  </span>
                                  <Arrow className="dd-arrow size-4 shrink-0" />
                                </a>
                              </li>
                            ))}
                          </ul>
                          <div className="dd-item dd-aside tone-dark" style={order(projects.length)}>
                            <p className="eyebrow">{labels.labs}</p>
                            <p className="mt-auto text-lg leading-snug">{labels.asideTitle}</p>
                            <LinkButton href={labels.allWorkHref} className="mt-5 self-start text-sm">
                              {labels.allWork}
                            </LinkButton>
                          </div>
                        </div>
                      </div>
                    </li>
                  ) : (
                    <li key={item.id} className="nav-item" style={order(i)}>
                      <a href={item.href} className="nav-link" aria-current={active === item.id ? "location" : undefined}>
                        {item.id === "contact" && <span aria-hidden className="size-1.5 animate-blink rounded-full bg-live" />}
                        {item.label}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="desktop-controls nav-item" style={order(navItems.length)}>
              <a href={alt.href} hrefLang={alt.lang} lang={alt.lang} aria-label={labels.switchLanguageLabel} className="round-btn">
                {labels.switchLanguage}
              </a>
              <ThemeToggle label={labels.themeToggle} />
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              className="menu-btn nav-pill"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="menu-label">
                <span>{labels.menu}</span>
                <span aria-hidden>{labels.close}</span>
              </span>
              <span aria-hidden className="burger">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id={menuId}
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label={labels.menu}
        className="menu-overlay tone-dark"
        data-open={menuOpen}
        inert={!menuOpen}
        data-lenis-prevent
      >
        <div className={`${wrap} flex min-h-full flex-col pb-8 pt-28 sm:pt-32`}>
          <div className="grid flex-1 gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <nav aria-label={labels.main}>
              <ol className="menu-list">
                {sections.map((s, i) => (
                  <li key={s.id} style={order(i)}>
                    <a href={s.href} className="menu-link" aria-current={active === s.id ? "location" : undefined} onClick={leaveMenu}>
                      <span className="menu-num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="menu-mask">
                        <span>{s.label}</span>
                      </span>
                      <Arrow className="menu-arrow" />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="menu-fade lg:pt-3" style={order(0)}>
              <p className="eyebrow">{labels.labs}</p>
              <p className="mt-3 max-w-sm text-sm text-muted">{labels.labsIntro}</p>
              <ul className="mt-6 grid gap-3">
                {projects.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="menu-card" onClick={leaveMenu}>
                      <ProjectThumb kind={p.kind} className="h-[4.5rem] w-24 shrink-0 sm:h-20 sm:w-28" />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2 text-xs text-muted">
                          <span className="font-mono">{p.num}</span>
                          <span className="status-chip">
                            <span className="size-1.5 animate-blink rounded-full bg-amber" />
                            {labels.status}
                          </span>
                        </span>
                        <span className="mt-1.5 block font-medium leading-snug">{p.title}</span>
                        <span className="mt-1 hidden text-sm leading-snug text-muted sm:block">{p.blurb}</span>
                      </span>
                      <Arrow className="dd-arrow size-4 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="menu-fade mt-14 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6" style={order(1)}>
            <div className="flex flex-col gap-2">
              <LinkButton href={`mailto:${email}`} className="self-start text-lg">
                {email}
              </LinkButton>
              <p className="text-sm text-muted">
                {labels.based} · <LocalTime suffix={labels.localTime} />
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a href={alt.href} hrefLang={alt.lang} lang={alt.lang} className="round-btn">
                {labels.switchLanguageLabel}
              </a>
              <ThemeToggle label={labels.themeToggle} />
              <LinkButton variant="primary" href={cvHref} download>
                {labels.cv}
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
