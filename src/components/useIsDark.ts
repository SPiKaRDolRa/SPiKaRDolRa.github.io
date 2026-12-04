"use client";

import { useSyncExternalStore } from "react";

// The inline script in RootDocument sets `.dark` on <html> before paint; the toggle flips it.
// This hook follows that class. On the server it returns null: the theme is not known yet.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export const isDark = () => document.documentElement.classList.contains("dark");

export function useIsDark(): boolean | null {
  return useSyncExternalStore(subscribe, isDark, () => null);
}
