import type { DiagramKind } from "@/content/site";
import { SCENE_BG } from "../devices/scenes";

// Tiny illustrated thumbnails for the Projects menu cards. Made-up content, like every screen on the site.

const WALL: ("live" | "retry" | "off")[] = ["live", "live", "retry", "live", "off", "live", "live", "live", "live"];

export function ProjectThumb({ kind, className = "" }: { kind: DiagramKind; className?: string }) {
  return (
    <span aria-hidden className={`thumb relative block overflow-hidden rounded-[10px] bg-[#0f1012] ${className}`}>
      {kind === "video-wall" ? (
        <span className="absolute inset-[9%] grid grid-cols-3 gap-[5%]">
          {WALL.map((s, i) => (
            <span
              key={i}
              className="relative rounded-[3px]"
              style={{ background: s === "off" ? "#18181a" : SCENE_BG[i % SCENE_BG.length] }}
            >
              <span
                className={`absolute left-[14%] top-[16%] size-[3px] rounded-full ${
                  s === "live" ? "bg-[#c6f36c]" : s === "retry" ? "animate-blink bg-[#f2b84b]" : "bg-white/25"
                }`}
              />
            </span>
          ))}
        </span>
      ) : (
        <span className="absolute inset-[11%] flex flex-col justify-between">
          <span className="ml-auto h-[16%] w-[58%] rounded-full bg-white/85" />
          <span className="flex items-center gap-[6%]">
            <span className="grid size-[13px] shrink-0 place-items-center rounded-full bg-[#c6f36c]">
              <span className="block h-[3px] w-[5px] -translate-y-px rotate-[-45deg] border-b-[1.5px] border-l-[1.5px] border-[#0d0d0c]" />
            </span>
            <span className="h-[14%] min-h-[6px] w-[62%] rounded-full border border-white/25" />
          </span>
          <span className="flex flex-col gap-[7%]">
            <span className="h-[5px] w-[86%] rounded-full bg-[#c6f36c]/85" />
            <span className="h-[5px] w-[54%] rounded-full bg-white/45" />
            <span className="h-[5px] w-[32%] rounded-full bg-white/25" />
          </span>
        </span>
      )}
    </span>
  );
}
