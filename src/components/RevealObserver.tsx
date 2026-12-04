"use client";

import { useEffect } from "react";

// Adds `in-view` to [data-reveal] blocks and .words headings as they enter the viewport.
// The CSS only hides them while html.js is set, so nothing stays hidden if this never runs.
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.reveal = "on";
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal], .words");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
