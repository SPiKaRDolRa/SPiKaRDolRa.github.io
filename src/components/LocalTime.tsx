"use client";

import { useSyncExternalStore } from "react";

// Current time in Chiang Mai (GMT+7). Renders nothing on the server so the static HTML never shows a stale time.
const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Bangkok", hour: "2-digit", minute: "2-digit", hour12: false });

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

export function LocalTime({ suffix }: { suffix: string }) {
  const time = useSyncExternalStore(subscribe, () => fmt.format(new Date()), () => "");
  if (!time) return null;
  return (
    <span>
      {time} GMT+7 · {suffix}
    </span>
  );
}
