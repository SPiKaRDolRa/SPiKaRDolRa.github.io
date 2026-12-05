// Small CSS-only camera tiles for the Method background mosaic and the closing line — no client footage.
// Tile states are a fixed pattern so server and client render the same thing.

type TileState = "live" | "retry" | "offline" | "low";

const PATTERN: TileState[] = [
  "live", "live", "low", "live", "offline", "live",
  "live", "retry", "live", "live", "low", "live",
  "low", "live", "live", "offline", "live", "retry",
  "live", "live", "live", "low", "live", "live",
];

// Each tile gets a faint "scene" so the wall doesn't read as empty boxes.
const SCENES = [
  "linear-gradient(160deg,#2b3a42,#151b1f 70%)",
  "linear-gradient(200deg,#3a3446,#17151d 70%)",
  "linear-gradient(140deg,#2f3b2d,#141a13 70%)",
  "linear-gradient(180deg,#3c3a32,#1a1814 70%)",
  "linear-gradient(120deg,#26333f,#10161c 70%)",
];

function Tile({ state, index, compact }: { state: TileState; index: number; compact?: boolean }) {
  const dot =
    state === "live" || state === "low"
      ? "bg-[#c6f36c]"
      : state === "retry"
        ? "bg-[#f2b84b] animate-blink"
        : "bg-[#6b6b66]";
  return (
    <div
      className={`relative aspect-video overflow-hidden rounded-[6px] ${state === "live" ? "tile-sweep" : ""}`}
      style={{
        background: state === "offline" ? "#141413" : SCENES[index % SCENES.length],
        ["--d" as string]: `${(index % 7) * 0.9}s`,
        opacity: state === "low" ? 0.7 : 1,
      }}
    >
      {!compact && (
        <>
          <span className={`absolute left-1.5 top-1.5 size-1.5 rounded-full ${dot}`} />
          {/* Labels only where tiles are wide enough to hold them. */}
          <span className="absolute bottom-1 left-1.5 hidden whitespace-nowrap font-mono text-[8px] tracking-wider text-white/45 sm:block">
            CAM {String(index + 1).padStart(2, "0")}
            {state === "low" ? " · SD" : ""}
          </span>
        </>
      )}
      {compact && <span className={`absolute left-1 top-1 size-1 rounded-full ${dot}`} />}
    </div>
  );
}

/** Background mosaic for the dark Method section: many tiny tiles, faded towards the text. */
export function VideoMosaic() {
  const cells = Array.from({ length: 96 }, (_, i) => PATTERN[(i * 7) % PATTERN.length]);
  return (
    <div
      aria-hidden
      className="grid grid-cols-12 gap-1 opacity-70"
      style={{ maskImage: "linear-gradient(90deg, transparent 0%, #000 45%)", WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 45%)" }}
    >
      {cells.map((s, i) => (
        <Tile key={i} state={s} index={i} compact />
      ))}
    </div>
  );
}

/** A single small tile used inline inside the closing statement. */
export function InlineTile() {
  return (
    <span aria-hidden className="relative mx-[0.15em] inline-block h-[0.72em] w-[1.25em] translate-y-[0.06em] overflow-hidden rounded-[0.12em] align-baseline">
      <span className="tile-sweep absolute inset-0" style={{ background: SCENES[0] }} />
      <span className="absolute left-[0.08em] top-[0.08em] size-[0.12em] rounded-full bg-[#c6f36c]" />
      {/* "md": the spec is a markdown file. Half the line's size, centred, lowercase even inside the uppercase line. */}
      <span className="absolute inset-0 flex translate-y-[0.03em] items-center justify-center font-mono text-[0.5em] font-semibold normal-case leading-none tracking-normal text-[#c6f36c]">
        md
      </span>
    </span>
  );
}
