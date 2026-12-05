import type { CSSProperties } from "react";

// Shared pieces for the simulated screens: CCTV "scenes", camera tiles and icons.
// Everything is an illustration — no client footage, names or numbers.

export const SCENE_BG = [
  "linear-gradient(170deg,#334450,#151c21 75%)",
  "linear-gradient(190deg,#40394d,#17151d 75%)",
  "linear-gradient(160deg,#34412f,#141a13 75%)",
  "linear-gradient(180deg,#45423a,#1a1814 75%)",
  "linear-gradient(150deg,#2a3946,#10161c 75%)",
];

const ink = { fill: "#fff" } satisfies CSSProperties;
const line = { stroke: "#fff", fill: "none" } satisfies CSSProperties;

/** Five simple camera views drawn as SVG: road, corridor, car park, gate and lobby. */
export function CamScene({ v }: { v: number }) {
  const k = ((v % 5) + 5) % 5;
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      {k === 0 && (
        <g>
          <path d="M0 50 H160" style={line} strokeOpacity=".16" />
          <path d="M52 90 L76 50 H84 L124 90 Z" style={ink} fillOpacity=".08" />
          <path d="M80 54 V58 M80 63 V69 M80 75 V86" style={line} strokeOpacity=".35" strokeWidth="1.4" />
          <rect x="8" y="20" width="36" height="30" style={ink} fillOpacity=".09" />
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={12 + c * 8} y={25 + r * 8} width="4" height="4" style={ink} fillOpacity=".16" />))}
          <path d="M134 14 V52 M134 16 H148" style={line} strokeOpacity=".25" strokeWidth="1.2" />
          <rect x="92" y="70" width="18" height="9" rx="2.5" style={ink} fillOpacity=".22" />
          <rect x="66" y="58" width="9" height="5" rx="1.5" style={ink} fillOpacity=".16" />
        </g>
      )}
      {k === 1 && (
        <g>
          <path d="M0 90 L62 52 H98 L160 90 Z" style={ink} fillOpacity=".08" />
          <path d="M0 0 L62 28 H98 L160 0 Z" style={ink} fillOpacity=".04" />
          <rect x="62" y="28" width="36" height="24" style={ink} fillOpacity=".12" />
          <path d="M72 33 H88 M50 22 H58 M102 22 H110" style={line} strokeOpacity=".45" strokeWidth="2" />
          <path d="M22 14 V78 M40 22 V68 M138 14 V78 M120 22 V68" style={line} strokeOpacity=".14" />
          <rect x="76" y="40" width="8" height="12" style={ink} fillOpacity=".18" />
        </g>
      )}
      {k === 2 && (
        <g>
          <path d="M0 40 H160" style={line} strokeOpacity=".14" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} d={`M${i * 26 - 6} 90 L${i * 26 + 18} 46`} style={line} strokeOpacity=".22" />
          ))}
          <rect x="30" y="62" width="20" height="11" rx="3" style={ink} fillOpacity=".2" transform="rotate(-28 40 67)" />
          <rect x="84" y="56" width="18" height="10" rx="3" style={ink} fillOpacity=".14" transform="rotate(-28 93 61)" />
          <rect x="118" y="70" width="22" height="12" rx="3" style={ink} fillOpacity=".24" transform="rotate(-28 129 76)" />
          <path d="M146 10 V40" style={line} strokeOpacity=".25" strokeWidth="1.4" />
        </g>
      )}
      {k === 3 && (
        <g>
          <path d="M0 62 H160" style={line} strokeOpacity=".16" />
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${6 + i * 6} 34 V62`} style={line} strokeOpacity=".18" />
          ))}
          <path d="M4 34 H90" style={line} strokeOpacity=".22" />
          <rect x="112" y="30" width="26" height="32" style={ink} fillOpacity=".1" />
          <rect x="117" y="36" width="16" height="9" style={ink} fillOpacity=".18" />
          <path d="M96 56 L148 50" style={line} strokeOpacity=".5" strokeWidth="2.4" strokeDasharray="5 4" />
          <path d="M0 90 L40 62 H120 L160 90 Z" style={ink} fillOpacity=".05" />
        </g>
      )}
      {k === 4 && (
        <g>
          {[-80, -40, 0, 40, 80, 120, 160, 200, 240].map((x) => (
            <path key={x} d={`M80 40 L${x} 90`} style={line} strokeOpacity=".12" />
          ))}
          {[48, 58, 72, 90].map((y) => (
            <path key={y} d={`M0 ${y} H160`} style={line} strokeOpacity=".1" />
          ))}
          <rect x="0" y="0" width="160" height="40" style={ink} fillOpacity=".05" />
          <rect x="66" y="14" width="28" height="26" style={ink} fillOpacity=".12" />
          <rect x="18" y="46" width="40" height="12" rx="2" style={ink} fillOpacity=".18" />
          <circle cx="132" cy="44" r="7" style={ink} fillOpacity=".12" />
          <rect x="130" y="50" width="4" height="10" style={ink} fillOpacity=".12" />
        </g>
      )}
    </svg>
  );
}

export type TileState = "live" | "low" | "retry" | "offline";

/**
 * One camera tile. Sizes are in em, so it scales with the screen it sits on.
 * live: green light · low: green light + "SD" (low-res stream for a small tile)
 * retry: amber light, waiting in the reconnect queue · offline: no signal.
 */
export function CamTile({
  i,
  state,
  name,
  selected,
  labels = true,
  fill,
}: {
  i: number;
  state: TileState;
  name?: string;
  selected?: boolean;
  labels?: boolean;
  /** Stretch to the grid cell instead of keeping 16:9. */
  fill?: boolean;
}) {
  const dot = state === "retry" ? "bg-[#f2b84b] animate-blink" : state === "offline" ? "bg-[#6b6b66]" : "bg-[#c6f36c]";
  return (
    <div
      className={`cctv relative overflow-hidden rounded-[0.3em] ${fill ? "h-full" : "aspect-video"} ${state === "live" ? "tile-sweep" : ""} ${
        selected ? "outline outline-[0.14em] outline-offset-[0.08em] outline-[#c6f36c]" : ""
      }`}
      style={{
        background: state === "offline" ? "#121211" : SCENE_BG[i % SCENE_BG.length],
        ["--d" as string]: `${(i % 7) * 0.9}s`,
      }}
    >
      {state !== "offline" && (
        <div className={state === "retry" ? "opacity-35" : state === "low" ? "opacity-75 blur-[0.04em]" : undefined}>
          <CamScene v={i} />
        </div>
      )}
      {state === "offline" && (
        <span className="absolute inset-0 grid place-items-center text-[0.5em] tracking-wider text-white/35">NO SIGNAL</span>
      )}
      {state === "retry" && (
        <span className="absolute inset-0 grid place-items-center">
          <span className="spin size-[1.1em] rounded-full border-[0.14em] border-[#f2b84b]/30 border-t-[#f2b84b]" />
        </span>
      )}
      <span className={`absolute left-[0.35em] top-[0.35em] size-[0.36em] rounded-full ${dot}`} />
      {state === "low" && (
        <span className="absolute right-[0.3em] top-[0.25em] rounded-[0.2em] bg-black/45 px-[0.25em] text-[0.42em] font-semibold text-white/80">
          SD
        </span>
      )}
      {labels && (
        <span className="absolute bottom-[0.25em] left-[0.4em] whitespace-nowrap text-[0.46em] font-medium tracking-wide text-white/60">
          {name ?? `CAM ${String(i + 1).padStart(2, "0")}`}
        </span>
      )}
    </div>
  );
}

const PATHS: Record<string, string> = {
  back: "M15 5 8 12l7 7",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  pause: "M9 6v12M15 6v12",
  camera: "M4 8h3l2-3h6l2 3h3v11H4z M12 16.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  speaker: "M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6",
  expand: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  live: "M4 6h16v12H4z M10 9.5v5l4.5-2.5z",
  map: "M12 21s-6-5.6-6-10.5a6 6 0 1 1 12 0C18 15.4 12 21 12 21z M12 12.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  check: "M5 12.5l4.5 4.5L19 7.5",
  plus: "M12 5v14M5 12h14",
  close: "M6 6l12 12M18 6 6 18",
  menu: "M4 7h16M4 12h16M4 17h16",
  send: "M5 12h13M13 6l6 6-6 6",
  doc: "M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5M10 16h5",
  folder: "M3 7h6l2 2h10v10H3z",
  phone: "M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01",
  status: "M4 18h4V11H4zM10 18h4V6h-4zM16 18h4v-9h-4z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.3-1.4M17.7 6.3l1.4-1.4",
  zoom: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4M8 11h6M11 8v6",
  chevron: "M6 9l6 6 6-6",
  keyboard: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10",
  shield: "M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z M9 12l2 2 4-4",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  chat: "M4 5h16v11H9l-5 4z",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6 6 0 0 1 3.5 6",
  briefcase: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  home: "M4 11 12 4l8 7v9H4z",
};

export function Ico({ name, className = "size-[1em]", strokeWidth = 1.9 }: { name: keyof typeof PATHS; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}
