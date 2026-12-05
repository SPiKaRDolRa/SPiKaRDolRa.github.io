import type { ReactNode } from "react";
import type { DiagramKind } from "@/content/site";

// Architecture sketches for each project. No client names or screenshots — only the shape of the work.

type BoxProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  tone?: "plain" | "brand" | "accent" | "dashed";
  gradientId?: string;
};

function Box({ x, y, w, h, label, sub, tone = "plain", gradientId }: BoxProps) {
  const filled = tone === "brand" && gradientId;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={filled ? `url(#${gradientId})` : undefined}
        className={
          filled
            ? undefined
            : tone === "accent"
              ? "fill-surface stroke-brand-3"
              : tone === "dashed"
                ? "fill-surface stroke-muted"
                : "fill-surface stroke-line"
        }
        strokeWidth={filled ? undefined : 1.6}
        strokeDasharray={tone === "dashed" ? "5 4" : undefined}
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 2 : y + h / 2 + 4}
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="700"
        fill={filled ? "#fff" : undefined}
        className={filled ? undefined : "fill-ink"}
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          fontSize="9.5"
          fill={filled ? "#fff" : undefined}
          opacity={filled ? 0.9 : undefined}
          className={filled ? undefined : "fill-muted"}
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ d, id, dashed }: { d: string; id: string; dashed?: boolean }) {
  return (
    <path
      d={d}
      className="fill-none stroke-muted"
      strokeWidth="1.6"
      strokeDasharray={dashed ? "4 4" : undefined}
      markerEnd={`url(#${id}-arrow)`}
    />
  );
}

function Frame({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 360 230" role="img" aria-label={label} className="h-auto w-full" style={{ fontFamily: "inherit" }}>
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="fill-muted" />
        </marker>
        <linearGradient id={`${id}-brand`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--brand)" }} />
          <stop offset="1" style={{ stopColor: "var(--brand-2)" }} />
        </linearGradient>
      </defs>
      {children}
    </svg>
  );
}

function MobileDiagram({ label }: { label: string }) {
  const id = "dg-mobile";
  const layers = [
    { label: "Screens", tone: "plain" as const },
    { label: "Session-scoped state", sub: "no data leaks between users", tone: "accent" as const },
    { label: "Riverpod providers", tone: "plain" as const },
    { label: "One shared API client", sub: "typed JSON models", tone: "brand" as const },
  ];
  return (
    <Frame id={id} label={label}>
      <rect x="22" y="22" width="92" height="186" rx="18" className="fill-ink" />
      <rect x="29" y="34" width="78" height="164" rx="12" className="fill-surface" />
      {[50, 78, 106, 134, 162].map((y) => (
        <rect key={y} x="37" y={y} width="62" height="18" rx="6" className="fill-surface-2" />
      ))}
      <Arrow d="M118 40 L144 40" id={id} />
      {layers.map((l, i) => (
        <g key={l.label}>
          <Box x={148} y={18 + i * 46} w={192} h={36} label={l.label} sub={l.sub} tone={l.tone} gradientId={`${id}-brand`} />
          {i < layers.length - 1 && <Arrow d={`M244 ${54 + i * 46} L244 ${62 + i * 46}`} id={id} />}
        </g>
      ))}
      <text x="244" y="222" textAnchor="middle" fontSize="10" className="fill-muted">
        Go backend
      </text>
    </Frame>
  );
}

function DesignSystemDiagram({ label }: { label: string }) {
  const id = "dg-ds";
  return (
    <Frame id={id} label={label}>
      <Box x={110} y={12} w={140} h={38} label="Design tokens" sub="one source" tone="brand" gradientId={`${id}-brand`} />
      <Arrow d="M150 50 L105 80" id={id} />
      <Arrow d="M210 50 L255 80" id={id} />
      <Box x={30} y={82} w={130} h={36} label="CSS variables" />
      <Box x={200} y={82} w={130} h={36} label="MUI theme" />
      <Arrow d="M95 118 L150 150" id={id} />
      <Arrow d="M265 118 L210 150" id={id} />
      <Box x={92} y={152} w={176} h={44} label="UI components" sub="documented in Storybook" />
      <Box x={290} y={160} w={62} h={30} label="App code" tone="dashed" />
      <Arrow d="M290 175 L272 175" id={id} dashed />
      <g className="stroke-brand-3" strokeWidth="2.4" strokeLinecap="round">
        <path d="M276 166 L286 176 M286 166 L276 176" transform="translate(-1 -6)" />
      </g>
      <text x="321" y="208" textAnchor="middle" fontSize="9.5" className="fill-brand-3" fontWeight="700">
        blocked by CI test
      </text>
    </Frame>
  );
}

function LineDiagram({ label }: { label: string }) {
  const id = "dg-line";
  return (
    <Frame id={id} label={label}>
      <circle cx="38" cy="92" r="13" className="fill-brand-3" />
      <path d="M16 140 C16 116, 60 116, 60 140 Z" className="fill-brand-3" />
      <text x="38" y="160" textAnchor="middle" fontSize="10.5" className="fill-muted">
        Citizen
      </text>
      <Arrow d="M66 112 L92 112" id={id} />
      <rect x="96" y="54" width="118" height="118" rx="16" fill="#06c755" />
      <text x="155" y="80" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
        LINE
      </text>
      {["Rich Menu", "LIFF app", "Flex Message"].map((t, i) => (
        <g key={t}>
          <rect x="108" y={92 + i * 25} width="94" height="19" rx="9.5" fill="#fff" opacity="0.92" />
          <text x="155" y={105 + i * 25} textAnchor="middle" fontSize="10" fontWeight="700" fill="#047a35">
            {t}
          </text>
        </g>
      ))}
      <Arrow d="M216 84 L246 64" id={id} />
      <Box x={248} y={36} w={102} h={42} label="Case API" sub="next phase" tone="dashed" />
      <Box x={248} y={142} w={102} h={42} label="Notifications" sub="next phase" tone="dashed" />
      <Arrow d="M299 78 L299 140" id={id} dashed />
      <Arrow d="M246 163 L218 150" id={id} dashed />
      <text x="180" y="208" textAnchor="middle" fontSize="10" className="fill-muted">
        8-screen prototype + PWA delivered
      </text>
    </Frame>
  );
}

function AgentDiagram({ label }: { label: string }) {
  const id = "dg-agent";
  return (
    <Frame id={id} label={label}>
      <rect x="12" y="10" width="236" height="38" rx="14" className="fill-surface-2" />
      <path d="M40 48 L34 60 L54 48 Z" className="fill-surface-2" />
      <text x="130" y="34" textAnchor="middle" fontSize="11" className="fill-ink">
        “Which cameras alarmed most last night?”
      </text>
      <Arrow d="M130 50 L170 86" id={id} />
      <Box x={130} y={88} w={110} h={44} label="AI agent" sub="Go · tool calling" tone="brand" gradientId={`${id}-brand`} />
      {/* database */}
      <g>
        <ellipse cx="62" cy="150" rx="44" ry="10" className="fill-surface stroke-line" strokeWidth="1.6" />
        <path d="M18 150 V188 A44 10 0 0 0 106 188 V150" className="fill-surface stroke-line" strokeWidth="1.6" />
        <ellipse cx="62" cy="150" rx="44" ry="10" className="fill-surface-2 stroke-line" strokeWidth="1.6" />
        <text x="62" y="176" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-ink">
          Events
        </text>
        <text x="62" y="190" textAnchor="middle" fontSize="9.5" className="fill-muted">
          PostgreSQL + pgvector
        </text>
      </g>
      <Arrow d="M130 122 L100 146" id={id} />
      <Arrow d="M240 110 L268 110" id={id} />
      <Box x={270} y={90} w={82} h={40} label="VMS API" sub="mock" tone="dashed" />
      <Arrow d="M200 132 L236 160" id={id} />
      <Box x={222} y={162} w={130} h={40} label="Evals + audit log" sub="Python" tone="accent" />
    </Frame>
  );
}

function VideoWallDiagram({ label }: { label: string }) {
  const id = "dg-wall";
  const states = ["live", "live", "low", "live", "retry", "live", "offline", "low", "live"] as const;
  return (
    <Frame id={id} label={label}>
      <rect x="14" y="14" width="214" height="200" rx="16" className="fill-surface stroke-line" strokeWidth="1.6" />
      {states.map((s, i) => {
        const x = 26 + (i % 3) * 66;
        const y = 26 + Math.floor(i / 3) * 62;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width="58"
              height="54"
              rx="9"
              fill={s === "offline" ? undefined : `url(#${id}-brand)`}
              className={s === "offline" ? "fill-surface-2" : undefined}
              opacity={s === "low" ? 0.55 : 0.9}
            />
            <circle
              cx={x + 10}
              cy={y + 10}
              r="4"
              className={s === "retry" ? "fill-amber animate-blink" : s === "offline" ? "fill-muted" : "fill-live"}
            />
            {s === "low" && (
              <text x={x + 29} y={y + 34} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
                SD
              </text>
            )}
          </g>
        );
      })}
      {[
        { y: 30, cls: "fill-live", t: "Live · capped" },
        { y: 58, cls: "fill-amber", t: "Reconnect queue" },
        { y: 86, cls: "fill-muted", t: "Offline tile" },
      ].map((l) => (
        <g key={l.t}>
          <circle cx="248" cy={l.y} r="5" className={l.cls} />
          <text x="260" y={l.y + 4} fontSize="10.5" className="fill-ink">
            {l.t}
          </text>
        </g>
      ))}
      <text x="244" y="124" fontSize="10.5" className="fill-ink">
        <tspan fontWeight="800">SD</tspan> low-res for small tiles
      </text>
      <g>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={250 + i * 8} y={150 - i * 8} width="70" height="40" rx="8" className="fill-surface stroke-line" strokeWidth="1.4" />
        ))}
        <text x="301" y="160" textAnchor="middle" fontSize="10" className="fill-muted">
          clean teardown
        </text>
      </g>
    </Frame>
  );
}

type DayworkApp = "job-board" | "employer" | "hr-admin";

/** The Daywork platform as one picture; the card's own product is outlined in green. */
function DayworkDiagram({ label, focus }: { label: string; focus: DayworkApp }) {
  const id = `dg-daywork-${focus}`;
  const apps: { key: DayworkApp; x: number; label: string; sub: string }[] = [
    { key: "job-board", x: 8, label: "Job board", sub: "daywork.co" },
    { key: "employer", x: 124, label: "Jobpost", sub: "for employers" },
    { key: "hr-admin", x: 240, label: "Admin console", sub: "Daywork team" },
  ];
  return (
    <Frame id={id} label={label}>
      {apps.map((a) => (
        <Box key={a.key} x={a.x} y={8} w={112} h={42} label={a.label} sub={a.sub} tone={a.key === focus ? "accent" : "plain"} />
      ))}
      <Arrow d="M64 50 L92 98" id={id} />
      <Arrow d="M180 50 L162 98" id={id} />
      <Arrow d="M276 50 L212 100" id={id} />
      <Arrow d="M302 50 L298 98" id={id} />
      <Box x={40} y={100} w={170} h={42} label="Go API + PostgreSQL" sub="backend team" tone="brand" gradientId={`${id}-brand`} />
      <Box x={228} y={100} w={124} h={42} label="Firebase RTDB" sub="real-time chat" tone={focus === "hr-admin" ? "accent" : "plain"} />
      <Box x={40} y={172} w={170} h={38} label="Cloud Run + Cloudflare" sub="hosting for the web apps" tone="dashed" />
      <Box x={228} y={172} w={124} h={38} label="Worker app" sub="Flutter · another team" tone="dashed" />
      <Arrow d="M290 172 L290 146" id={id} />
      <Arrow d="M228 184 L208 146" id={id} dashed />
      <text x="180" y="226" textAnchor="middle" fontSize="9.5" className="fill-muted">
        Nuxt + TypeScript web apps · one shared Vue component library
      </text>
    </Frame>
  );
}

export function ProjectDiagram({ kind, label }: { kind: DiagramKind; label: string }) {
  switch (kind) {
    case "mobile":
      return <MobileDiagram label={label} />;
    case "design-system":
      return <DesignSystemDiagram label={label} />;
    case "line":
      return <LineDiagram label={label} />;
    case "agent":
      return <AgentDiagram label={label} />;
    case "video-wall":
      return <VideoWallDiagram label={label} />;
    case "job-board":
    case "employer":
    case "hr-admin":
      return <DayworkDiagram label={label} focus={kind} />;
  }
}
