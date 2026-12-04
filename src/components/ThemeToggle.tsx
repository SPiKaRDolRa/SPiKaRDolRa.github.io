"use client";

import { MoonIcon, SunIcon } from "./icons";
import { isDark, useIsDark } from "./useIsDark";

export function ThemeToggle({ label }: { label: string }) {
  // Server render has no theme; render a neutral button until the client knows.
  const dark = useIsDark();

  function toggle() {
    const next = !isDark();
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage can be blocked (private mode); the toggle still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="round-btn w-10 px-0"
    >
      {dark === null ? <span className="size-5" /> : dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
