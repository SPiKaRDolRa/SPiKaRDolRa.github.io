import type { CSSProperties } from "react";
import { CamTile, Ico, type TileState } from "./scenes";

// Simulated laptop and monitor screens. Illustrations only — no client names or real numbers.

const root = (size: number): CSSProperties => ({ fontSize: `${size}cqw` });

const WALL_24: TileState[] = [
  "live", "live", "low", "live", "offline", "live",
  "live", "retry", "live", "live", "low", "live",
  "low", "live", "live", "live", "live", "retry",
  "live", "live", "live", "low", "live", "live",
];

const WALL_16: TileState[] = [
  "live", "live", "low", "live",
  "live", "retry", "live", "low",
  "low", "live", "live", "offline",
  "live", "low", "retry", "live",
];

function WallTopBar({ layouts, active }: { layouts: string[]; active: number }) {
  return (
    <div className="flex items-center gap-[1em] border-b border-white/10 px-[1em] py-[0.55em] text-[0.8em]">
      <span className="flex items-center gap-[0.45em] font-semibold">
        <Ico name="grid" className="size-[1.1em] text-[#c6f36c]" /> Video wall
      </span>
      <span className="flex gap-[0.2em] rounded-[0.45em] bg-white/[0.06] p-[0.2em] text-[0.85em]">
        {layouts.map((l, i) => (
          <span key={l} className={`rounded-[0.3em] px-[0.5em] py-[0.1em] ${i === active ? "bg-white/15 text-white" : "text-white/45"}`}>
            {l}
          </span>
        ))}
      </span>
      <span className="ml-auto flex items-center gap-[0.4em] text-white/60">
        <span className="animate-blink size-[0.5em] rounded-full bg-[#c6f36c]" /> LIVE
      </span>
      <span className="font-mono text-white/50">14:32:08</span>
    </div>
  );
}

/** Hero monitor: a 6×4 wall with one selected tile and an event strip along the bottom. */
export function WallScreen() {
  return (
    <div className="screen-ui flex flex-col bg-[#0b0c0d] text-white" style={root(1.45)}>
      <WallTopBar layouts={["2×2", "3×3", "4×4", "6×4"]} active={3} />
      <div className="grid min-h-0 flex-1 grid-cols-6 grid-rows-4 gap-[0.35em] p-[0.7em]">
        {WALL_24.map((s, i) => (
          <CamTile key={i} i={i} state={s} selected={i === 8} fill />
        ))}
      </div>
      <div className="flex items-center gap-[0.6em] border-t border-white/10 px-[1em] py-[0.6em] text-[0.7em] text-white/60">
        <span className="font-semibold text-white/80">Events</span>
        {[
          ["#f2b84b", "Motion · CAM 03 · 14:31"],
          ["#c6f36c", "Back online · CAM 18 · 14:29"],
          ["#f2b84b", "Line crossing · CAM 09 · 14:12"],
        ].map(([c, t]) => (
          <span key={t} className="flex items-center gap-[0.4em] whitespace-nowrap rounded-full bg-white/[0.06] px-[0.7em] py-[0.2em]">
            <span className="size-[0.5em] rounded-full" style={{ background: c }} />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Lab demo: 4×4 wall plus a health panel showing the stream cap, reconnect queue and memory. */
export function WallDemoScreen() {
  return (
    <div className="screen-ui flex flex-col bg-[#0b0c0d] text-white" style={root(1.45)}>
      <WallTopBar layouts={["2×2", "3×3", "4×4"]} active={2} />
      <div className="flex min-h-0 flex-1 gap-[0.7em] p-[0.7em]">
        <div className="grid flex-1 grid-cols-4 grid-rows-4 gap-[0.35em]">
          {WALL_16.map((s, i) => (
            <CamTile key={i} i={i + 3} state={s} fill />
          ))}
        </div>
        <aside className="flex w-[15.5em] shrink-0 flex-col gap-[0.6em] text-[0.78em]">
          <div className="rounded-[0.6em] bg-white/[0.05] p-[0.8em]">
            <p className="text-white/50">Concurrent streams</p>
            <p className="mt-[0.2em] text-[1.9em] font-semibold leading-none tracking-tight">
              12<span className="text-white/35">/12</span>
            </p>
            <span className="mt-[0.6em] block h-[0.35em] rounded-full bg-[#c6f36c]" />
            <p className="mt-[0.45em] text-[0.9em] text-white/45">Cap reached · small tiles on SD</p>
          </div>
          <div className="rounded-[0.6em] bg-white/[0.05] p-[0.8em]">
            <p className="text-white/50">Tile health</p>
            {[
              ["#c6f36c", "Live", "12"],
              ["#f2b84b", "Reconnecting", "2"],
              ["#6b6b66", "Offline", "1"],
            ].map(([c, t, n]) => (
              <p key={t} className="mt-[0.4em] flex items-center gap-[0.5em]">
                <span className="size-[0.55em] rounded-full" style={{ background: c }} />
                {t}
                <span className="ml-auto font-mono text-white/60">{n}</span>
              </p>
            ))}
          </div>
          <div className="rounded-[0.6em] bg-white/[0.05] p-[0.8em]">
            <p className="text-white/50">Reconnect queue</p>
            {["CAM 09 · connecting", "CAM 18 · waiting"].map((t, i) => (
              <p key={t} className="mt-[0.4em] flex items-center gap-[0.5em] font-mono text-[0.92em] text-white/75">
                <span className={`size-[0.5em] rounded-full bg-[#f2b84b] ${i === 0 ? "animate-blink" : "opacity-50"}`} />
                {t}
              </p>
            ))}
          </div>
          <div className="rounded-[0.6em] bg-white/[0.05] p-[0.8em]">
            <p className="flex justify-between text-white/50">
              Memory <span className="font-mono text-white/70">steady</span>
            </p>
            <svg viewBox="0 0 100 24" className="mt-[0.4em] h-[2.2em] w-full" aria-hidden>
              <path d="M0 18 L8 12 L16 14 L24 11 L32 13 L40 12 L48 13 L56 12 L64 13 L72 12 L80 12.5 L88 12 L100 12.5" fill="none" stroke="#c6f36c" strokeWidth="1.6" />
              <path d="M0 18 L8 12 L16 14 L24 11 L32 13 L40 12 L48 13 L56 12 L64 13 L72 12 L80 12.5 L88 12 L100 12.5 V24 H0 Z" fill="#c6f36c" opacity="0.1" />
            </svg>
          </div>
        </aside>
      </div>
    </div>
  );
}

/** Design-system docs in a Storybook-style layout: component tree, canvas, controls. */
export function DesignSystemScreen() {
  const brand = "#3a5bd9";
  return (
    <div className="screen-ui flex bg-white text-[#16181d]" style={root(1.85)}>
      <aside className="w-[13em] shrink-0 border-r border-black/[0.07] bg-[#f6f7f9] px-[0.8em] pt-[1.6em] text-[0.82em]">
        <p className="flex items-center gap-[0.45em] font-semibold">
          <span className="grid size-[1.5em] place-items-center rounded-[0.35em] text-white" style={{ background: brand }}>
            <Ico name="grid" className="size-[0.95em]" />
          </span>
          UI kit
        </p>
        <p className="mt-[0.9em] flex items-center gap-[0.4em] rounded-[0.45em] border border-black/10 bg-white px-[0.55em] py-[0.35em] text-black/40">
          <Ico name="search" className="size-[1em]" /> Find components
        </p>
        <p className="mt-[1.1em] text-[0.78em] font-semibold tracking-wider text-black/40">FOUNDATIONS</p>
        {["Colors", "Typography", "Spacing"].map((t) => (
          <p key={t} className="mt-[0.45em] pl-[0.5em] text-black/65">
            {t}
          </p>
        ))}
        <p className="mt-[1.1em] text-[0.78em] font-semibold tracking-wider text-black/40">COMPONENTS</p>
        {["Button", "TextField", "Select", "Chip", "Dialog", "Tooltip", "Tabs"].map((t) => (
          <p
            key={t}
            className={`mt-[0.3em] rounded-[0.35em] px-[0.5em] py-[0.15em] ${t === "Button" ? "font-semibold text-white" : "text-black/65"}`}
            style={t === "Button" ? { background: brand } : undefined}
          >
            {t}
          </p>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-[1.2em] border-b border-black/[0.07] px-[1.2em] pt-[1.5em] text-[0.8em]">
          <span className="border-b-[0.15em] pb-[0.5em] font-semibold" style={{ borderColor: brand, color: brand }}>
            Canvas
          </span>
          <span className="pb-[0.5em] text-black/45">Docs</span>
          <span className="ml-auto flex gap-[0.8em] pb-[0.5em] text-black/45">
            <Ico name="zoom" className="size-[1.15em]" />
            <Ico name="grid" className="size-[1.15em]" />
            <Ico name="sun" className="size-[1.15em]" />
          </span>
        </div>

        <div className="flex-1 px-[1.4em] pt-[1em]">
          <p className="text-[1.5em] font-semibold tracking-tight">Button</p>
          <p className="text-[0.78em] text-black/50">Built on MUI, styled from the shared design tokens.</p>

          <div className="mt-[0.9em] space-y-[0.9em] rounded-[0.6em] border border-black/[0.08] bg-[radial-gradient(circle,rgba(0,0,0,0.07)_1px,transparent_1px)] [background-size:1em_1em] p-[1em]">
            <div className="flex flex-wrap items-center gap-[0.6em] text-[0.78em] font-semibold">
              <span className="rounded-[0.45em] px-[1em] py-[0.45em] text-white shadow-sm" style={{ background: brand }}>
                Save changes
              </span>
              <span className="rounded-[0.45em] border-[0.1em] px-[1em] py-[0.38em]" style={{ borderColor: brand, color: brand }}>
                Outlined
              </span>
              <span className="px-[0.6em] py-[0.45em]" style={{ color: brand }}>
                Text
              </span>
              <span className="rounded-[0.45em] bg-black/[0.08] px-[1em] py-[0.45em] text-black/35">Disabled</span>
            </div>
            <div className="flex items-end gap-[0.6em] font-semibold text-white">
              {[0.66, 0.78, 0.92].map((f) => (
                <span key={f} className="rounded-[0.45em] px-[1em] py-[0.42em]" style={{ background: brand, fontSize: `${f}em` }}>
                  {f === 0.66 ? "Small" : f === 0.78 ? "Medium" : "Large"}
                </span>
              ))}
            </div>
            <div className="flex items-start gap-[1.2em]">
              <div className="w-[16em] text-[0.72em]">
                <p className="text-black/55">Email</p>
                <p className="mt-[0.25em] rounded-[0.45em] border-[0.12em] bg-white px-[0.6em] py-[0.4em]" style={{ borderColor: brand }}>
                  name@company.com
                </p>
                <p className="mt-[0.25em] text-black/40">Used for sign-in only.</p>
              </div>
              <div className="flex flex-wrap gap-[0.4em] pt-[1.2em] text-[0.7em] font-medium">
                <span className="flex items-center gap-[0.35em] rounded-full bg-[#e9f8df] px-[0.7em] py-[0.2em] text-[#2f7a12]">
                  <span className="size-[0.55em] rounded-full bg-[#3f8f1c]" /> Live
                </span>
                <span className="rounded-full bg-[#fff1d9] px-[0.7em] py-[0.2em] text-[#94610a]">Reconnecting</span>
                <span className="rounded-full bg-black/[0.06] px-[0.7em] py-[0.2em] text-black/55">Offline</span>
              </div>
            </div>
          </div>

          <div className="mt-[0.9em] flex gap-[0.5em]">
            {[
              [brand, "primary"],
              ["#16181d", "ink"],
              ["#3f8f1c", "success"],
              ["#d99a1e", "warning"],
              ["#d64545", "error"],
              ["#eef0f4", "surface"],
            ].map(([c, n]) => (
              <span key={n} className="flex-1">
                <span className="block h-[1.6em] rounded-[0.35em] border border-black/[0.06]" style={{ background: c }} />
                <span className="mt-[0.2em] block font-mono text-[0.55em] text-black/50">{n}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-[0.8em] border-t border-black/[0.07] bg-[#fafbfc] px-[1.4em] py-[0.6em] text-[0.7em]">
          <p className="font-semibold">Controls</p>
          <div className="mt-[0.3em] grid grid-cols-3 gap-x-[1em] text-black/55">
            <p>
              variant <span className="font-mono text-black/80">contained</span>
            </p>
            <p>
              size <span className="font-mono text-black/80">medium</span>
            </p>
            <p>
              disabled <span className="font-mono text-black/80">false</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Lab project: chat with an AI agent over camera events, showing its tool calls. */
export function AgentScreen() {
  const bars = [
    ["CAM 12 · Riverside", 18],
    ["CAM 04 · Car park B", 11],
    ["CAM 21 · East fence", 7],
  ] as const;
  return (
    <div className="screen-ui flex bg-[#fbfbfa] text-[#16181d]" style={root(2.05)}>
      <aside className="w-[12em] shrink-0 border-r border-black/[0.07] bg-[#f2f2ef] px-[0.8em] pt-[1.6em] text-[0.8em]">
        <p className="flex items-center justify-center gap-[0.35em] rounded-[0.5em] border border-black/10 bg-white py-[0.4em] font-medium">
          <Ico name="plus" className="size-[1em]" /> New chat
        </p>
        <p className="mt-[1.1em] text-[0.8em] font-semibold text-black/40">Today</p>
        <p className="mt-[0.35em] rounded-[0.4em] bg-black/[0.07] px-[0.5em] py-[0.25em] font-medium">Alarms last night</p>
        <p className="mt-[0.2em] px-[0.5em] py-[0.25em] text-black/60">Offline devices</p>
        <p className="mt-[0.9em] text-[0.8em] font-semibold text-black/40">Yesterday</p>
        <p className="mt-[0.35em] px-[0.5em] py-[0.25em] text-black/60">Daily summary</p>
        <p className="px-[0.5em] py-[0.25em] text-black/60">Eval run</p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-[0.6em] border-b border-black/[0.07] px-[1.4em] pb-[0.55em] pt-[1.6em] text-[0.8em]">
          <span className="font-semibold">Alarms last night</span>
          <span className="rounded-full bg-black/[0.06] px-[0.6em] py-[0.1em] text-[0.85em] text-black/55">events agent · 3 tools</span>
        </div>

        <div className="flex-1 space-y-[0.8em] px-[1.6em] pt-[1em] text-[0.8em]">
          <p className="ml-auto w-fit max-w-[70%] rounded-[0.9em] rounded-br-[0.3em] bg-[#16181d] px-[0.9em] py-[0.5em] text-white">
            Which cameras alarmed most last night?
          </p>
          <div className="flex gap-[0.7em]">
            <span className="grid size-[1.8em] shrink-0 place-items-center rounded-full bg-[#c6f36c] text-[#16181d]">
              <Ico name="spark" className="size-[1.05em]" />
            </span>
            <div className="min-w-0 flex-1">
              {["search_events(type: alarm, from: 22:00, to: 06:00)", "get_devices(ids: [12, 4, 21])"].map((t) => (
                <p key={t} className="mb-[0.35em] flex w-fit items-center gap-[0.45em] rounded-[0.4em] border border-black/[0.08] bg-white px-[0.6em] py-[0.2em] font-mono text-[0.82em] text-black/60">
                  <Ico name="check" className="size-[1em] text-[#3f8f1c]" strokeWidth={2.6} /> {t}
                </p>
              ))}
              <p className="mt-[0.5em]">Three cameras raised most of the alarms between 22:00 and 06:00:</p>
              <div className="mt-[0.6em] space-y-[0.4em]">
                {bars.map(([n, v]) => (
                  <div key={n} className="flex items-center gap-[0.6em]">
                    <span className="w-[10em] shrink-0 text-[0.88em] text-black/65">{n}</span>
                    <span className="h-[0.8em] rounded-[0.2em] bg-[#16181d]" style={{ width: `${(v / 18) * 55}%` }} />
                    <span className="font-mono text-[0.85em] text-black/55">{v}</span>
                  </div>
                ))}
              </div>
              <p className="mt-[0.6em] text-black/70">Most were motion alarms after 01:00. Want a summary for the morning shift?</p>
              <p className="mt-[0.5em] flex gap-[0.4em] text-[0.8em]">
                <span className="rounded-full bg-black/[0.06] px-[0.6em] py-[0.1em] text-black/55">42 events</span>
                <span className="rounded-full bg-black/[0.06] px-[0.6em] py-[0.1em] text-black/55">audit log #a91f</span>
              </p>
            </div>
          </div>
        </div>

        <div className="px-[1.6em] pb-[1em] text-[0.8em]">
          <p className="flex items-center rounded-[0.8em] border border-black/10 bg-white px-[0.9em] py-[0.55em] text-black/40 shadow-sm">
            Ask about events…
            <span className="ml-auto grid size-[1.7em] place-items-center rounded-full bg-[#16181d] text-white">
              <Ico name="send" className="size-[1em]" />
            </span>
          </p>
          <p className="mt-[0.35em] text-right font-mono text-[0.75em] text-black/40">token budget 1.2k / 8k</p>
        </div>
      </div>
    </div>
  );
}
