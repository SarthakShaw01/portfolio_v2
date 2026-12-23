"use client";

import Link from "next/link";
import { BookOpen, Code2, Cpu, Store } from "lucide-react";
import { useAttendiqRevealed } from "@/lib/useAttendiqRevealed";
import { ATTENDIQ_REVEAL_TIME_LABEL } from "@/data/upcomingProject";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function ExperienceTracks() {
  const attendiqRevealed = useAttendiqRevealed();

  const tracks = [
    {
      icon: Code2,
      label: "TRACK 01 / INDEPENDENT BUILDS",
      title: "Personal Software, Web & Mobile Engineering",
      period: "Ongoing",
      description: attendiqRevealed
        ? "Architecting and building personal and academic software—including my live Vibe Coded Portfolio Website (portfolio_v2), NEXA (personal AI assistant), and ATTENDIQ (7-phase Android & Python academic attendance system, now active)."
        : `Architecting and building personal software—including my live Vibe Coded Portfolio Website (portfolio_v2) and NEXA (personal AI assistant)—with my major academic Android app ATTENDIQ scheduled for kickoff on ${ATTENDIQ_REVEAL_TIME_LABEL}.`,
      highlights: [
        "Shipped sarthakshaw.in (portfolio_v2) with Next.js App Router, TypeScript, Motion animations, and ATS PDF generation.",
        "Prototyping Python backend services, FastAPI routing, and OpenAI API prompt structures for NEXA.",
        attendiqRevealed
          ? "Actively executing ATTENDIQ across seven structured development phases (Flutter, Dart, Python & REST API)."
          : `Preparing ATTENDIQ's seven-phase Android & Python engineering roadmap ahead of its ${ATTENDIQ_REVEAL_TIME_LABEL} kickoff.`,
      ],
    },
    {
      icon: Store,
      label: "TRACK 02 / OCCASIONAL SIDE VENTURE",
      title: "SwiftCraft Studios — Local Shop Digital Solutions",
      period: "Occasional Side Hustle",
      description:
        "An occasional side-hustle initiative helping neighborhood and local shops establish an online presence through tailored business websites and workflow automations.",
      highlights: [
        "Translating practical local shop needs into clean, mobile-friendly websites and inquiry automations.",
        "Maintaining public project showcase and codebase artifacts at swiftcraftstudios.in and SarthakShaw01/swiftcraft-showcase.",
        "Worked on rarely alongside full-time B.Tech CSBS coursework and primary personal engineering builds.",
      ],
    },
    {
      icon: BookOpen,
      label: "TRACK 03 / ACADEMIC PRACTICALS & DSA",
      title: "B.Tech CSBS Coursework & Algorithmic Practice",
      period: "2025 — Present",
      description:
        "Applying core computer science fundamentals across university lab exercises, structured academic coursework at Academy of Technology, and problem solving on LeetCode.",
      highlights: [
        "Implementing foundational algorithms and data structures in C, C++, and Java.",
        "Practicing algorithmic problem solving and coding consistency via LeetCode (SarthakShaw07).",
        "Studying relational database modeling, mathematics, and business systems alignment.",
      ],
    },
    {
      icon: Cpu,
      label: "TRACK 04 / TECHNICAL EXPLORATION",
      title: "AI Workflows & Connected IoT Prototyping",
      period: "Ongoing Exploration",
      description:
        "Self-directed exploration into how modern AI APIs and lightweight IoT communication protocols interact across software and hardware boundaries.",
      highlights: [
        "Experimenting with structured prompt engineering for deterministic application behavior.",
        "Investigating ESP32 microcontrollers and MQTT pub/sub messaging patterns.",
        "Managing development workflows with Git, GitHub, VS Code, Docker, and Vercel.",
      ],
    },
  ] as const;

  return (
    <StaggerContainer className="space-y-6">
      {tracks.map((track) => {
        const Icon = track.icon;
        return (
          <StaggerItem key={track.title}>
            <article className="obsidian-card rounded-sm p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#282D2B] pb-5">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#282D2B] bg-[#101214] text-[#C5F467]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs tracking-[0.15em] text-[#C5F467] uppercase">
                      {track.label}
                    </p>
                    <h2 className="mt-1.5 font-display text-xl font-bold text-[#F4F5F3] sm:text-2xl">
                      {track.title}
                    </h2>
                  </div>
                </div>
                <span className="rounded-sm border border-[#282D2B] bg-[#101214] px-3 py-1 font-mono text-xs text-[#969B99]">
                  {track.period}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#969B99] sm:text-base">
                {track.description}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#F4F5F3]/90">
                {track.highlights.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5F467]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {track.label.includes("INDEPENDENT") ? (
                <div className="mt-5 border-t border-[#282D2B] pt-4">
                  <Link
                    href="/projects"
                    className="font-mono text-xs text-[#C5F467] hover:underline"
                  >
                    Inspect active &amp; upcoming builds →
                  </Link>
                </div>
              ) : null}
            </article>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}
