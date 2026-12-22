import {
  siC,
  siCplusplus,
  siCss,
  siDocker,
  siEspressif,
  siGit,
  siGithub,
  siHtml5,
  siMqtt,
  siPython,
  siVercel,
} from "simple-icons";
import type { TechId } from "@/data/skills";

interface LogoSpec {
  path?: string;
  color: string;
  custom?: "java" | "vscode" | "openai" | "prompt" | "ml";
}

const LOGO_MAP: Record<TechId, LogoSpec> = {
  c: { path: siC.path, color: `#${siC.hex}` },
  cpp: { path: siCplusplus.path, color: `#${siCplusplus.hex}` },
  java: { custom: "java", color: "#F89820" },
  python: { path: siPython.path, color: `#${siPython.hex}` },
  html5: { path: siHtml5.path, color: `#${siHtml5.hex}` },
  css3: { path: siCss.path, color: "#7E57C2" },
  git: { path: siGit.path, color: `#${siGit.hex}` },
  github: { path: siGithub.path, color: "#F4F5F3" },
  vscode: { custom: "vscode", color: "#007ACC" },
  docker: { path: siDocker.path, color: "#2496ED" },
  vercel: { path: siVercel.path, color: "#F4F5F3" },
  openai: { custom: "openai", color: "#10A37F" },
  "prompt-engineering": { custom: "prompt", color: "#C5F467" },
  "machine-learning": { custom: "ml", color: "#38BDF8" },
  esp32: { path: siEspressif.path, color: `#${siEspressif.hex}` },
  mqtt: { path: siMqtt.path, color: "#A855F7" },
};

export function TechLogo({
  id,
  className = "h-7 w-7",
}: {
  id: TechId;
  className?: string;
}) {
  const spec = LOGO_MAP[id];

  if (spec.path) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
        style={{ color: spec.color }}
      >
        <path d={spec.path} />
      </svg>
    );
  }

  if (spec.custom === "vscode") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M17.58 2.24L9.45 9.66L4.63 6.02L2.5 7.09V16.91L4.63 17.98L9.45 14.34L17.58 21.76L21.5 19.86V4.14L17.58 2.24ZM17.5 16.45L11.78 12L17.5 7.55V16.45Z"
          fill="#007ACC"
        />
      </svg>
    );
  }

  if (spec.custom === "java") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M8.85 17.48C7.17 17.95 9.88 18.92 12.01 18.67C12.78 18.58 13.56 18.39 14.24 18.08C13.18 17.85 11.79 17.64 8.85 17.48ZM15.56 15.89C13.68 16.57 10.67 16.53 8.98 16.01C7.42 15.52 9.45 14.84 9.45 14.84C8.1 14.95 6.82 15.61 7.6 16.39C9.15 17.93 15.96 17.13 17.07 15.72C17.07 15.72 16.32 15.62 15.56 15.89ZM16.82 13.73C16.82 13.73 17.51 14.29 16.06 14.74C13.3 15.58 5.95 15.84 4.89 14.8C4.48 14.4 5.58 13.9 6.06 13.79C6.55 13.68 6.83 13.7 6.83 13.7C5.93 13.06 2.86 14.95 5.14 15.7C10.97 17.6 18.58 15.32 16.82 13.73ZM17.61 11.41C17.61 11.41 18.88 11.16 19.38 11.9C20.23 13.16 17.98 14.94 17.02 15.3C17.02 15.3 18.61 13.8 18.14 12.76C17.77 11.96 16.65 12.07 16.65 12.07L17.61 11.41Z"
          fill="#5382A1"
        />
        <path
          d="M12.92 10.76C11.97 9.64 13.86 8.39 14.42 6.86C14.94 5.45 14.26 4.02 12.96 3C13.73 4.38 13.08 5.51 12.05 6.62C10.93 7.82 10.42 9.01 11.48 10.44C12.01 11.16 12.69 11.58 12.92 10.76ZM15.17 11.35C14.46 10.67 15.22 9.75 15.8 8.95C16.34 8.19 16.58 7.36 16.09 6.5C16.2 7.5 15.27 8.15 14.54 8.91C13.76 9.72 13.48 10.7 14.5 11.49C14.79 11.71 15.36 11.53 15.17 11.35Z"
          fill="#F89820"
        />
        <path
          d="M18.35 19.65C14.25 20.43 9.21 20.34 6.23 19.51C5.1 19.2 6.63 18.78 6.63 18.78C4.48 18.92 3.31 19.62 4.37 20.23C7.22 21.86 15.78 21.62 18.96 20.13C19.58 19.84 18.97 19.53 18.35 19.65Z"
          fill="#5382A1"
        />
      </svg>
    );
  }

  if (spec.custom === "openai") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
        style={{ color: spec.color }}
      >
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.52 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.2 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.08Zm-9.02 12.61a4.47 4.47 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.06v5.58a4.5 4.5 0 0 1-4.49 4.49ZM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.85-5.84-3.38 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.67Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86 6.29 11.7a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.39.68Zm1.1-2.36 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5Z" />
      </svg>
    );
  }

  if (spec.custom === "prompt") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
        style={{ color: spec.color }}
      >
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M7.5 9.5L10.5 12L7.5 14.5" />
        <path d="M12.5 14.5H16.5" />
      </svg>
    );
  }

  // Machine Learning geometric neural node mark
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={{ color: spec.color }}
    >
      <circle cx="5" cy="7" r="2" />
      <circle cx="5" cy="17" r="2" />
      <circle cx="12" cy="12" r="2.2" />
      <circle cx="19" cy="7" r="2" />
      <circle cx="19" cy="17" r="2" />
      <path d="M6.8 8L10.1 10.6M6.8 16L10.1 13.4M13.9 10.6L17.2 8M13.9 13.4L17.2 16" />
    </svg>
  );
}
