import type { CSSProperties } from "react";
import { CamScene, CamTile, Ico, SCENE_BG, type TileState } from "./scenes";

// Simulated phone screens. Illustrations only: generic places, made-up times,
// no client names or real numbers. The root font size is set in cqw (screen
// width), and everything inside is in em, so the UI scales with the phone.

const root = (size = 4): CSSProperties => ({ fontSize: `${size}cqw` });

function TabBar({ active, items }: { active: number; items: [string, string][] }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-white/10 bg-[#0b0c0e]/95 px-[0.6em] pb-[2.1em] pt-[0.6em] backdrop-blur">
      {items.map(([icon, label], i) => (
        <span key={label} className={`flex flex-col items-center gap-[0.2em] ${i === active ? "text-[#c6f36c]" : "text-white/45"}`}>
          <Ico name={icon} className="size-[1.25em]" />
          <span className="text-[0.58em] font-medium">{label}</span>
        </span>
      ))}
    </div>
  );
}

const APP_TABS: [string, string][] = [
  ["live", "Live"],
  ["map", "Map"],
  ["bell", "Events"],
  ["spark", "Search"],
];

/** Mobile video app: one camera playing live, playback timeline and recent events. */
export function PhoneLiveScreen() {
  return (
    <div className="screen-ui bg-[#0e1012]" style={root()}>
      <div className="flex items-center gap-[0.55em] px-[1em] pt-[3.9em]">
        <Ico name="back" className="size-[1.2em] text-white/80" />
        <div className="min-w-0">
          <p className="text-[1.02em] font-semibold leading-tight">CAM 07</p>
          <p className="text-[0.68em] text-white/50">North gate · 1080p</p>
        </div>
        <span className="ml-auto flex items-center gap-[0.3em] rounded-full bg-[#c6f36c]/15 px-[0.55em] py-[0.2em] text-[0.62em] font-semibold text-[#c6f36c]">
          <span className="animate-blink size-[0.5em] rounded-full bg-[#c6f36c]" /> LIVE
        </span>
      </div>

      <div className="cctv tile-sweep relative mt-[0.9em] aspect-video overflow-hidden" style={{ background: SCENE_BG[0] }}>
        <CamScene v={0} />
        <span className="absolute left-[0.6em] top-[0.5em] font-mono text-[0.55em] text-white/70">2026-12-05</span>
        <span className="absolute bottom-[0.45em] right-[0.6em] font-mono text-[0.55em] text-white/70">14:32:08</span>
      </div>

      <div className="flex justify-between px-[1.4em] pt-[0.9em]">
        {(["pause", "camera", "speaker", "expand"] as const).map((n) => (
          <span key={n} className="grid size-[2.2em] place-items-center rounded-full bg-white/[0.08] text-white/85">
            <Ico name={n} className="size-[1.05em]" />
          </span>
        ))}
      </div>

      <div className="mx-[1em] mt-[1em] rounded-[0.7em] bg-white/[0.05] p-[0.75em]">
        <div className="flex justify-between text-[0.62em] text-white/55">
          <span>Playback · today</span>
          <span>12:00 — 15:00</span>
        </div>
        <div className="relative mt-[0.55em] h-[1.3em] rounded-[0.3em] bg-white/[0.06]">
          <span className="absolute inset-y-0 left-0 w-[78%] rounded-l-[0.3em] bg-[#c6f36c]/20" />
          {[14, 31, 47, 52, 66].map((x) => (
            <span key={x} className="absolute bottom-0 top-[30%] w-[0.14em] bg-[#f2b84b]" style={{ left: `${x}%` }} />
          ))}
          <span className="absolute -inset-y-[0.2em] left-[78%] w-[0.14em] rounded bg-white" />
        </div>
      </div>

      <p className="px-[1em] pt-[1em] text-[0.7em] font-semibold text-white/60">Events</p>
      <ul className="mt-[0.35em] space-y-[0.45em] px-[1em]">
        {[
          ["Motion", "14:31"],
          ["Line crossing", "14:12"],
          ["Motion", "13:47"],
          ["Back online", "13:20"],
          ["Motion", "12:58"],
        ].map(([t, time], i) => (
          <li key={t + time} className="flex items-center gap-[0.6em] rounded-[0.5em] bg-white/[0.04] p-[0.4em]">
            <span className="cctv relative h-[1.9em] w-[3.2em] shrink-0 overflow-hidden rounded-[0.3em]" style={{ background: SCENE_BG[(i + 2) % 5] }}>
              <CamScene v={i + 2} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.72em] font-medium">{t}</span>
              <span className="block text-[0.6em] text-white/45">CAM 07 · North gate</span>
            </span>
            <span className="font-mono text-[0.6em] text-white/50">{time}</span>
          </li>
        ))}
      </ul>

      <TabBar active={0} items={APP_TABS} />
    </div>
  );
}

const CAMERAS: { name: string; state: TileState }[] = [
  { name: "Lobby", state: "live" },
  { name: "North gate", state: "live" },
  { name: "Car park B", state: "low" },
  { name: "Corridor 2", state: "retry" },
  { name: "Loading bay", state: "live" },
  { name: "East fence", state: "offline" },
  { name: "Reception", state: "live" },
  { name: "Side road", state: "live" },
  { name: "Stairwell", state: "low" },
  { name: "Rooftop", state: "live" },
];

/** Mobile video app: camera list with health status. */
export function PhoneCamerasScreen() {
  return (
    <div className="screen-ui bg-[#0e1012]" style={root()}>
      <div className="px-[1em] pt-[3.9em]">
        <p className="text-[1.5em] font-semibold tracking-tight">Cameras</p>
        <div className="mt-[0.6em] flex items-center gap-[0.45em] rounded-[0.6em] bg-white/[0.08] px-[0.65em] py-[0.5em] text-[0.72em] text-white/45">
          <Ico name="search" className="size-[1.1em]" /> Search cameras
        </div>
        <div className="mt-[0.7em] flex gap-[0.4em] text-[0.62em] font-medium">
          <span className="rounded-full bg-white px-[0.8em] py-[0.25em] text-[#0e1012]">All</span>
          <span className="rounded-full bg-white/[0.08] px-[0.8em] py-[0.25em] text-white/70">Online</span>
          <span className="rounded-full bg-white/[0.08] px-[0.8em] py-[0.25em] text-white/70">Alerts</span>
        </div>
      </div>
      <div className="mt-[0.55em] grid grid-cols-2 gap-x-[0.4em] gap-y-[0.45em] px-[0.625em]" style={{ fontSize: "1.6em" }}>
        {CAMERAS.map((c, i) => (
          <div key={c.name}>
            <CamTile i={i + 1} state={c.state} labels={false} />
            <p className="mt-[0.2em] truncate text-[0.42em] font-medium">{c.name}</p>
          </div>
        ))}
      </div>
      <TabBar active={0} items={APP_TABS} />
    </div>
  );
}

/** Mobile video app: map with camera pins and a bottom sheet. */
export function PhoneMapScreen() {
  return (
    <div className="screen-ui bg-[#15181b]" style={root()}>
      <svg viewBox="0 0 100 224" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect width="100" height="224" fill="#16191c" />
        {[[6, 30, 30, 26], [42, 24, 22, 34], [70, 40, 26, 22], [8, 70, 26, 30], [40, 74, 30, 24], [74, 76, 22, 36], [6, 118, 34, 24], [48, 110, 22, 30], [76, 124, 20, 26], [10, 156, 28, 22]].map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="2" fill="#1e2226" />
        ))}
        <path d="M-5 150 C 25 140, 45 170, 105 150 L105 168 C 50 186, 25 158, -5 170 Z" fill="#1b2a33" />
        <path d="M36 0 V224 M0 64 H100 M68 0 L58 224 M0 108 C 30 104, 60 112, 100 104" stroke="#2b3036" strokeWidth="3" fill="none" />
        <path d="M0 64 H100" stroke="#3a4048" strokeWidth="1.2" fill="none" />
      </svg>
      <div className="absolute inset-x-[1em] top-[3.9em] flex items-center gap-[0.45em] rounded-full bg-[#0e1012]/90 px-[0.8em] py-[0.55em] text-[0.72em] text-white/50 shadow-lg">
        <Ico name="search" className="size-[1.1em]" /> Search places or cameras
      </div>
      {[
        [22, 30, "live"],
        [62, 24, "live"],
        [48, 46, "retry"],
        [80, 40, "live"],
        [28, 58, "live"],
      ].map(([x, y, s]) => (
        <span key={`${x}-${y}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
          <span className={`block size-[1.3em] rounded-full border-[0.2em] border-[#15181b] shadow ${s === "retry" ? "bg-[#f2b84b]" : "bg-[#c6f36c]"}`} />
        </span>
      ))}
      <span className="absolute left-[62%] top-[24%] size-[3.2em] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c6f36c]/50 bg-[#c6f36c]/10" />
      <span className="absolute left-[42%] top-[38%] size-[0.9em] rounded-full border-[0.18em] border-white bg-[#4c8dff] shadow-[0_0_0_0.6em_rgba(76,141,255,0.18)]" />

      <div className="absolute inset-x-[0.6em] bottom-[5.6em] rounded-[1em] bg-[#0e1012]/95 p-[0.7em] shadow-2xl">
        <span className="mx-auto mb-[0.55em] block h-[0.22em] w-[2.4em] rounded-full bg-white/20" />
        <div className="flex gap-[0.6em]">
          <span className="cctv tile-sweep relative h-[3.2em] w-[5.4em] shrink-0 overflow-hidden rounded-[0.45em]" style={{ background: SCENE_BG[4] }}>
            <CamScene v={4} />
          </span>
          <div className="min-w-0">
            <p className="text-[0.82em] font-semibold">CAM 12 · Riverside</p>
            <p className="mt-[0.15em] flex items-center gap-[0.3em] text-[0.62em] text-white/55">
              <span className="size-[0.5em] rounded-full bg-[#c6f36c]" /> Online · 0.8 km
            </p>
            <span className="mt-[0.4em] inline-block rounded-full bg-[#c6f36c] px-[0.8em] py-[0.2em] text-[0.62em] font-semibold text-[#0e1012]">Watch live</span>
          </div>
        </div>
      </div>
      <TabBar active={1} items={APP_TABS} />
    </div>
  );
}

const LINE_GREEN = "#06c755";

/** LINE chat with the official account: a Flex Message case update and the Rich Menu. */
export function LineChatScreen() {
  return (
    <div className="screen-ui flex flex-col bg-[#9db3d6] text-[#111]" style={root()}>
      <div className="flex items-center gap-[0.5em] bg-white px-[0.9em] pb-[0.6em] pt-[3.7em]">
        <Ico name="back" className="size-[1.15em]" />
        <span className="flex items-center gap-[0.3em] text-[0.85em] font-semibold">
          <Ico name="shield" className="size-[1.1em] text-[#06c755]" /> Case Tracker
        </span>
        <Ico name="menu" className="ml-auto size-[1.15em] text-black/60" />
      </div>

      <div className="flex-1 space-y-[0.6em] overflow-hidden px-[0.8em] pt-[0.7em]">
        <p className="mx-auto w-fit rounded-full bg-black/15 px-[0.7em] py-[0.1em] text-[0.55em] text-white">Today</p>
        <div className="ml-auto w-fit max-w-[75%] rounded-[0.8em] bg-[#8fe07a] px-[0.65em] py-[0.4em] text-[0.65em]">
          Hi, any news on my case?
        </div>
        <div className="flex items-end gap-[0.4em]">
          <span className="size-[1.9em] shrink-0" />
          <div className="w-fit max-w-[75%] rounded-[0.8em] bg-white px-[0.65em] py-[0.4em] text-[0.65em]">Here&apos;s the latest update:</div>
        </div>
        <div className="flex items-start gap-[0.4em]">
          <span className="grid size-[1.9em] shrink-0 place-items-center rounded-full text-white" style={{ background: LINE_GREEN }}>
            <Ico name="doc" className="size-[1.05em]" />
          </span>
          <div className="w-[78%] overflow-hidden rounded-[0.8em] bg-white shadow-sm">
            <p className="px-[0.7em] py-[0.4em] text-[0.68em] font-semibold text-white" style={{ background: LINE_GREEN }}>
              Case update
            </p>
            <div className="px-[0.7em] pb-[0.5em] pt-[0.45em]">
              <p className="text-[0.55em] text-black/45">Case no. 2026-0142</p>
              <p className="text-[0.82em] font-semibold">Under review</p>
              <div className="mt-[0.5em] flex items-center">
                {[0, 1, 2].map((s) => (
                  <span key={s} className="flex flex-1 items-center last:flex-none">
                    <span
                      className={`size-[0.65em] shrink-0 rounded-full ${s < 2 ? "" : "border-[0.12em] border-black/20 bg-white"}`}
                      style={s < 2 ? { background: LINE_GREEN } : undefined}
                    />
                    {s < 2 && <span className="h-[0.12em] flex-1" style={{ background: s === 0 ? LINE_GREEN : "rgba(0,0,0,.15)" }} />}
                  </span>
                ))}
              </div>
              <div className="mt-[0.25em] flex justify-between text-[0.48em] text-black/50">
                <span>Received</span>
                <span>Review</span>
                <span>Decision</span>
              </div>
            </div>
            <p className="border-t border-black/10 py-[0.4em] text-center text-[0.65em] font-semibold" style={{ color: LINE_GREEN }}>
              View details
            </p>
          </div>
        </div>
        <div className="ml-[2.3em] w-fit max-w-[70%] rounded-[0.8em] bg-white px-[0.65em] py-[0.4em] text-[0.65em]">
          We&apos;ll message you here when it moves.
        </div>
        <div className="ml-auto w-fit rounded-[0.8em] bg-[#8fe07a] px-[0.65em] py-[0.4em] text-[0.65em]">Thank you!</div>
      </div>

      <div className="grid grid-cols-3 border-t border-black/10 bg-white" style={{ fontSize: "1em" }}>
        {[
          ["folder", "My cases"],
          ["status", "Track"],
          ["plus", "New request"],
          ["doc", "Documents"],
          ["phone", "Contact"],
          ["help", "Help"],
        ].map(([icon, label], i) => (
          <span key={label} className={`flex flex-col items-center gap-[0.25em] py-[0.75em] ${i % 3 !== 2 ? "border-r" : ""} ${i < 3 ? "border-b" : ""} border-black/[0.07]`}>
            <Ico name={icon} className="size-[1.3em] text-[#06c755]" />
            <span className="text-[0.55em] font-medium text-black/70">{label}</span>
          </span>
        ))}
      </div>
      <div className="flex items-center gap-[0.6em] border-t border-black/10 bg-white px-[1em] pb-[2em] pt-[0.5em] text-[0.62em] text-black/55">
        <Ico name="keyboard" className="size-[1.3em]" />
        <span className="flex-1 text-center font-medium">Menu ▾</span>
      </div>
    </div>
  );
}

/** LIFF page opened from LINE: one case with its timeline. */
export function LiffCaseScreen() {
  const steps = [
    { t: "Received", d: "28 Nov · 09:12", s: "done" },
    { t: "Documents checked", d: "29 Nov · 15:40", s: "done" },
    { t: "Under review", d: "Today", s: "now" },
    { t: "Decision", d: "Pending", s: "next" },
  ] as const;
  return (
    <div className="screen-ui flex flex-col bg-[#f3f4f6] text-[#111]" style={root()}>
      <div className="flex items-center bg-white px-[0.9em] pb-[0.6em] pt-[3.7em] text-[0.8em]">
        <Ico name="close" className="size-[1.2em]" />
        <span className="flex-1 text-center font-semibold">Track case</span>
        <Ico name="more" className="size-[1.2em]" />
      </div>
      <div className="flex-1 space-y-[0.7em] p-[0.8em]">
        <div className="rounded-[0.8em] bg-white p-[0.8em] shadow-sm">
          <p className="text-[0.55em] text-black/45">Case no.</p>
          <div className="flex items-center justify-between">
            <p className="text-[0.95em] font-semibold">2026-0142</p>
            <span className="rounded-full bg-[#fff3d6] px-[0.6em] py-[0.15em] text-[0.55em] font-semibold text-[#a06a00]">Under review</span>
          </div>
          <p className="mt-[0.3em] text-[0.6em] text-black/50">Filed 28 Nov 2026 · officer assigned</p>
        </div>
        <div className="rounded-[0.8em] bg-white p-[0.8em] shadow-sm">
          <ol>
            {steps.map((st, i) => (
              <li key={st.t} className="relative flex gap-[0.6em] pb-[0.75em] last:pb-0">
                {i < steps.length - 1 && (
                  <span className="absolute left-[0.47em] top-[1.1em] h-[calc(100%-0.9em)] w-[0.1em]" style={{ background: st.s === "done" ? LINE_GREEN : "rgba(0,0,0,.12)" }} />
                )}
                <span
                  className={`relative grid size-[1em] shrink-0 place-items-center rounded-full text-white ${st.s === "next" ? "border-[0.12em] border-black/20 bg-white" : ""} ${st.s === "now" ? "shadow-[0_0_0_0.3em_rgba(6,199,85,0.18)]" : ""}`}
                  style={st.s !== "next" ? { background: LINE_GREEN } : undefined}
                >
                  {st.s === "done" && <Ico name="check" className="size-[0.7em]" strokeWidth={3} />}
                </span>
                <span>
                  <span className={`block text-[0.7em] ${st.s === "next" ? "text-black/40" : "font-semibold"}`}>{st.t}</span>
                  <span className="block text-[0.55em] text-black/45">{st.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-[0.8em] bg-white p-[0.8em] shadow-sm">
          <p className="text-[0.55em] text-black/45">Documents</p>
          {["Request form.pdf", "Supporting photo.jpg"].map((f) => (
            <p key={f} className="mt-[0.4em] flex items-center gap-[0.45em] text-[0.65em]">
              <Ico name="doc" className="size-[1.2em] text-black/45" /> {f}
            </p>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-[0.8em] bg-white p-[0.8em] shadow-sm">
          <span className="text-[0.68em] font-medium">Notify me in LINE</span>
          <span className="flex h-[1.2em] w-[2.1em] items-center justify-end rounded-full p-[0.15em]" style={{ background: LINE_GREEN }}>
            <span className="size-[0.9em] rounded-full bg-white shadow" />
          </span>
        </div>
      </div>
      <div className="bg-white px-[0.8em] pb-[2.2em] pt-[0.6em]">
        <p className="rounded-[0.6em] py-[0.55em] text-center text-[0.72em] font-semibold text-white" style={{ background: LINE_GREEN }}>
          Contact officer
        </p>
      </div>
    </div>
  );
}
