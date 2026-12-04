// Locks the page behind a full-screen menu: no scrolling, and everything except `keep` becomes inert
// (not focusable, hidden from assistive tech), so keyboard focus stays inside the menu.
// SmoothScroll listens for the events to stop and restart Lenis; the class covers native scrolling.

export const LOCK_EVENT = "site:lock";
export const UNLOCK_EVENT = "site:unlock";

let inerted: HTMLElement[] = [];

export function lockPage(keep: HTMLElement) {
  if (inerted.length) return;
  // Inert every sibling on the path from `keep` up to <body>, so wrappers don't matter.
  for (let node: HTMLElement | null = keep; node && node !== document.body; node = node.parentElement) {
    for (const sibling of Array.from(node.parentElement?.children ?? [])) {
      if (sibling === node || !(sibling instanceof HTMLElement) || sibling.inert || sibling.tagName === "SCRIPT") continue;
      sibling.inert = true;
      inerted.push(sibling);
    }
  }
  // Hiding the scrollbar would widen the page; pad by its width so nothing jumps sideways.
  const root = document.documentElement;
  root.style.setProperty("--scrollbar-width", `${window.innerWidth - root.clientWidth}px`);
  root.classList.add("page-locked");
  window.dispatchEvent(new Event(LOCK_EVENT));
}

export function unlockPage() {
  for (const el of inerted) el.inert = false;
  inerted = [];
  document.documentElement.classList.remove("page-locked");
  document.documentElement.style.removeProperty("--scrollbar-width");
  window.dispatchEvent(new Event(UNLOCK_EVENT));
}
