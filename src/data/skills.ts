export type TechId =
  | "c"
  | "cpp"
  | "java"
  | "python"
  | "html5"
  | "css3"
  | "git"
  | "github"
  | "vscode"
  | "docker"
  | "vercel"
  | "openai"
  | "prompt-engineering"
  | "machine-learning"
  | "esp32"
  | "mqtt";

export interface VerifiedSkill {
  id: TechId;
  name: string;
  category:
    | "Programming"
    | "Web Fundamentals"
    | "Developer Tools"
    | "Deployment"
    | "AI & Intelligence"
    | "IoT & Connected Systems";
  summary: string;
}

export interface SkillGroup {
  category: VerifiedSkill["category"];
  label: string;
  description: string;
  items: VerifiedSkill[];
}

export const VERIFIED_SKILLS: VerifiedSkill[] = [
  // Programming
  {
    id: "c",
    name: "C",
    category: "Programming",
    summary: "Procedural programming, memory fundamentals, and algorithmic foundations.",
  },
  {
    id: "cpp",
    name: "C++",
    category: "Programming",
    summary: "Object-oriented problem solving, STL containers, and data structures.",
  },
  {
    id: "java",
    name: "Java",
    category: "Programming",
    summary: "Object-oriented design principles and core academic software modeling.",
  },
  {
    id: "python",
    name: "Python",
    category: "Programming",
    summary: "Primary scripting language for AI integrations, automation, and backend prototypes.",
  },
  // Web Fundamentals
  {
    id: "html5",
    name: "HTML5",
    category: "Web Fundamentals",
    summary: "Semantic document structure, accessible landmarks, and clean markup.",
  },
  {
    id: "css3",
    name: "CSS3",
    category: "Web Fundamentals",
    summary: "Responsive layout architecture, Flexbox/Grid, and visual precision.",
  },
  // Developer Tools
  {
    id: "git",
    name: "Git",
    category: "Developer Tools",
    summary: "Branching, commit hygiene, and collaborative version tracking.",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Developer Tools",
    summary: "Repository hosting, project workflow organization, and code tracking.",
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "Developer Tools",
    summary: "Primary code editor configured for multi-language development and debugging.",
  },
  {
    id: "docker",
    name: "Docker",
    category: "Developer Tools",
    summary: "Containerized environments for reproducible local builds and services.",
  },
  // Deployment
  {
    id: "vercel",
    name: "Vercel",
    category: "Deployment",
    summary: "Production web deployment, custom domain routing, and preview workflows.",
  },
  // AI
  {
    id: "openai",
    name: "OpenAI API",
    category: "AI & Intelligence",
    summary: "Integrating LLM capabilities into personal assistant and workflow prototypes.",
  },
  {
    id: "prompt-engineering",
    name: "Prompt Engineering",
    category: "AI & Intelligence",
    summary: "Structuring context, constraints, and outputs for reliable AI behavior.",
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    category: "AI & Intelligence",
    summary: "Exploring foundational ML concepts, model workflows, and applied intelligence.",
  },
  // IoT
  {
    id: "esp32",
    name: "ESP32",
    category: "IoT & Connected Systems",
    summary: "Wi-Fi-enabled microcontroller prototyping for hardware-software experiments.",
  },
  {
    id: "mqtt",
    name: "MQTT",
    category: "IoT & Connected Systems",
    summary: "Lightweight publish/subscribe messaging between software services and devices.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming",
    label: "01 / CORE LANGUAGES",
    description:
      "Languages I use across CSBS coursework, data structures practice, and software prototypes.",
    items: VERIFIED_SKILLS.filter((s) => s.category === "Programming"),
  },
  {
    category: "Web Fundamentals",
    label: "02 / WEB FUNDAMENTALS",
    description:
      "Foundational standards for building structured, accessible, and responsive web interfaces.",
    items: VERIFIED_SKILLS.filter((s) => s.category === "Web Fundamentals"),
  },
  {
    category: "Developer Tools",
    label: "03 / DEVELOPER TOOLING",
    description:
      "Daily workflow tools for version control, containerization, and disciplined engineering.",
    items: VERIFIED_SKILLS.filter((s) => s.category === "Developer Tools"),
  },
  {
    category: "Deployment",
    label: "04 / DEPLOYMENT",
    description:
      "Shipping web projects with reliable hosting, HTTPS, and custom domain configuration.",
    items: VERIFIED_SKILLS.filter((s) => s.category === "Deployment"),
  },
  {
    category: "AI & Intelligence",
    label: "05 / ARTIFICIAL INTELLIGENCE",
    description:
      "Applied AI building blocks powering my ongoing assistant and business automation projects.",
    items: VERIFIED_SKILLS.filter((s) => s.category === "AI & Intelligence"),
  },
  {
    category: "IoT & Connected Systems",
    label: "06 / CONNECTED HARDWARE",
    description:
      "Bridging software services with physical microcontrollers through lightweight messaging.",
    items: VERIFIED_SKILLS.filter((s) => s.category === "IoT & Connected Systems"),
  },
];

// Three distinct rows for the scroll-reactive marquee (Row 1: L->R, Row 2: R->L, Row 3: L->R on scroll down)
export const MARQUEE_ROWS: {
  id: string;
  directionOnScrollDown: 1 | -1;
  baseSpeed: number;
  items: VerifiedSkill[];
}[] = [
  {
    id: "row-core",
    directionOnScrollDown: 1, // Left -> Right on scroll down
    baseSpeed: 38,
    items: VERIFIED_SKILLS.filter((s) =>
      ["c", "cpp", "java", "python", "html5", "css3"].includes(s.id)
    ),
  },
  {
    id: "row-tooling",
    directionOnScrollDown: -1, // Right -> Left on scroll down
    baseSpeed: 42,
    items: VERIFIED_SKILLS.filter((s) =>
      ["git", "github", "vscode", "docker", "vercel"].includes(s.id)
    ),
  },
  {
    id: "row-systems",
    directionOnScrollDown: 1, // Left -> Right on scroll down
    baseSpeed: 34,
    items: VERIFIED_SKILLS.filter((s) =>
      ["openai", "prompt-engineering", "machine-learning", "esp32", "mqtt"].includes(s.id)
    ),
  },
];
