"use client";

import { BookOpen, Code2, Cpu, Store } from "lucide-react";
import { ATTENDIQ_REVEAL_TIME_LABEL } from "@/data/upcomingProject";
import { useAttendiqReveal } from "@/hooks/useAttendiqReveal";
import { SwiftCraftCard } from "@/components/projects/SwiftCraftCard";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function ExperienceTracksClient() {
  const isRevealed = useAttendiqReveal();

  const tracks = [
    {
      icon: Code2,
      label: "TRACK 01 / INDEPENDENT BUILDS",
      title: "Personal Software, Web & Mobile Systems",
      period: "Ongoing",
      description: isRevealed
        ? `Architecting and shipping personal builds—including my Vibe Coded Portfolio Website (sarthakshaw.in), NEXA (personal AI assistant), and ATTENDIQ (Android academic attendance system, active since ${ATTENDIQ_REVEAL_TIME_LABEL}).`
        : `Architecting and shipping personal builds—including my Vibe Coded Portfolio Website (sarthakshaw.in) and NEXA (personal AI assistant)—while preparing for the scheduled ${ATTENDIQ_REVEAL_TIME_LABEL} kickoff of ATTENDIQ.`,
      highlights: [
        "Built and deployed Vibe Coded Portfolio Website (Next.js, TypeScript, Motion, Tailwind CSS, Vercel).",
        "Prototyping Python & FastAPI services with OpenAI API integration and MQTT/ESP32 architecture in NEXA.",
        isRevealed
          ? "Executing phase-wise Flutter, Dart & Python development on ATTENDIQ for academic attendance management."
          : `Scoped a 7-phase Flutter, Dart & Python architecture for ATTENDIQ ahead of its ${ATTENDIQ_REVEAL_TIME_LABEL} launch.`,
      ],
    },
    {
      icon: BookOpen,
      label: "TRACK 02 / ACADEMIC PRACTICALS",
      title: "B.Tech CSBS Laboratory & Coursework Practice",
      period: "2025 — Present",
      description:
        "Applying core computer science fundamentals across structured lab exercises and problem-solving coursework at Academy of Technology.",
      highlights: [
        "Implementing foundational algorithms and data structures in C, C++, and Java alongside regular LeetCode practice.",
        "Studying relational concepts and structured data modeling in Database Management Systems.",
        "Strengthening analytical and mathematical reasoning alongside Computer Science & Business Systems thinking.",
      ],
    },
    {
      icon: Cpu,
      label: "TRACK 03 / TECHNICAL EXPLORATION",
      title: "AI Workflows & Connected IoT Prototyping",
      period: "Ongoing Exploration",
      description:
        "Self-directed exploration into how modern AI APIs and lightweight IoT communication protocols interact across software and hardware boundaries.",
      highlights: [
        "Experimenting with structured prompt engineering for deterministic application behavior.",
        "Investigating ESP32 microcontrollers and MQTT pub/sub messaging patterns.",
        "Managing development environments with Git, GitHub, VS Code, Docker, and Vercel.",
      ],
    },
  ] as const;

  return (
    <>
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
              </article>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <Reveal y={14}>
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
            <Store className="h-4 w-4" aria-hidden="true" />
            <span>Track 04 / Occasional Side Venture</span>
          </div>
          <SwiftCraftCard />
        </div>
      </Reveal>
    </>
  );
}
