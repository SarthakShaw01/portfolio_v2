export type ProjectStatus = "IN DEVELOPMENT" | "LIVE";

export interface ProjectTechnology {
  name: string;
  stage: "Core / Active" | "Planned Integration";
  role: string;
}

export interface ProjectItem {
  slug: "nexa" | "portfolio-v2";
  href: string;
  title: string;
  shortTitle: string;
  status: ProjectStatus;
  category: string;
  tagline: string;
  summary: string;
  problemStatement: string;
  objective: string;
  architectureOverview: string;
  architectureNodes: {
    label: string;
    detail: string;
  }[];
  technologies: ProjectTechnology[];
  implementedFeatures: string[];
  contribution: string[];
  challenges: string[];
  futurePlans: string[];
  repositoryUrl: string | null;
  liveDemoUrl: string | null;
  screenshotsNote: string;
}

export const SWIFTCRAFT_VENTURE = {
  slug: "swiftcraft-studios",
  href: "/projects/swiftcraft-studios",
  name: "SwiftCraft Studios",
  badge: "SIDE VENTURE · OCCASIONAL",
  category: "Local Business Digitalization",
  tagline:
    "An occasional side-hustle initiative helping local shops go online through practical websites and custom workflow automations.",
  summary:
    "SwiftCraft Studios is my occasional startup / side-hustle initiative focused on delivering practical digital solutions—business websites and lightweight automations—to help local shops establish an online presence.",
  problemStatement:
    "Many neighborhood and local shops rely solely on walk-in traffic and manual customer communication, lacking an affordable, clean online storefront or simple digital automation.",
  objective:
    "Build straightforward websites and practical business automations that make it easy for local shops to go online and handle customer interactions efficiently.",
  servicesOverview:
    "Worked on occasionally alongside my B.Tech CSBS coursework, SwiftCraft Studios explores end-to-end delivery from simple business sites to tailored customer workflow automations.",
  serviceNodes: [
    {
      label: "Local Shop Websites",
      detail:
        "Clean, mobile-friendly websites giving neighborhood businesses a clear online presence and catalog visibility.",
    },
    {
      label: "Workflow Automations",
      detail:
        "Practical automation experiments (including messaging & customer inquiry workflows) built as occasional side projects.",
    },
    {
      label: "Showcase & Codebase",
      detail:
        "Public showcase hosted at swiftcraftstudios.in with source artifacts maintained in the swiftcraft-showcase repository.",
    },
  ],
  contribution: [
    "Initiated SwiftCraft Studios as an occasional side venture alongside full-time undergraduate studies.",
    "Handling website creation, automation prototyping, and digital onboarding concepts for local shop use cases.",
  ],
  activityTransparency: [
    "Worked on rarely / occasionally as a side hustle—my primary engineering focus remains my B.Tech CSBS degree, NEXA, and upcoming ATTENDIQ development.",
    "Built to apply practical software and business-systems thinking to real local business needs.",
  ],
  websiteUrl: "https://www.swiftcraftstudios.in/",
  githubUrl: "https://github.com/SarthakShaw01/swiftcraft-showcase",
  offerings: ["Shop Websites", "Business Automations", "Online Presence"],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "nexa",
    href: "/projects/nexa",
    title: "NEXA — Personal AI Assistant",
    shortTitle: "NEXA",
    status: "IN DEVELOPMENT",
    category: "AI Systems & Connected IoT",
    tagline:
      "An ongoing personal AI assistant project exploring intelligent interactions, automation, and connected systems.",
    summary:
      "NEXA is a personal engineering initiative designed to bring conversational AI, backend task orchestration, and lightweight IoT device communication together under one modular system.",
    problemStatement:
      "Everyday personal workflows and local hardware devices often live in disconnected silos—conversational AI tools sit in browser tabs, while custom IoT hardware relies on isolated scripts without a unified command layer.",
    objective:
      "Design and incrementally build a modular personal assistant capable of interpreting natural-language intent, routing structured tasks through a Python API backend, and communicating with connected ESP32 hardware over MQTT.",
    architectureOverview:
      "NEXA is structured around a decoupled service model so individual modules can be developed and tested independently as the system matures.",
    architectureNodes: [
      {
        label: "Client Interface (Planned / Exploring)",
        detail: "React-based web dashboard for monitoring assistant state and interactions.",
      },
      {
        label: "API Orchestrator",
        detail: "FastAPI service in Python handling request validation, routing, and assistant logic.",
      },
      {
        label: "Intelligence Layer",
        detail: "OpenAI API & structured prompt engineering for intent parsing and responses.",
      },
      {
        label: "Device Telemetry & Control",
        detail: "MQTT broker messaging bridging backend commands to ESP32 microcontrollers.",
      },
    ],
    technologies: [
      {
        name: "Python",
        stage: "Core / Active",
        role: "Primary backend language for assistant orchestration and scripting.",
      },
      {
        name: "FastAPI",
        stage: "Core / Active",
        role: "Lightweight asynchronous REST API framework for service endpoints.",
      },
      {
        name: "OpenAI API",
        stage: "Core / Active",
        role: "Natural-language reasoning and conversational response generation.",
      },
      {
        name: "MQTT",
        stage: "Planned Integration",
        role: "Publish/subscribe messaging layer for connected IoT commands.",
      },
      {
        name: "ESP32",
        stage: "Planned Integration",
        role: "Microcontroller hardware node for physical device automation.",
      },
      {
        name: "React",
        stage: "Planned Integration",
        role: "Interactive frontend console under exploration for UI control.",
      },
    ],
    implementedFeatures: [
      "Core problem framing and modular multi-layer system architecture definition.",
      "Initial Python & FastAPI service experimentation for handling structured assistant prompts.",
      "Prompt-design experiments for predictable intent and response formatting.",
    ],
    contribution: [
      "Sole designer and developer responsible for architecture planning, backend prototyping, and hardware-software integration research.",
      "Iteratively testing OpenAI API prompt structures alongside FastAPI endpoints and MQTT messaging patterns.",
    ],
    challenges: [
      "Keeping latency low and responses reliable between natural-language LLM outputs and deterministic hardware/automation triggers.",
      "Designing clean separation between the AI reasoning layer and local IoT device state so modules stay testable.",
    ],
    futurePlans: [
      "Complete reliable end-to-end MQTT command dispatch from FastAPI to ESP32 nodes.",
      "Introduce structured tool/function routing with persistent conversation context.",
      "Build out a dedicated React control interface and publish clean source documentation once core milestones stabilize.",
    ],
    repositoryUrl: null,
    liveDemoUrl: null,
    screenshotsNote:
      "System architecture diagrams and live interface screenshots will be published once the core modules reach their first stable milestone.",
  },
  {
    slug: "portfolio-v2",
    href: "/projects/portfolio-v2",
    title: "Vibe Coded Portfolio Website",
    shortTitle: "Portfolio v2",
    status: "LIVE",
    category: "Web Engineering & Motion UI",
    tagline:
      "My personal developer portfolio website built through AI-assisted ('vibe coding') workflows with custom Obsidian theming, interactive animations, and ATS resume tooling.",
    summary:
      "Vibe Coded Portfolio Website (portfolio_v2) is my production personal portfolio for sarthakshaw.in—designed and iterated with AI-assisted coding workflows to combine recruiter-ready information architecture, custom motion design, and responsive performance.",
    problemStatement:
      "Standard student templates look generic, mix unrelated sections onto a single page, and fail to communicate engineering rigor or authentic academic progress within the first few seconds.",
    objective:
      "Build a multi-route, placement-ready personal portfolio with an art-directed Obsidian dark identity, interactive scroll and pointer animations, verified academic/project transparency, and an ATS-friendly downloadable resume.",
    architectureOverview:
      "Structured as a modular Next.js App Router codebase separating typed portfolio data, reusable motion primitives, interactive client widgets, and server-side API validation.",
    architectureNodes: [
      {
        label: "Multi-Route App Shell",
        detail:
          "Dedicated routes with persistent header/footer chrome, mobile drawer navigation, and per-page SEO metadata.",
      },
      {
        label: "Motion & Audio Layer",
        detail:
          "Scroll-reactive skills marquee, timeline tracker, canvas cursor/touch particle trail, pond ripples, and Web Audio synth.",
      },
      {
        label: "Typed Data & ATS PDF",
        detail:
          "Centralized verified profile/project records plus automated single-page white-background PDF generation via PDFKit.",
      },
      {
        label: "Contact API & Security",
        detail:
          "Zod-validated POST /api/contact endpoint with honeypot spam trap, rate limiting, Resend delivery, and strict security headers.",
      },
    ],
    technologies: [
      {
        name: "Next.js",
        stage: "Core / Active",
        role: "App Router architecture, static prerendering, metadata, and API route handlers.",
      },
      {
        name: "TypeScript",
        stage: "Core / Active",
        role: "Strict type safety across portfolio data, components, and API validation.",
      },
      {
        name: "Tailwind CSS",
        stage: "Core / Active",
        role: "Obsidian design tokens, responsive grids, and print-ready resume styling.",
      },
      {
        name: "Motion",
        stage: "Core / Active",
        role: "Scroll-linked marquee, timeline progress tracking, and reduced-motion support.",
      },
      {
        name: "HTML5 & CSS3",
        stage: "Core / Active",
        role: "Semantic landmarks, accessible forms, and GPU-composited animations.",
      },
      {
        name: "Vercel & GitHub",
        stage: "Core / Active",
        role: "Version control at SarthakShaw01/portfolio_v2 and production hosting for sarthakshaw.in.",
      },
    ],
    implementedFeatures: [
      "Independent routes including Home, About, Skills, Projects, Education, Experience, Achievements, Resume, and Contact.",
      "Scroll-reactive 3-row infinite technology marquee with scroll-velocity reversal.",
      "Scroll-driven Obsidian Education timeline and scheduled auto-reveal countdown for ATTENDIQ.",
      "Canvas cursor/touch particle trail, concentric click ripples, Web Audio ambient synth + UI SFX, and single-page ATS PDF resume.",
    ],
    contribution: [
      "Directed the creative vision, information architecture, content verification, and iterative AI-assisted ('vibe coding') development workflow.",
      "Reviewed, tested, and refined responsiveness across desktop and mobile viewports, accessibility landmarks, and deployment configuration.",
    ],
    challenges: [
      "Balancing rich interactive animations (marquee, scroll timeline, canvas particle trail, and Web Audio) with zero horizontal overflow and smooth mobile performance.",
      "Maintaining strict content accuracy—displaying only verified education, skills, and genuine in-development project statuses.",
    ],
    futurePlans: [
      "Continue updating project case studies with live repositories and screenshots as NEXA and ATTENDIQ reach stable milestones.",
      "Add verified certifications, workshop records, and competitive programming milestones as earned.",
    ],
    repositoryUrl: "https://github.com/SarthakShaw01/portfolio_v2",
    liveDemoUrl: "https://sarthakshaw.in",
    screenshotsNote:
      "You are currently browsing the live Vibe Coded Portfolio Website; source code is publicly available on GitHub.",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
