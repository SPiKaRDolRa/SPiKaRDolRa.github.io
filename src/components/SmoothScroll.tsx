"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { LOCK_EVENT, UNLOCK_EVENT } from "./pageLock";

// Inertia smooth scrolling for mouse wheels and trackpads (touch keeps native scrolling).
// Skipped entirely when the visitor asks for reduced motion.
// In-page links (#work, #contact…) glide to their target, then move focus there
// so keyboard and screen-reader users land in the right place.
// Targets stop below the fixed header through their CSS scroll-margin-top (globals.css),
// which Lenis honours too — so native jumps and smooth scrolls land in the same place.

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 });
    const stop = () => lenis.stop();
    const start = () => lenis.start();

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", `#${id}`);
      lenis.scrollTo(target, {
        duration: 1.2,
        // A link inside the open menu is clicked while scrolling is still locked; go anyway.
        force: true,
        onComplete: () => {
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        },
      });
    };
    document.addEventListener("click", onClick);
    window.addEventListener(LOCK_EVENT, stop);
    window.addEventListener(UNLOCK_EVENT, start);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(LOCK_EVENT, stop);
      window.removeEventListener(UNLOCK_EVENT, start);
      lenis.destroy();
    };
  }, []);
  return null;
}
