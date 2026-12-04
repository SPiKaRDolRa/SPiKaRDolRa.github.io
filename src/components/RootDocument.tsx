import type { ReactNode } from "react";
import type { Lang } from "@/content/site";
import { interTight, sarabun } from "@/lib/fonts";

// Runs before paint so the page never flashes the wrong theme.
// A saved choice wins; otherwise follow the operating system.
// Also marks `js`, so reveal animations only hide content when they can show it again;
// if the reveal script never starts (blocked or failed), drop `js` and show everything.
const themeScript = `(function(){var r=document.documentElement;r.classList.add("js");setTimeout(function(){if(!r.dataset.reveal)r.classList.remove("js")},2500);try{var s=localStorage.getItem("theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;r.classList.toggle("dark",d);}catch(e){}})();`;

export function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${interTight.variable} ${sarabun.variable}`} suppressHydrationWarning>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> before React hydrates.
          This only silences mismatches in <body>'s own attributes; its children are still checked. */}
      <body className="min-h-screen bg-bg text-ink" suppressHydrationWarning>
        {/* First child of body: runs before any content is painted. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
