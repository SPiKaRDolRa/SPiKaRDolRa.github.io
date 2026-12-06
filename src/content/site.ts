// All page copy, in both languages. Facts come from the approved CV
// (Personal-Port/cv/cv-en.html and cv-th.html): no client names, no internal
// codes, no phone number. Edit the CV first, then mirror the change here.

export type Lang = "en" | "th";

export type DiagramKind = "mobile" | "design-system" | "line" | "agent" | "video-wall" | "job-board" | "employer" | "hr-admin";

export type Project = {
  id: string;
  diagram: DiagramKind;
  status: "shipped" | "in-progress";
  title: string;
  role: string;
  /** Headline result shown big on the card; omitted for work in progress. */
  metric?: string;
  metricLabel?: string;
  summary: string;
  points: string[];
  tags: string[];
  /** Spans both columns of the work grid. */
  featured?: boolean;
  /** A public site to visit (shown instead of a metric). */
  link?: { href: string; label: string };
  /** Short label when there is no metric or link, e.g. "Internal tool". */
  badge?: string;
};

export type Job = {
  role: string;
  org: string;
  mode: string;
  period: string;
  /** One plain line on what the work was, shown under the company. */
  summary: string;
  /** Use `points` for one list, or `groups` when the job spans several projects. */
  points?: string[];
  groups?: { title: string; points: string[] }[];
};

export type WayToWork = {
  label: string;
  title: string;
  body: string;
  points: string[];
  note: string;
  cta: "email" | "cv";
  ctaLabel: string;
};

export type SiteContent = {
  /** Search results and link previews. `imageAlt` describes the hero screenshot used as the cover image. */
  meta: { title: string; description: string; imageAlt: string };
  nav: {
    work: string;
    projects: string;
    method: string;
    ways: string;
    experience: string;
    contact: string;
    menu: string;
    close: string;
  };
  /** Lab demos: the Projects menu and their pages under /projects/<slug>/. */
  labs: {
    label: string;
    intro: string;
    asideTitle: string;
    status: string;
    pageEyebrow: string;
    comingSoonBody: string;
    /** Alt text for a project page's cover image; "{title}" is replaced with the project title. */
    coverAlt: string;
    plannedLabel: string;
    back: string;
    allWork: string;
    openDemo: string;
    viewCode: string;
    /** One short line per project id, for the menu cards. */
    blurbs: Record<string, string>;
  };
  ui: {
    skipToContent: string;
    switchLanguage: string;
    switchLanguageLabel: string;
    themeToggle: string;
    statusInProgress: string;
    details: string;
    scroll: string;
    architecture: string;
    illustration: string;
    backToTop: string;
    /** Under a live-site link: the site may have moved on since the work was done. */
    liveSiteNote: string;
  };
  hero: {
    name: string;
    eyebrow: string;
    title: string;
    lead: string;
    availability: string;
    ctaCv: string;
    ctaEmail: string;
    ctaLinkedIn: string;
    visualLabel: string;
  };
  intro: { heading: string; label: string; body: string; linkMethod: string; linkExperience: string };
  stack: string[];
  work: { title: string; note: string; projects: Project[] };
  method: { label: string; statement: string; body: string; steps: { title: string; body: string }[] };
  ways: { label: string; title: string; intro: string; cards: WayToWork[] };
  experience: { title: string; jobs: Job[]; educationLabel: string; education: string };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  closing: { before: string; after: string };
  footer: {
    title: string;
    sub: string;
    contactLabel: string;
    cvLabel: string;
    siteLabel: string;
    cvEn: string;
    cvTh: string;
    basedLabel: string;
    basedValue: string;
    localTime: string;
  };
  email: string;
};

const EMAIL = "thanaphant.dev@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/thanaphant-phetcharat";
export const CV_EN = "/cv/Thanaphant-Phetcharat-CV-EN.pdf";
export const CV_TH = "/cv/Thanaphant-Phetcharat-CV-TH.pdf";
export const SITE_URL = "https://spikardolra.github.io";

const stack = ["Go", "Node.js", "TypeScript", "React", "Next.js", "Vue", "Nuxt", "Flutter", "PostgreSQL", "Redis", "gRPC", "NATS", "Docker", "Kubernetes", "WebRTC", "Claude Code"];

const skillGroups = {
  backend: ["Go", "gin", "gRPC", "Node.js", "Bun", "Express", "Fastify", "Hono", "ElysiaJS", "NestJS", "REST APIs", "WebSocket", "NATS JetStream", "Clean architecture"],
  frontend: ["React", "Next.js", "Vue.js", "Nuxt", "TypeScript", "Tailwind CSS", "MUI", "Ant Design", "shadcn/ui", "Zustand", "Pinia", "TanStack Query", "Storybook", "Three.js", "PWA", "Core Web Vitals"],
  mobile: ["Flutter", "Dart", "Riverpod", "iOS", "Android", "React Native"],
  testing: ["Playwright", "Jest", "Vitest", "Flutter testing", "Go unit testing", "E2E testing", "Contract testing", "CI quality gates"],
  database: ["PostgreSQL", "MySQL", "Redis", "Firebase"],
  videoIot: ["WebRTC", "HLS", "CCTV / NVR / VMS", "Kafka", "InfluxDB", "Real-time dashboards"],
  devops: ["Docker", "Kubernetes", "CI/CD", "GitLab CI", "GitHub Actions", "nginx", "Google Cloud Run", "Cloudflare"],
  ai: ["Claude Code", "Cursor", "GitHub Copilot", "MCP", "AI agent workflows"],
};

const en: SiteContent = {
  meta: {
    title: "Thanaphant Phetcharat — Full Stack Developer",
    description:
      "Full stack developer with 5+ years building production web, mobile and backend systems in Go, Node.js, TypeScript, React, Vue and Flutter. Based in Chiang Mai, Thailand.",
    imageAlt:
      "The top of Thanaphant Phetcharat's site: the headline “I build web, mobile and backend systems that run in production.” beside illustrated screens of a video wall and a mobile app.",
  },
  nav: {
    work: "Work",
    projects: "Projects",
    method: "Method",
    ways: "Ways to work",
    experience: "Experience",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
  },
  labs: {
    label: "Lab projects",
    intro: "Open-source demos I'm building in public. Each one will get a live demo and its own repo.",
    asideTitle: "Built in public, one demo at a time.",
    status: "Coming soon",
    pageEyebrow: "Lab project",
    comingSoonBody: "I'm building this demo now. Once it's live, this page will link to the demo and its source code on GitHub.",
    coverAlt: "The page for the lab project “{title}”, with an illustrated screen of the demo.",
    plannedLabel: "What it will show",
    back: "Back to home",
    allWork: "See all work",
    openDemo: "Open the live demo",
    viewCode: "View the code",
    blurbs: {
      "video-wall": "A simulated CCTV wall with stream caps, a reconnect queue and clean teardown.",
      agent: "Ask about alarms in plain language, with evals and audit logs.",
    },
  },
  ui: {
    skipToContent: "Skip to content",
    switchLanguage: "ไทย",
    switchLanguageLabel: "อ่านเป็นภาษาไทย",
    themeToggle: "Toggle dark mode",
    statusInProgress: "In progress",
    details: "Details",
    scroll: "Scroll",
    architecture: "How it fits together",
    illustration: "illustrated screens, not screenshots",
    backToTop: "Back to top",
    liveSiteNote: "Live site · my work runs to 2025",
  },
  hero: {
    name: "Thanaphant Phetcharat",
    eyebrow: "Thanaphant Phetcharat — Full Stack Developer",
    title: "I build web, mobile and backend systems that run in production.",
    lead: "Go and Node.js backends, React and Vue front ends, Flutter apps. Most recently, IoT and video-surveillance platforms for government clients.",
    availability: "Remote or hybrid · on-site anywhere in Thailand by arrangement",
    ctaCv: "Download CV",
    ctaEmail: "Email me",
    ctaLinkedIn: "LinkedIn",
    visualLabel: "Illustration: a monitor showing a live video wall, and a phone showing the mobile app's live camera view",
  },
  intro: {
    heading: "From spec to production, across the stack.",
    label: "What I do",
    body: "I'm a full stack developer with 5+ years of experience building production web, mobile and backend systems. I own features end to end — design, API contracts, testing, CI/CD and documentation — and I use AI coding tools every day inside a spec-first workflow.",
    linkMethod: "How I work",
    linkExperience: "Experience",
  },
  stack,
  work: {
    title: "Selected work",
    note: "Client work is confidential. The screens below are illustrations, not screenshots, and show no client names.",
    projects: [
      {
        id: "mobile",
        diagram: "mobile",
        featured: true,
        status: "shipped",
        title: "Government video platform — mobile app",
        role: "Sole owner of the mobile app · core contributor to the web app",
        metric: "5 → 1",
        metricLabel: "stream starts per video",
        summary:
          "Officers watch live and recorded cameras, maps, events and AI search from their phones, with the same role-based access as the web app, on devices that may be shared.",
        points: [
          "The team's only Flutter engineer: I owned the mobile app and wrote most of its code and tests, while also building the full web app with the rest of the team.",
          "Restructured the app in three days: one shared API client, Riverpod state, strict linting (124 issues to zero) and type-safe JSON models, which uncovered three hidden data bugs.",
          "Built security into the design: no data leaks between users on shared devices, and deep links and in-app web pages only open approved destinations, each backed by tests.",
          "Reused video players so each stream starts once instead of five times, and cut CI time for app changes from 19 to under 8 minutes.",
        ],
        tags: ["Flutter", "Dart", "Riverpod", "Go API", "CI/CD"],
      },
      {
        id: "video-wall",
        diagram: "video-wall",
        status: "in-progress",
        title: "Multi-stream video wall demo",
        role: "Open-source lab project",
        summary: "A public demo of the techniques I used on a live CCTV wall, using simulated streams instead of client cameras.",
        points: [
          "A cap on concurrent streams and low-resolution streams for small tiles.",
          "Per-tile health status and a reconnect queue, so a network blip doesn't flood the server.",
          "Clean teardown of every player, to avoid the memory leaks long-running walls suffer from.",
        ],
        tags: ["React", "TypeScript", "WebRTC"],
      },
      {
        id: "agent",
        diagram: "agent",
        status: "in-progress",
        title: "AI agent over video-platform events",
        role: "Open-source lab project",
        summary: "Ask questions about alarms and device events in plain language, and get daily summaries — built the way I'd ship it to a real client.",
        points: [
          "Retrieval over events with pgvector on PostgreSQL, and tool calling to a mock VMS API.",
          "An evaluation harness, a token budget and audit logs for every AI action.",
          "Go for the services, Python for the evaluation tooling, plus a small MCP server.",
        ],
        tags: ["Go", "Python", "PostgreSQL", "pgvector", "LLM", "MCP"],
      },
      {
        id: "design-system",
        diagram: "design-system",
        status: "shipped",
        title: "Design-system foundation for the web app",
        role: "Author and implementer",
        metric: "0",
        metricLabel: "UI components importing app code",
        summary:
          "Colors lived in two places and UI components had started importing app code, so they couldn't be reused in other projects.",
        points: [
          "One token source now generates both the CSS variables and the MUI theme, with tests that stop them drifting apart.",
          "Every UI component is documented in Storybook.",
          "An automated test blocks UI components from importing app code, so the rule is enforced by CI instead of a document.",
        ],
        tags: ["React", "TypeScript", "MUI", "Tailwind CSS", "Storybook"],
      },
      {
        id: "line",
        diagram: "line",
        status: "shipped",
        title: "Case-tracking LINE Mini App",
        role: "Prototype lead",
        metric: "8",
        metricLabel: "screen prototype, plus a PWA",
        summary: "Citizens track their own cases and get notified when a case moves forward, without installing another app.",
        points: [
          "Designed the LINE Mini App flow (LIFF, Rich Menu, Flex Message) and delivered an 8-screen prototype and a PWA.",
          "Planned the next phase: a backend-for-frontend, identity linking and a notification service.",
          "Co-built the repository's safeguards: automated checks before work is marked done, and a commit hook that blocks secrets and Thai national ID numbers.",
        ],
        tags: ["LINE LIFF", "Messaging API", "PWA"],
      },
      {
        id: "daywork-web",
        diagram: "job-board",
        status: "shipped",
        featured: true,
        title: "Daywork — part-time job board and company website",
        role: "Frontend developer · PDKM · 2021–2025",
        link: { href: "https://daywork.co/", label: "daywork.co" },
        summary:
          "Daywork's main website: SEO landing pages that bring in job seekers, and a job board where they search and apply for part-time work.",
        points: [
          "Set up the Nuxt and TypeScript front end, then led its move from Nuxt 2 to Nuxt 3 (Composition API, Pinia, Vite) within three months.",
          "Landing and job pages built for search, with fast page loads and strong Core Web Vitals on mobile.",
          "Job search and apply flows on the Go and PostgreSQL API, using contracts I co-designed with the backend team.",
          "A shared library of Vue components, reused across Daywork's web products.",
        ],
        tags: ["Nuxt", "Vue.js", "TypeScript", "SEO", "Core Web Vitals", "Cloud Run", "Cloudflare"],
      },
      {
        id: "daywork-jobpost",
        diagram: "employer",
        status: "shipped",
        title: "Daywork Jobpost — job posting for employers",
        role: "Frontend developer · PDKM",
        link: { href: "https://daywork.co/jobpost", label: "daywork.co/jobpost" },
        summary: "The employer side of Daywork: businesses post part-time jobs and manage their listings.",
        points: [
          "Set up and built the employer web app in Nuxt and TypeScript.",
          "Flows to write a job post and manage it once it's live.",
          "Built on the same component library and Go API as the job board, so employers and job seekers see the same jobs.",
        ],
        tags: ["Nuxt", "Vue.js", "TypeScript", "REST API"],
      },
      {
        id: "daywork-admin",
        diagram: "hr-admin",
        status: "shipped",
        title: "Daywork admin — HR operations console",
        role: "Frontend developer · PDKM",
        badge: "Internal tool",
        summary:
          "The internal system Daywork's team uses to run the platform: it connects job seekers with employers and tracks the work done through it. Workers use a Flutter app, built by another team, on the same data.",
        points: [
          "Attendance review: clock-in and clock-out records and hours worked for every shift.",
          "Work schedules for the people placed with each employer.",
          "Real-time chat with applicants and workers on Firebase Realtime Database, from the web chat to the TypeScript and Go code that connects it to the platform.",
        ],
        tags: ["Nuxt", "Vue.js", "TypeScript", "Firebase Realtime Database", "Go"],
      },
    ],
  },
  method: {
    label: "How I work",
    statement: "Spec first. Build with AI agents. Prove it's done.",
    body: "AI coding tools are part of my daily work. What makes them useful is the process around them.",
    steps: [
      {
        title: "Spec first",
        body: "Every feature starts as a short design document with clear decisions and acceptance criteria, so anyone — or any AI agent — can build from it.",
      },
      {
        title: "Build with AI agents",
        body: "I implement against the spec with Claude Code, Cursor and Copilot, inside team guardrails such as MCP tools, custom skills and hooks.",
      },
      {
        title: "Prove it's done",
        body: "A change is done when its tests and automated checks pass, not when it looks finished. Decisions stay traceable from the document to the commit.",
      },
    ],
  },
  ways: {
    label: "Ways to work",
    title: "Two ways to work together.",
    intro: "Bring me onto your team, or bring me in for a project with a clear scope.",
    cards: [
      {
        label: "Full-time",
        title: "A remote or hybrid role on your team.",
        body: "Long-term ownership of web, mobile and backend features, from the first spec to production.",
        points: ["Remote or hybrid", "On-site anywhere in Thailand by arrangement", "Web, mobile and backend"],
        note: "Let's talk about the role",
        cta: "email",
        ctaLabel: "Email me",
      },
      {
        label: "Contract",
        title: "A 3–12 month project with a clear scope.",
        body: "A mobile app, a web front end, a Go or Node.js service, or AI services wired into an existing product.",
        points: ["3 to 12 months", "Remote first", "Spec, build and handover docs"],
        note: "Scoped on a call",
        cta: "cv",
        ctaLabel: "Download CV",
      },
    ],
  },
  experience: {
    title: "Experience",
    jobs: [
      {
        role: "Full Stack Developer (Contract)",
        org: "Thai software house · confidential government clients",
        mode: "Remote",
        period: "Jul 2026 – Dec 2026",
        summary:
          "Two government projects: a video management system for CCTV, built by a team of 5–7, and a LINE Mini App for a law-enforcement agency.",
        groups: [
          {
            title: "Web app and backend",
            points: [
              "Set up the web app's design system (React, TypeScript): every screen shares one set of colours, spacing and type, components are documented in Storybook, and an automated test keeps them reusable in other projects.",
              "Built backend features in Go and closed permission gaps — for example, users who could make themselves admin or see IoT data from other units.",
              "Added a safe password reset (emails sent in the background, Redis limits on repeated requests) and closed a way around account lockout.",
              "Connected an AI video search engine to the web and mobile apps, from screen design and permissions to release. Searches retry by themselves when the engine is busy, and a Go background job clears searches people leave behind.",
            ],
          },
          {
            title: "Mobile app (Flutter)",
            points: [
              "Owned the mobile app as the team's only Flutter engineer, writing most of the code and most of its 1,800+ automated tests.",
              "Restructured the app in three days: one shared API client, Riverpod for state, strict code checks (124 warnings down to zero) and typed data models, which exposed three hidden data bugs.",
              "Built security in from the start: nothing is left behind for the next person on a shared phone, login tokens never leave the server, and links open only approved pages — each backed by tests.",
              "Made video smoother and faster: each stream now starts once instead of five times, screens stop redrawing when nothing changed, and app checks in CI dropped from 19 to under 8 minutes.",
            ],
          },
          {
            title: "LINE Mini App",
            points: [
              "Designed a LINE Mini App (LIFF, Messaging API) where citizens track their own cases and get a message when something changes. Delivered an 8-screen prototype, a PWA and the plan for the next phase.",
            ],
          },
          {
            title: "How the team worked",
            points: [
              "Worked spec-first with AI coding agents (Claude Code): wrote 21 design documents and 6 bug-fix specs linked to the code and Jira, and built the mobile team's agent toolkit (MCP server, custom skills, quality checks).",
              "Helped set up the project's safety checks: work only counts as done once automated checks pass, and a commit hook stops secrets and Thai ID card numbers from entering the code.",
            ],
          },
        ],
      },
      {
        role: "Frontend Developer",
        org: "HYBIOT Co., Ltd.",
        mode: "Remote",
        period: "Jul 2025 – May 2026",
        summary:
          "A back-office platform for a large government organization that brings IoT data, live events and CCTV together in one place.",
        points: [
          "Owned the browser side of the live CCTV video wall (React, WebRTC): a cap on how many streams play at once, lighter streams for small tiles, and a health status for every camera with careful reconnects.",
          "Built the real-time event layer (Socket.IO, Zustand, TanStack Query), grouping updates so the screen stays smooth when many IoT events arrive at once.",
          "Designed the event API with the backend team (Kafka, InfluxDB) so the screen catches up on events it missed while disconnected.",
          "Led the move from a mix of UI libraries (Ant Design, MUI, styled-components, Tailwind) to one design system on MUI and Tailwind CSS, with shared design tokens and Storybook documentation.",
          "Helped build a 3D digital twin (Three.js) that shows live device status and alarms on a model of the site.",
          "Found and fixed a memory leak in video walls left open for long periods (WebRTC connections that never closed), and caught the same kind of bug in reviews as the team's regular code reviewer.",
        ],
      },
      {
        role: "Frontend Developer / SEO Developer",
        org: "PDKM Co., Ltd.",
        mode: "",
        period: "Aug 2021 – Apr 2025",
        summary: "Built and looked after the live landing pages and web front end of Daywork, a job board.",
        points: [
          "Led the upgrade from Nuxt 2 to Nuxt 3 in three months (Composition API, Pinia, Vite).",
          "Built a library of reusable Vue.js components, so new features took less time to build.",
          "Made pages load faster and improved Core Web Vitals (Lighthouse, PageSpeed Insights), with strong mobile scores.",
          "Agreed API contracts with the backend team (Go, PostgreSQL) and deployed the front end to Google Cloud Run behind Cloudflare, working with DevOps on Docker and Kubernetes.",
          "Brought older code up to current standards in an Agile/Scrum team with product owners, QA and marketing.",
          "Improved SEO content with AI-assisted tools and tracked the results in Google Analytics and Search Console.",
          "Freelance (2024): designed the UX/UI and a Figma design system for a large organization's HR platform.",
        ],
      },
    ],
    educationLabel: "Education",
    education: "B.Eng. in Computer Engineering · Rajamangala University of Technology Lanna, Chiang Mai · 2017 – 2021",
  },
  skills: {
    title: "Skills",
    groups: [
      { name: "Backend", items: skillGroups.backend },
      { name: "Frontend", items: skillGroups.frontend },
      { name: "Mobile", items: skillGroups.mobile },
      { name: "Testing", items: skillGroups.testing },
      { name: "Database", items: skillGroups.database },
      { name: "Video and IoT", items: skillGroups.videoIot },
      { name: "DevOps", items: skillGroups.devops },
      { name: "AI tools", items: skillGroups.ai },
    ],
  },
  closing: { before: "From spec", after: "to production." },
  footer: {
    title: "Let's talk.",
    sub: "I'd like to hear about your team and what you're building.",
    contactLabel: "Contact",
    cvLabel: "CV",
    siteLabel: "Site",
    cvEn: "English",
    cvTh: "ภาษาไทย",
    basedLabel: "Based in",
    basedValue: "Chiang Mai, Thailand",
    localTime: "local time",
  },
  email: EMAIL,
};

const th: SiteContent = {
  meta: {
    title: "ธนพันธ์ เพ็ชรรัตน์ — Full Stack Developer",
    description:
      "Full Stack Developer ประสบการณ์มากกว่า 5 ปี พัฒนาระบบที่ใช้งานจริงทั้งเว็บ แอปมือถือ และ backend ด้วย Go, Node.js, TypeScript, React, Vue และ Flutter อยู่ที่เชียงใหม่",
    imageAlt:
      "ส่วนบนของเว็บไซต์ธนพันธ์ เพ็ชรรัตน์: หัวข้อ “พัฒนาระบบเว็บ แอปมือถือ และ backend ที่ใช้งานจริง” คู่กับภาพจำลองหน้าจอ video wall และแอปมือถือ",
  },
  nav: {
    work: "ผลงาน",
    projects: "โปรเจกต์",
    method: "วิธีทำงาน",
    ways: "รูปแบบงาน",
    experience: "ประสบการณ์",
    contact: "ติดต่อ",
    menu: "เมนู",
    close: "ปิด",
  },
  labs: {
    label: "โปรเจกต์ Lab",
    intro: "Demo แบบ open source ที่กำลังสร้าง แต่ละตัวจะมี demo ให้ลองใช้และ repo ของตัวเอง",
    asideTitle: "สร้างแบบเปิดเผย ทีละ demo",
    status: "เร็วๆ นี้",
    pageEyebrow: "โปรเจกต์ Lab",
    comingSoonBody: "กำลังสร้าง demo นี้อยู่ เมื่อเปิดใช้งานแล้ว หน้านี้จะลิงก์ไปที่ demo และ source code บน GitHub",
    coverAlt: "หน้าโปรเจกต์ lab “{title}” พร้อมภาพจำลองหน้าจอ demo",
    plannedLabel: "สิ่งที่ demo นี้จะแสดง",
    back: "กลับหน้าแรก",
    allWork: "ดูผลงานทั้งหมด",
    openDemo: "เปิด demo",
    viewCode: "ดูโค้ด",
    blurbs: {
      "video-wall": "Video wall จำลอง จำกัดจำนวน stream มีคิว reconnect และปิด player ได้สะอาด",
      agent: "ถามเรื่อง alarm ด้วยภาษาธรรมดา พร้อมชุด eval และ audit log",
    },
  },
  ui: {
    skipToContent: "ข้ามไปที่เนื้อหา",
    switchLanguage: "EN",
    switchLanguageLabel: "Read in English",
    themeToggle: "สลับโหมดมืด",
    statusInProgress: "กำลังทำ",
    details: "รายละเอียด",
    scroll: "เลื่อนลง",
    architecture: "โครงสร้างระบบ",
    illustration: "หน้าจอจำลอง ไม่ใช่ภาพจริง",
    backToTop: "กลับขึ้นด้านบน",
    liveSiteNote: "เว็บจริง · ส่วนที่ผมทำถึงปี 2568",
  },
  hero: {
    name: "ธนพันธ์ เพ็ชรรัตน์",
    eyebrow: "ธนพันธ์ เพ็ชรรัตน์ — Full Stack Developer",
    title: "พัฒนาระบบเว็บ แอปมือถือ และ backend ที่ใช้งานจริง",
    lead: "backend ด้วย Go และ Node.js หน้าเว็บด้วย React และ Vue แอปมือถือด้วย Flutter ช่วงหลังทำแพลตฟอร์ม IoT และระบบกล้องวงจรปิดให้หน่วยงานภาครัฐ",
    availability: "Remote หรือ Hybrid · On-site ได้ทุกจังหวัดตามตกลง",
    ctaCv: "ดาวน์โหลด CV",
    ctaEmail: "ส่งอีเมล",
    ctaLinkedIn: "LinkedIn",
    visualLabel: "ภาพจำลอง: จอ monitor แสดง video wall กล้องวงจรปิดแบบ live และมือถือแสดงหน้าดูกล้องสดในแอป",
  },
  intro: {
    heading: "ตั้งแต่ spec จนถึง production ครบทุกฝั่ง",
    label: "สิ่งที่ทำ",
    body: "Full Stack Developer ประสบการณ์มากกว่า 5 ปี พัฒนาระบบที่ใช้งานจริงทั้งเว็บ แอปมือถือ และ backend ดูแลฟีเจอร์ตั้งแต่ต้นจนจบ ทั้งออกแบบ กำหนด API เขียนเทสต์ วาง CI/CD และทำ documentation ใช้ AI coding tools ทุกวันโดยเขียน spec ก่อนลงมือ",
    linkMethod: "วิธีทำงาน",
    linkExperience: "ประสบการณ์",
  },
  stack,
  work: {
    title: "ผลงานที่คัดมา",
    note: "งานของลูกค้าเป็นความลับ หน้าจอในส่วนนี้เป็นภาพจำลอง ไม่ใช่ภาพจริง และไม่มีชื่อลูกค้า",
    projects: [
      {
        id: "mobile",
        diagram: "mobile",
        featured: true,
        status: "shipped",
        title: "แพลตฟอร์มวิดีโอของหน่วยงานรัฐ — แอปมือถือ",
        role: "เจ้าของแอปมือถือคนเดียว · ร่วมพัฒนาเว็บแอปกับทีม",
        metric: "5 → 1",
        metricLabel: "ครั้งที่ stream เริ่มเล่นต่อวิดีโอ",
        summary:
          "เจ้าหน้าที่ดูกล้องสด ภาพย้อนหลัง แผนที่ เหตุการณ์ และค้นหาด้วย AI ได้จากมือถือ ด้วยสิทธิ์เท่ากับบนเว็บ บนเครื่องที่อาจใช้ร่วมกันหลายคน",
        points: [
          "เป็น Flutter engineer คนเดียวของทีม รับผิดชอบแอปมือถือและเขียนโค้ดกับเทสต์ส่วนใหญ่ของแอป ขณะเดียวกันก็ร่วมพัฒนาเว็บแอปเต็มระบบกับทีม",
          "ปรับโครงสร้างแอปใหม่ภายใน 3 วัน รวม API client ให้เหลือตัวเดียว ใช้ Riverpod จัดการ state เปิด lint แบบเข้มงวด (จาก 124 จุดเหลือ 0) และใช้ JSON model แบบ type-safe ทำให้เจอบั๊กข้อมูลที่ซ่อนอยู่ 3 จุด",
          "ออกแบบความปลอดภัยไว้ในโครงสร้างแอป ข้อมูลไม่รั่วไปถึงผู้ใช้คนถัดไปบนเครื่องที่ใช้ร่วมกัน และ deep link กับหน้าเว็บในแอปเปิดได้เฉพาะปลายทางที่อนุญาต ทุกข้อมีเทสต์รองรับ",
          "ใช้ video player ซ้ำ ให้แต่ละ stream เริ่มเล่นครั้งเดียวจากเดิม 5 ครั้ง และลดเวลา CI ของงานฝั่งแอปจาก 19 นาทีเหลือไม่ถึง 8 นาที",
        ],
        tags: ["Flutter", "Dart", "Riverpod", "Go API", "CI/CD"],
      },
      {
        id: "video-wall",
        diagram: "video-wall",
        status: "in-progress",
        title: "Demo video wall หลายกล้อง",
        role: "โปรเจกต์ open-source",
        summary: "demo สาธารณะของเทคนิคที่เคยใช้กับ video wall กล้องวงจรปิดแบบสด โดยใช้ stream จำลองแทนกล้องของลูกค้า",
        points: [
          "จำกัดจำนวน stream ที่เปิดพร้อมกัน และใช้ stream ความละเอียดต่ำกับช่องภาพเล็ก",
          "แสดงสถานะของแต่ละช่อง และคุมคิวการเชื่อมต่อใหม่ ไม่ให้ทั้งหน้ายิงเข้า server พร้อมกันตอนเน็ตสะดุด",
          "ปิด player ทุกตัวให้เรียบร้อย กัน memory leak ที่มักเกิดกับ video wall ที่เปิดทิ้งไว้นาน",
        ],
        tags: ["React", "TypeScript", "WebRTC"],
      },
      {
        id: "agent",
        diagram: "agent",
        status: "in-progress",
        title: "AI agent สำหรับข้อมูล event ของระบบวิดีโอ",
        role: "โปรเจกต์ open-source",
        summary: "ถามเรื่องการแจ้งเตือนและ event ของอุปกรณ์ด้วยภาษาธรรมดา และรับสรุปรายวัน ทำแบบเดียวกับที่จะส่งมอบให้ลูกค้าจริง",
        points: [
          "ค้นข้อมูล event ด้วย pgvector บน PostgreSQL และให้ AI เรียก tool ไปที่ VMS API จำลอง",
          "มีชุด evaluation, token budget และ audit log ของทุก action ที่ AI ทำ",
          "ใช้ Go กับ service หลัก Python กับเครื่องมือ evaluation และมี MCP server เล็กๆ",
        ],
        tags: ["Go", "Python", "PostgreSQL", "pgvector", "LLM", "MCP"],
      },
      {
        id: "design-system",
        diagram: "design-system",
        status: "shipped",
        title: "Design system ของเว็บแอป",
        role: "ออกแบบและลงมือทำเอง",
        metric: "0",
        metricLabel: "UI component ที่ import โค้ดของแอป",
        summary: "สีอยู่สองที่ต้อง sync เอง และ UI component เริ่มไปผูกกับโค้ดของแอป ทำให้หยิบไปใช้กับโปรเจกต์อื่นไม่ได้",
        points: [
          "ใช้ design token ที่เดียวสร้างทั้ง CSS variable และ MUI theme พร้อมเทสต์กันไม่ให้สองฝั่งเพี้ยนกัน",
          "ทำ documentation ของ UI component ทุกตัวไว้ใน Storybook",
          "มี automated test กันไม่ให้ UI component ไป import โค้ดของแอป กติกาจึงถูกบังคับด้วย CI ไม่ใช่แค่เขียนไว้ในเอกสาร",
        ],
        tags: ["React", "TypeScript", "MUI", "Tailwind CSS", "Storybook"],
      },
      {
        id: "line",
        diagram: "line",
        status: "shipped",
        title: "LINE Mini App ติดตามคดี",
        role: "Prototype Lead",
        metric: "8",
        metricLabel: "หน้าจอใน prototype พร้อม PWA",
        summary: "ให้ประชาชนติดตามคดีของตัวเองและรับแจ้งเตือนเมื่อคดีคืบหน้า โดยไม่ต้องติดตั้งแอปเพิ่ม",
        points: [
          "ออกแบบ flow ของ LINE Mini App (LIFF, Rich Menu, Flex Message) ทำ prototype 8 หน้าจอและ PWA",
          "วางแผนเฟสถัดไป ได้แก่ backend-for-frontend, การเชื่อมตัวตนผู้ใช้ และ notification service",
          "ร่วมกับทีมวางระบบป้องกันให้ repo มี automated checks ก่อนถือว่างานเสร็จ และ commit hook ที่กันไม่ให้ secret หรือเลขบัตรประชาชนหลุดเข้า repo",
        ],
        tags: ["LINE LIFF", "Messaging API", "PWA"],
      },
      {
        id: "daywork-web",
        diagram: "job-board",
        status: "shipped",
        featured: true,
        title: "Daywork — job board งาน part-time และเว็บหลักของบริษัท",
        role: "Frontend developer · PDKM · 2564–2568",
        link: { href: "https://daywork.co/", label: "daywork.co" },
        summary: "เว็บหลักของ Daywork มีทั้ง landing page ที่ทำ SEO เพื่อดึงคนหางาน และ job board ให้ค้นหาและสมัครงาน part-time",
        points: [
          "ขึ้นโปรเจกต์หน้าเว็บด้วย Nuxt และ TypeScript แล้วนำการย้ายจาก Nuxt 2 ไป Nuxt 3 (Composition API, Pinia, Vite) จนเสร็จภายใน 3 เดือน",
          "หน้า landing และหน้างานที่ออกแบบมาเพื่อ SEO โหลดเร็ว และได้คะแนน Core Web Vitals บนมือถือในเกณฑ์ดี",
          "ระบบค้นหาและสมัครงานบน API ของ Go และ PostgreSQL ตาม API contract ที่ร่วมออกแบบกับทีม backend",
          "ชุด Vue component ที่ใช้ร่วมกันในเว็บทุกตัวของ Daywork",
        ],
        tags: ["Nuxt", "Vue.js", "TypeScript", "SEO", "Core Web Vitals", "Cloud Run", "Cloudflare"],
      },
      {
        id: "daywork-jobpost",
        diagram: "employer",
        status: "shipped",
        title: "Daywork Jobpost — ระบบประกาศงานสำหรับผู้ว่าจ้าง",
        role: "Frontend developer · PDKM",
        link: { href: "https://daywork.co/jobpost", label: "daywork.co/jobpost" },
        summary: "ฝั่งผู้ว่าจ้างของ Daywork ให้ธุรกิจประกาศรับสมัครงาน part-time และจัดการประกาศของตัวเอง",
        points: [
          "ขึ้นโปรเจกต์และพัฒนาเว็บแอปฝั่งผู้ว่าจ้างด้วย Nuxt และ TypeScript",
          "ขั้นตอนสร้างประกาศงานและจัดการประกาศหลังเผยแพร่",
          "ใช้ชุด component และ Go API เดียวกับ job board ผู้ว่าจ้างและคนหางานจึงเห็นข้อมูลงานชุดเดียวกัน",
        ],
        tags: ["Nuxt", "Vue.js", "TypeScript", "REST API"],
      },
      {
        id: "daywork-admin",
        diagram: "hr-admin",
        status: "shipped",
        title: "Daywork admin — ระบบจัดการ HR ภายใน",
        role: "Frontend developer · PDKM",
        badge: "ใช้ภายใน",
        summary:
          "ระบบภายในที่ทีม Daywork ใช้ดูแลแพลตฟอร์ม เชื่อมคนหางานกับผู้ว่าจ้าง และติดตามการทำงานที่เกิดขึ้นผ่านแพลตฟอร์ม ส่วนผู้ทำงานใช้แอป Flutter ที่ทีมอื่นพัฒนา บนข้อมูลชุดเดียวกัน",
        points: [
          "ตรวจสอบการเข้า-ออกงานและชั่วโมงทำงานของทุกกะ",
          "ตารางงานของผู้ทำงานที่ไปทำงานกับผู้ว่าจ้างแต่ละราย",
          "แชท realtime กับผู้สมัครและผู้ทำงานบน Firebase Realtime Database ตั้งแต่หน้าแชทบนเว็บ ไปจนถึงโค้ด TypeScript และ Go ที่เชื่อมแชทเข้ากับแพลตฟอร์ม",
        ],
        tags: ["Nuxt", "Vue.js", "TypeScript", "Firebase Realtime Database", "Go"],
      },
    ],
  },
  method: {
    label: "วิธีทำงาน",
    statement: "เขียน spec ก่อน พัฒนาร่วมกับ AI พิสูจน์ว่าเสร็จจริง",
    body: "ใช้ AI coding tools ในงานทุกวัน แต่สิ่งที่ทำให้มันได้ผลคือกระบวนการรอบๆ",
    steps: [
      {
        title: "เขียน spec ก่อน",
        body: "ทุกฟีเจอร์เริ่มจาก design document สั้นๆ ที่มีการตัดสินใจและเกณฑ์ยอมรับชัดเจน ใครมาทำต่อหรือให้ AI agent ทำก็ทำตามได้",
      },
      {
        title: "พัฒนาร่วมกับ AI agent",
        body: "ลงมือตาม spec ด้วย Claude Code, Cursor และ Copilot ภายใต้ guardrail ของทีม เช่น MCP tools, custom skills และ hooks",
      },
      {
        title: "พิสูจน์ว่าเสร็จจริง",
        body: "งานจะถือว่าเสร็จเมื่อเทสต์และ automated checks ผ่าน ไม่ใช่แค่ดูเหมือนเสร็จ และย้อนดูได้เสมอว่าการตัดสินใจไหนมาจากเอกสารไหนไปถึง commit ไหน",
      },
    ],
  },
  ways: {
    label: "รูปแบบงาน",
    title: "ทำงานด้วยกันได้ 2 แบบ",
    intro: "รับเข้าทีมเป็นงานประจำ หรือจ้างเป็นโปรเจกต์ที่มี scope ชัดเจน",
    cards: [
      {
        label: "งานประจำ",
        title: "เข้าร่วมทีมแบบ Remote หรือ Hybrid",
        body: "ดูแลฟีเจอร์ทั้งเว็บ แอปมือถือ และ backend ระยะยาว ตั้งแต่ spec แรกจนขึ้น production",
        points: ["Remote หรือ Hybrid", "On-site ได้ทุกจังหวัดตามตกลง", "เว็บ แอปมือถือ และ backend"],
        note: "คุยรายละเอียดตำแหน่งกันได้",
        cta: "email",
        ctaLabel: "ส่งอีเมล",
      },
      {
        label: "สัญญาจ้าง",
        title: "โปรเจกต์ 3–12 เดือน ที่มี scope ชัดเจน",
        body: "แอปมือถือ หน้าเว็บ service ด้วย Go หรือ Node.js หรือเชื่อมต่อ AI service เข้ากับระบบที่มีอยู่",
        points: ["3 ถึง 12 เดือน", "Remote เป็นหลัก", "มี spec งาน และ documentation ส่งมอบ"],
        note: "กำหนด scope กันในคอลแรก",
        cta: "cv",
        ctaLabel: "ดาวน์โหลด CV",
      },
    ],
  },
  experience: {
    title: "ประสบการณ์",
    jobs: [
      {
        role: "Full Stack Developer (สัญญาจ้าง)",
        org: "Software house ในไทย · ลูกค้าภาครัฐ (ไม่เปิดเผยชื่อ)",
        mode: "Remote",
        period: "ก.ค. – ธ.ค. 2569",
        summary:
          "2 โปรเจกต์ภาครัฐ: ระบบบริหารจัดการวิดีโอจากกล้องวงจรปิดที่ทีม 5–7 คนช่วยกันพัฒนา และ LINE Mini App สำหรับหน่วยงานบังคับใช้กฎหมาย",
        groups: [
          {
            title: "เว็บและ backend",
            points: [
              "วาง design system ของเว็บ (React, TypeScript) ให้ทุกหน้าใช้สี ระยะ และตัวอักษรชุดเดียวกัน มี documentation ของ component ใน Storybook และมี automated test คอยดูให้ component หยิบไปใช้กับโปรเจกต์อื่นได้",
              "พัฒนาฟีเจอร์ backend ด้วย Go และปิดช่องโหว่ด้านสิทธิ์ เช่น ผู้ใช้ตั้งตัวเองเป็น admin ได้ หรือเห็นข้อมูล IoT ของหน่วยงานอื่น",
              "ทำระบบรีเซ็ตรหัสผ่านที่ปลอดภัย ส่งอีเมลอยู่เบื้องหลัง จำกัดการขอซ้ำด้วย Redis และปิดช่องที่ใช้เลี่ยงการล็อกบัญชี",
              "เชื่อม AI ค้นหาวิดีโอเข้ากับเว็บและแอป ตั้งแต่ออกแบบหน้าจอ สิทธิ์การใช้งาน จนขึ้น production ถ้า engine ไม่ว่าง ระบบจะลองค้นหาใหม่เอง และมี background job (Go) คอยเคลียร์งานค้นหาที่ถูกทิ้งไว้",
            ],
          },
          {
            title: "แอปมือถือ (Flutter)",
            points: [
              "เป็นเจ้าของแอปมือถือในฐานะ Flutter engineer คนเดียวของทีม เขียนโค้ดส่วนใหญ่ และเขียนเทสต์ส่วนใหญ่จากทั้งหมดกว่า 1,800 เคส",
              "ปรับโครงสร้างแอปใหม่ใน 3 วัน: รวม API client เหลือตัวเดียว ใช้ Riverpod จัดการ state เปิดการตรวจโค้ดแบบเข้มงวด (จาก 124 จุดเหลือ 0) และใช้ data model แบบ type-safe จนเจอบั๊กข้อมูลที่ซ่อนอยู่ 3 จุด",
              "ใส่เรื่องความปลอดภัยไว้ตั้งแต่โครงสร้าง: ข้อมูลไม่ค้างให้คนถัดไปบนมือถือที่ใช้ร่วมกัน login token ไม่ออกนอก server และลิงก์ในแอปเปิดได้เฉพาะหน้าที่อนุญาต ทุกข้อมีเทสต์รองรับ",
              "ทำให้วิดีโอลื่นและเร็วขึ้น: แต่ละ stream เริ่มเล่นครั้งเดียวจากเดิม 5 ครั้ง ตัดการวาดหน้าจอซ้ำที่ไม่จำเป็น และลดเวลา CI ของแอปจาก 19 นาทีเหลือไม่ถึง 8 นาที",
            ],
          },
          {
            title: "LINE Mini App",
            points: [
              "ออกแบบ LINE Mini App (LIFF, Messaging API) ให้ประชาชนติดตามคดีของตัวเอง และได้รับข้อความเมื่อคดีคืบหน้า ส่งมอบ prototype 8 หน้าจอ, PWA และแผนสถาปัตยกรรมของเฟสถัดไป",
            ],
          },
          {
            title: "วิธีทำงานในทีม",
            points: [
              "ทำงานแบบ spec-first กับ AI coding agent (Claude Code) เขียน design document 21 ฉบับ และ spec แก้บั๊ก 6 ฉบับที่โยงกับโค้ดและ Jira พร้อมทำ agent toolkit ให้ทีมมือถือ (MCP server, custom skills, quality checks)",
              "ร่วมวางระบบป้องกันของโปรเจกต์: งานจะนับว่าเสร็จเมื่อผ่าน automated checks และมี commit hook กันไม่ให้ secret หรือเลขบัตรประชาชนหลุดเข้าไปในโค้ด",
            ],
          },
        ],
      },
      {
        role: "Frontend Developer",
        org: "HYBIOT Co., Ltd.",
        mode: "Remote",
        period: "ก.ค. 2568 – พ.ค. 2569",
        summary: "ระบบหลังบ้านของหน่วยงานรัฐขนาดใหญ่ ที่รวมข้อมูล IoT, event แบบ real-time และภาพกล้องวงจรปิดแบบสดไว้ในที่เดียว",
        points: [
          "รับผิดชอบฝั่ง browser ของ video wall กล้องวงจรปิดแบบสด (React, WebRTC): จำกัดจำนวนภาพที่เล่นพร้อมกัน ใช้ภาพความละเอียดต่ำกับช่องเล็ก แสดงสถานะกล้องทุกตัว และคุมจังหวะการเชื่อมต่อใหม่",
          "ทำส่วนรับ event แบบ real-time (Socket.IO, Zustand, TanStack Query) รวบการอัปเดตเป็นชุด หน้าจอจึงยังลื่นแม้ event จาก IoT เข้ามาพร้อมกันจำนวนมาก",
          "ร่วมออกแบบ event API กับทีม backend (Kafka, InfluxDB) ให้หน้าจอดึง event ที่พลาดไปตอนหลุดการเชื่อมต่อกลับมาได้",
          "นำทีมย้ายจาก UI library ที่ใช้ปนกัน (Ant Design, MUI, styled-components, Tailwind) มาใช้ design system เดียวบน MUI และ Tailwind CSS มี design token ชุดเดียวกันและ documentation ใน Storybook",
          "ร่วมทำ digital twin 3 มิติ (Three.js) ที่แสดงสถานะอุปกรณ์และการแจ้งเตือนแบบสดบนโมเดลของพื้นที่",
          "หาสาเหตุและแก้ memory leak ของ video wall ที่เปิดทิ้งไว้นาน (WebRTC connection ที่ไม่ถูกปิด) และในฐานะ code reviewer ประจำทีม ก็จับปัญหาแบบเดียวกันในโค้ดของเพื่อนร่วมทีมได้",
        ],
      },
      {
        role: "Frontend Developer / SEO Developer",
        org: "PDKM Co., Ltd.",
        mode: "",
        period: "ส.ค. 2564 – เม.ย. 2568",
        summary: "พัฒนาและดูแล landing page และหน้าเว็บของ Daywork แพลตฟอร์มหางานที่ใช้งานจริง",
        points: [
          "นำการอัปเกรดจาก Nuxt 2 เป็น Nuxt 3 จนเสร็จภายใน 3 เดือน (Composition API, Pinia, Vite)",
          "สร้างชุด UI component ด้วย Vue.js ที่หยิบไปใช้ซ้ำได้ ทำฟีเจอร์ใหม่ได้เร็วขึ้น",
          "ทำให้หน้าเว็บโหลดเร็วขึ้นและปรับ Core Web Vitals (Lighthouse, PageSpeed Insights) จนคะแนนบนมือถืออยู่ในเกณฑ์ดี",
          "ตกลง API contract กับทีม backend (Go, PostgreSQL) และ deploy หน้าเว็บขึ้น Google Cloud Run ผ่าน Cloudflare โดยทำงานร่วมกับทีม DevOps เรื่อง Docker และ Kubernetes",
          "ปรับโค้ดเก่าให้ได้มาตรฐานปัจจุบัน ทำงานแบบ Agile/Scrum ร่วมกับ Product Owner, QA และทีมการตลาด",
          "ปรับเนื้อหา SEO ด้วยเครื่องมือ AI และติดตามผลใน Google Analytics และ Search Console",
          "Freelance (2567): ออกแบบ UX/UI และ design system บน Figma ให้ระบบ HR ขององค์กรขนาดใหญ่",
        ],
      },
    ],
    educationLabel: "การศึกษา",
    education: "วิศวกรรมศาสตรบัณฑิต สาขาวิศวกรรมคอมพิวเตอร์ · มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา เชียงใหม่ · 2560 – 2564",
  },
  skills: {
    title: "ทักษะ",
    groups: [
      { name: "Backend", items: skillGroups.backend },
      { name: "Frontend", items: skillGroups.frontend },
      { name: "Mobile", items: skillGroups.mobile },
      { name: "Testing", items: skillGroups.testing },
      { name: "ฐานข้อมูล", items: skillGroups.database },
      { name: "วิดีโอและ IoT", items: skillGroups.videoIot },
      { name: "DevOps", items: skillGroups.devops },
      { name: "เครื่องมือ AI", items: skillGroups.ai },
    ],
  },
  closing: { before: "จาก spec", after: "สู่ production" },
  footer: {
    title: "มาคุยกัน",
    sub: "อยากฟังเรื่องทีมของคุณและสิ่งที่กำลังสร้างอยู่",
    contactLabel: "ติดต่อ",
    cvLabel: "CV",
    siteLabel: "เว็บไซต์",
    cvEn: "English",
    cvTh: "ภาษาไทย",
    basedLabel: "ประจำอยู่ที่",
    basedValue: "เชียงใหม่",
    localTime: "เวลาท้องถิ่น",
  },
  email: EMAIL,
};

export const content: Record<Lang, SiteContent> = { en, th };

export type LabProject = {
  /** Matches a project id in work.projects (title, summary and points come from there). */
  id: string;
  slug: string;
  /** Fill these in once the demo is published (e.g. its own GitHub Pages site); the page then links out. */
  demoUrl?: string;
  repoUrl?: string;
};

/** Lab demos, in menu order. Each gets a page at /projects/<slug>/ and /th/projects/<slug>/. */
export const LAB_PROJECTS: LabProject[] = [
  { id: "video-wall", slug: "video-wall" },
  { id: "agent", slug: "ai-agent" },
];

export type LabItem = LabProject & {
  num: string;
  href: string;
  title: string;
  blurb: string;
  summary: string;
  points: string[];
  tags: string[];
  kind: DiagramKind;
};

export const homeHref = (lang: Lang) => (lang === "th" ? "/th/" : "/");

export function labItems(lang: Lang): LabItem[] {
  const c = content[lang];
  return LAB_PROJECTS.map((lab, i) => {
    const p = c.work.projects.find((x) => x.id === lab.id);
    if (!p) throw new Error(`Lab project "${lab.id}" has no entry in work.projects`);
    return {
      ...lab,
      num: String(i + 1).padStart(2, "0"),
      href: `${homeHref(lang)}projects/${lab.slug}/`,
      title: p.title,
      blurb: c.labs.blurbs[lab.id] ?? p.summary,
      summary: p.summary,
      points: p.points,
      tags: p.tags,
      kind: p.diagram,
    };
  });
}
