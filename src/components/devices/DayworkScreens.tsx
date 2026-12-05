import type { CSSProperties } from "react";
import { Ico } from "./scenes";

// Simulated screens for the Daywork products (job board, employer app, admin console).
// Illustrations only: made-up jobs, places, people and times — not screenshots, no real data.

const root = (size: number): CSSProperties => ({ fontSize: `${size}cqw` });
const ACCENT = "#ff6b35";
const INK = "#15161a";

function Wordmark({ invert }: { invert?: boolean }) {
  return (
    <span className={`flex items-center gap-[0.35em] font-bold tracking-tight ${invert ? "text-white" : ""}`}>
      <span className="grid size-[1.35em] place-items-center rounded-[0.4em] text-[0.85em] text-white" style={{ background: ACCENT }}>
        d
      </span>
      daywork
    </span>
  );
}

const JOBS = [
  { t: "Barista", at: "Riverside Café", pay: "฿480 / day", where: "Sathorn", when: "Sat–Sun", spots: "4 spots left", c: "#f5d0b9" },
  { t: "Event staff", at: "Expo Hall B", pay: "฿650 / day", where: "Bang Na", when: "12 Dec", spots: "12 spots left", c: "#c9d8f5" },
  { t: "Store assistant", at: "City Mart", pay: "฿60 / hr", where: "Ari", when: "Evenings", spots: "2 spots left", c: "#d4ecc6" },
  { t: "Warehouse picker", at: "North Depot", pay: "฿520 / day", where: "Lat Krabang", when: "Mon–Fri", spots: "8 spots left", c: "#eed9f2" },
  { t: "Promoter", at: "Mall pop-up", pay: "฿700 / day", where: "Siam", when: "This week", spots: "5 spots left", c: "#f6e3b4" },
  { t: "Kitchen helper", at: "Noodle Bar", pay: "฿55 / hr", where: "Thonglor", when: "Lunch shifts", spots: "3 spots left", c: "#cfe9ea" },
];

function JobCard({ job }: { job: (typeof JOBS)[number] }) {
  return (
    <div className="flex flex-col rounded-[0.8em] border border-black/[0.08] bg-white p-[0.8em] shadow-[0_0.15em_0.6em_rgba(0,0,0,0.04)]">
      <div className="flex items-center gap-[0.55em]">
        <span className="grid size-[2em] shrink-0 place-items-center rounded-[0.5em]" style={{ background: job.c }}>
          <Ico name="briefcase" className="size-[1em] text-black/60" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[0.82em] font-semibold leading-tight">{job.t}</p>
          <p className="truncate text-[0.66em] text-black/50">{job.at}</p>
        </div>
      </div>
      <p className="mt-[0.6em] flex items-baseline justify-between gap-[0.5em]">
        <span className="text-[0.8em] font-bold" style={{ color: ACCENT }}>
          {job.pay}
        </span>
        <span className="text-[0.6em] text-black/45">{job.spots}</span>
      </p>
      <div className="mt-auto flex flex-wrap gap-[0.3em] pt-[0.5em] text-[0.6em] text-black/60">
        <span className="flex items-center gap-[0.25em] rounded-full bg-black/[0.05] px-[0.6em] py-[0.15em]">
          <Ico name="map" className="size-[1em]" />
          {job.where}
        </span>
        <span className="flex items-center gap-[0.25em] rounded-full bg-black/[0.05] px-[0.6em] py-[0.15em]">
          <Ico name="calendar" className="size-[1em]" />
          {job.when}
        </span>
      </div>
    </div>
  );
}

/** daywork.co on a laptop: SEO landing hero with job search, then the latest part-time jobs. */
export function JobBoardScreen() {
  return (
    <div className="screen-ui flex flex-col bg-[#fbfaf8]" style={{ ...root(1.5), color: INK }}>
      <div className="flex items-center gap-[1.4em] px-[2em] pb-[0.8em] pt-[1.5em] text-[0.8em]">
        <Wordmark />
        <span className="ml-[1em] text-black/70">Find jobs</span>
        <span className="text-black/50">Categories</span>
        <span className="text-black/50">Articles</span>
        <span className="ml-auto rounded-full border border-black/15 px-[0.9em] py-[0.3em]">Sign in</span>
        <span className="rounded-full px-[0.9em] py-[0.3em] font-semibold text-white" style={{ background: INK }}>
          For employers
        </span>
      </div>

      <div className="mx-[2em] rounded-[1.1em] px-[2em] py-[1.5em]" style={{ background: "#fff1e9" }}>
        <p className="text-[0.66em] font-bold uppercase tracking-[0.12em]" style={{ color: ACCENT }}>
          Part-time jobs
        </p>
        <p className="mt-[0.35em] text-[1.85em] font-bold leading-[1.08] tracking-tight">
          Find part-time work
          <br />
          that fits your week.
        </p>
        <div className="mt-[1em] flex items-center gap-[0.6em] rounded-full bg-white p-[0.35em] pl-[1em] text-[0.78em] shadow-[0_0.2em_0.8em_rgba(0,0,0,0.06)]">
          <Ico name="search" className="size-[1.1em] text-black/40" />
          <span className="text-black/45">Barista, event staff…</span>
          <span className="h-[1.2em] w-px bg-black/10" />
          <Ico name="map" className="size-[1.1em] text-black/40" />
          <span>Bangkok</span>
          <span className="ml-auto rounded-full px-[1.2em] py-[0.4em] font-semibold text-white" style={{ background: ACCENT }}>
            Search
          </span>
        </div>
        <div className="mt-[0.8em] flex gap-[0.4em] text-[0.66em]">
          {["Café", "Retail", "Events", "Warehouse", "Delivery", "Office"].map((t, i) => (
            <span key={t} className={`rounded-full px-[0.8em] py-[0.25em] ${i === 0 ? "bg-white font-semibold" : "bg-white/60 text-black/60"}`}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-baseline justify-between px-[2em] pt-[1.1em] text-[0.8em]">
        <p className="font-semibold">Latest jobs</p>
        <p className="text-black/45">See all →</p>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-3 gap-[0.7em] px-[2em] pb-[1.2em] pt-[0.6em]">
        {JOBS.map((j) => (
          <JobCard key={j.t} job={j} />
        ))}
      </div>
    </div>
  );
}

/** The same job board on a phone: search, filters and a job to apply for. */
export function JobBoardPhoneScreen() {
  return (
    <div className="screen-ui bg-[#fbfaf8]" style={{ ...root(4), color: INK }}>
      <div className="px-[1em] pt-[3.9em]">
        <div className="flex items-center justify-between text-[0.95em]">
          <Wordmark />
          <Ico name="menu" className="size-[1.2em] text-black/70" />
        </div>
        <div className="mt-[0.8em] flex items-center gap-[0.45em] rounded-full border border-black/10 bg-white px-[0.8em] py-[0.5em] text-[0.7em] text-black/45">
          <Ico name="search" className="size-[1.1em]" /> Search part-time jobs
        </div>
        <div className="mt-[0.6em] flex gap-[0.35em] text-[0.6em]">
          {["Near me", "Weekend", "Daily pay"].map((t, i) => (
            <span
              key={t}
              className={`rounded-full px-[0.75em] py-[0.25em] ${i === 0 ? "font-semibold text-white" : "bg-black/[0.05] text-black/60"}`}
              style={i === 0 ? { background: ACCENT } : undefined}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-[0.8em] space-y-[0.55em] px-[1em] text-[1.15em]">
        {JOBS.slice(0, 4).map((j) => (
          <JobCard key={j.t} job={j} />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#fbfaf8] via-[#fbfaf8] to-transparent px-[1em] pb-[2.2em] pt-[1.6em]">
        <p className="rounded-full py-[0.6em] text-center text-[0.78em] font-semibold text-white" style={{ background: INK }}>
          Apply in one tap
        </p>
      </div>
    </div>
  );
}

const POSTS = [
  { t: "Barista — weekend shifts", st: "Live", n: 18, d: "Sat 14 Dec", c: "#1f9d55" },
  { t: "Event staff — year-end expo", st: "Live", n: 42, d: "12–13 Dec", c: "#1f9d55" },
  { t: "Store assistant — evenings", st: "Reviewing", n: 9, d: "From 16 Dec", c: "#d97706" },
  { t: "Warehouse picker", st: "Draft", n: 0, d: "—", c: "#8a8a8a" },
  { t: "Promoter — mall pop-up", st: "Closed", n: 27, d: "1–3 Dec", c: "#8a8a8a" },
  { t: "Kitchen helper — lunch", st: "Live", n: 11, d: "Mon–Fri", c: "#1f9d55" },
  { t: "Cashier — night shift", st: "Reviewing", n: 6, d: "From 18 Dec", c: "#d97706" },
  { t: "Delivery rider", st: "Closed", n: 15, d: "25–30 Nov", c: "#8a8a8a" },
];

/** daywork.co/jobpost on a laptop: an employer's job posts, with the "new post" form open. */
export function JobpostScreen() {
  return (
    <div className="screen-ui flex bg-[#f6f6f4]" style={{ ...root(2), color: INK }}>
      <aside className="flex w-[12em] shrink-0 flex-col gap-[0.25em] bg-white px-[0.9em] pt-[1.6em] text-[0.8em]">
        <Wordmark />
        <p className="mb-[0.6em] mt-[0.2em] text-[0.75em] text-black/45">Jobpost · for employers</p>
        {[
          ["briefcase", "Job posts", true],
          ["users", "Applicants", false],
          ["calendar", "Shifts", false],
          ["home", "Company", false],
        ].map(([icon, label, on]) => (
          <span
            key={label as string}
            className={`flex items-center gap-[0.5em] rounded-[0.5em] px-[0.6em] py-[0.4em] ${on ? "bg-black/[0.06] font-semibold" : "text-black/55"}`}
          >
            <Ico name={icon as string} className="size-[1.1em]" />
            {label}
          </span>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col px-[1.4em] pt-[1.6em]">
        <div className="flex items-center">
          <p className="text-[1.15em] font-bold tracking-tight">Job posts</p>
          <span className="ml-auto flex items-center gap-[0.35em] rounded-full px-[0.9em] py-[0.35em] text-[0.72em] font-semibold text-white" style={{ background: ACCENT }}>
            <Ico name="plus" className="size-[1em]" /> New job post
          </span>
        </div>
        <div className="mt-[0.5em] flex gap-[0.4em] text-[0.62em]">
          {["All 8", "Live 3", "Drafts 1", "Closed 2"].map((t, i) => (
            <span key={t} className={`rounded-full px-[0.75em] py-[0.2em] ${i === 0 ? "bg-black text-white" : "bg-white text-black/55"}`}>
              {t}
            </span>
          ))}
        </div>
        <div className="mt-[0.8em] overflow-hidden rounded-[0.8em] border border-black/[0.07] bg-white text-[0.68em]">
          <div className="grid grid-cols-[1fr_5.5em_5em_6.5em] gap-[0.6em] border-b border-black/[0.06] px-[1em] py-[0.55em] text-black/45">
            <span>Job</span>
            <span>Status</span>
            <span>Applicants</span>
            <span>Dates</span>
          </div>
          {POSTS.map((p) => (
            <div key={p.t} className="grid grid-cols-[1fr_5.5em_5em_6.5em] items-center gap-[0.6em] border-b border-black/[0.04] px-[1em] py-[0.62em] last:border-0">
              <span className="truncate font-medium">{p.t}</span>
              <span className="flex items-center gap-[0.35em]" style={{ color: p.c }}>
                <span className="size-[0.5em] rounded-full" style={{ background: p.c }} />
                {p.st}
              </span>
              <span className="text-black/70">{p.n}</span>
              <span className="text-black/55">{p.d}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex w-[15em] shrink-0 flex-col border-l border-black/[0.06] bg-white px-[1.1em] pt-[1.6em] text-[0.72em]">
        <p className="text-[1.15em] font-bold tracking-tight">New job post</p>
        {[
          ["Job title", "Event staff — product launch"],
          ["Pay", "฿650 per day"],
          ["Shift", "20 Dec · 09:00–18:00"],
          ["Location", "Expo Hall B, Bang Na"],
        ].map(([k, v]) => (
          <div key={k} className="mt-[0.75em]">
            <p className="text-black/45">{k}</p>
            <p className="mt-[0.25em] rounded-[0.5em] border border-black/10 px-[0.7em] py-[0.45em]">{v}</p>
          </div>
        ))}
        <p className="mt-[0.75em] text-black/45">People needed</p>
        <div className="mt-[0.25em] flex items-center gap-[0.5em]">
          <span className="grid size-[1.8em] place-items-center rounded-[0.5em] border border-black/10">−</span>
          <span className="font-semibold">6</span>
          <span className="grid size-[1.8em] place-items-center rounded-[0.5em] border border-black/10">+</span>
        </div>
        <div className="mt-auto flex gap-[0.5em] pb-[1.2em] pt-[0.8em]">
          <span className="flex-1 rounded-full border border-black/15 py-[0.5em] text-center">Save draft</span>
          <span className="flex-1 rounded-full py-[0.5em] text-center font-semibold text-white" style={{ background: ACCENT }}>
            Publish
          </span>
        </div>
      </div>
    </div>
  );
}

const SHIFTS = [
  { who: "Ploy S.", at: "Riverside Café", inT: "08:56", outT: "17:02", h: "8h 06m", st: "On time", c: "#1f9d55" },
  { who: "Nat K.", at: "Expo Hall B", inT: "09:14", outT: "18:01", h: "8h 47m", st: "Late in", c: "#d97706" },
  { who: "Arm T.", at: "City Mart", inT: "16:58", outT: "—", h: "Working", st: "Clocked in", c: "#2563eb" },
  { who: "Mew P.", at: "North Depot", inT: "07:59", outT: "—", h: "—", st: "No clock-out", c: "#dc2626" },
  { who: "Bank W.", at: "Noodle Bar", inT: "10:57", outT: "15:03", h: "4h 06m", st: "On time", c: "#1f9d55" },
  { who: "Fern J.", at: "Mall pop-up", inT: "—", outT: "—", h: "—", st: "Upcoming", c: "#8a8a8a" },
];

const SHIFT_BLOCKS = [
  { t: "09–17", at: "Café", c: "#ffd9c9" },
  { t: "10–19", at: "Expo", c: "#d6e4fb" },
  { t: "17–22", at: "Mart", c: "#d9f0dd" },
  { t: "08–16", at: "Depot", c: "#f3e5c3" },
  { t: "11–15", at: "Noodle", c: "#e9dcf5" },
];

/** Internal admin console on a monitor: today's attendance, the week's schedule and a live chat with a worker. */
export function AdminConsoleScreen() {
  return (
    <div className="screen-ui flex bg-[#f4f4f2]" style={{ ...root(1.6), color: INK }}>
      <aside className="flex w-[11em] shrink-0 flex-col gap-[0.2em] px-[0.8em] pt-[1.2em] text-[0.82em] text-white" style={{ background: INK }}>
        <Wordmark invert />
        <p className="mb-[0.7em] mt-[0.15em] text-[0.72em] text-white/45">Admin console</p>
        {[
          ["grid", "Overview", false],
          ["clock", "Attendance", true],
          ["calendar", "Schedules", false],
          ["users", "Workers", false],
          ["briefcase", "Employers", false],
          ["chat", "Chat", false],
        ].map(([icon, label, on]) => (
          <span
            key={label as string}
            className={`flex items-center gap-[0.55em] rounded-[0.5em] px-[0.6em] py-[0.42em] ${on ? "bg-white/[0.12] font-semibold" : "text-white/60"}`}
          >
            <Ico name={icon as string} className="size-[1.1em]" />
            {label}
            {label === "Chat" && (
              <span className="ml-auto rounded-full px-[0.45em] text-[0.75em] font-bold" style={{ background: ACCENT }}>
                3
              </span>
            )}
          </span>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col px-[1.3em] pt-[1.2em]">
        <div className="flex items-end">
          <div>
            <p className="text-[0.7em] text-black/45">Thursday, 12 Dec</p>
            <p className="text-[1.2em] font-bold tracking-tight">Attendance</p>
          </div>
          <div className="ml-auto flex gap-[0.5em] text-[0.68em]">
            {[
              ["On shift", "24", "#2563eb"],
              ["Late", "3", "#d97706"],
              ["Missing", "1", "#dc2626"],
            ].map(([k, v, c]) => (
              <span key={k} className="rounded-[0.6em] bg-white px-[0.8em] py-[0.35em]">
                <span className="text-black/45">{k} </span>
                <span className="font-bold" style={{ color: c }}>
                  {v}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-[0.7em] overflow-hidden rounded-[0.8em] border border-black/[0.06] bg-white text-[0.66em]">
          <div className="grid grid-cols-[1.2fr_1.2fr_3.5em_3.5em_4.2em_7em] gap-[0.5em] border-b border-black/[0.06] px-[1em] py-[0.5em] text-black/45">
            <span>Worker</span>
            <span>Workplace</span>
            <span>In</span>
            <span>Out</span>
            <span>Hours</span>
            <span>Status</span>
          </div>
          {SHIFTS.map((s) => (
            <div key={s.who} className="grid grid-cols-[1.2fr_1.2fr_3.5em_3.5em_4.2em_7em] items-center gap-[0.5em] border-b border-black/[0.04] px-[1em] py-[0.5em] last:border-0">
              <span className="flex items-center gap-[0.45em] font-medium">
                <span className="grid size-[1.6em] place-items-center rounded-full bg-black/[0.07] text-[0.85em]">{s.who[0]}</span>
                {s.who}
              </span>
              <span className="truncate text-black/60">{s.at}</span>
              <span className="font-mono">{s.inT}</span>
              <span className="font-mono">{s.outT}</span>
              <span className="text-black/70">{s.h}</span>
              <span className="w-fit whitespace-nowrap rounded-full px-[0.6em] py-[0.1em] font-semibold" style={{ color: s.c, background: `${s.c}1a` }}>
                {s.st}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-[0.9em] text-[0.78em] font-semibold">This week</p>
        <div className="mt-[0.4em] grid min-h-0 flex-1 grid-cols-7 gap-[0.35em] pb-[1em] text-[0.6em]">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
            <div key={d} className={`flex flex-col gap-[0.3em] rounded-[0.6em] p-[0.45em] ${i === 3 ? "bg-white ring-1 ring-black/10" : "bg-white/60"}`}>
              <span className={i === 3 ? "font-bold" : "text-black/50"}>{d}</span>
              {Array.from({ length: [4, 3, 4, 5, 4, 5, 3][i] }, (_, k) => {
                const shift = SHIFT_BLOCKS[(i * 2 + k) % SHIFT_BLOCKS.length];
                return (
                  <span key={k} className="truncate rounded-[0.35em] px-[0.4em] py-[0.25em] text-black/65" style={{ background: shift.c }}>
                    <span className="font-semibold text-black/80">{shift.t}</span> {shift.at}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="flex w-[15em] shrink-0 flex-col border-l border-black/[0.06] bg-white pt-[1.2em] text-[0.7em]">
        <div className="flex items-center gap-[0.55em] border-b border-black/[0.06] px-[1em] pb-[0.8em]">
          <span className="grid size-[2em] place-items-center rounded-full bg-black/[0.07] font-semibold">M</span>
          <div>
            <p className="font-semibold">Mew P.</p>
            <p className="flex items-center gap-[0.3em] text-[0.85em] text-black/45">
              <span className="size-[0.5em] rounded-full bg-[#1f9d55]" /> Online · North Depot
            </p>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-[0.5em] overflow-hidden px-[1em] pb-[0.7em]">
          <p className="self-center rounded-full bg-black/[0.04] px-[0.8em] py-[0.15em] text-[0.85em] text-black/45">Yesterday</p>
          <p className="max-w-[85%] self-end rounded-[0.9em] rounded-br-[0.25em] px-[0.8em] py-[0.45em] text-white" style={{ background: ACCENT }}>
            Your shift at North Depot starts 08:00 tomorrow. Please clock in when you arrive.
          </p>
          <p className="max-w-[85%] self-start rounded-[0.9em] rounded-bl-[0.25em] bg-black/[0.05] px-[0.8em] py-[0.45em]">Got it, see you there.</p>
          <p className="self-center text-[0.85em] text-black/40">Clocked in · 07:59</p>
          <p className="self-center rounded-full bg-black/[0.04] px-[0.8em] py-[0.15em] text-[0.85em] text-black/45">Today</p>
          <p className="max-w-[85%] self-start rounded-[0.9em] rounded-bl-[0.25em] bg-black/[0.05] px-[0.8em] py-[0.45em]">
            Hi, I forgot to clock out. I left at 16:00.
          </p>
          <p className="max-w-[85%] self-end rounded-[0.9em] rounded-br-[0.25em] px-[0.8em] py-[0.45em] text-white" style={{ background: ACCENT }}>
            Thanks, Mew. I&apos;ve sent it to the site manager to confirm.
          </p>
          <p className="max-w-[85%] self-start rounded-[0.9em] rounded-bl-[0.25em] bg-black/[0.05] px-[0.8em] py-[0.45em]">Great, thank you!</p>
          <p className="self-start pl-[0.3em] text-[0.85em] text-black/40">typing…</p>
        </div>
        <div className="mx-[0.8em] mb-[1em] flex items-center gap-[0.5em] rounded-full border border-black/10 px-[0.9em] py-[0.45em] text-black/40">
          Write a message
          <span className="ml-auto grid size-[1.7em] place-items-center rounded-full text-white" style={{ background: ACCENT }}>
            <Ico name="send" className="size-[0.95em]" />
          </span>
        </div>
      </div>
    </div>
  );
}
