"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  CalendarClock,
  FolderGit2,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { useAttendiqRevealed } from "@/lib/useAttendiqRevealed";
import { ATTENDIQ_REVEAL_TIME_LABEL } from "@/data/upcomingProject";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function EducationHighlightsGrid() {
  const attendiqRevealed = useAttendiqRevealed();

  const highlights = [
    {
      category: attendiqRevealed
        ? "Major Academic Project · In Development"
        : "Relevant Academic Project · Upcoming",
      title: "ATTENDIQ — Intelligent Academic Attendance & Productivity System",
      detail: attendiqRevealed
        ? "Major Android mobile application (Flutter, Dart & Python) actively progressing through its seven-phase development roadmap."
        : `Major Android mobile application (Flutter, Dart & Python) scheduled for development kickoff on ${ATTENDIQ_REVEAL_TIME_LABEL}.`,
      href: "/projects/attendiq",
      linkLabel: attendiqRevealed ? "Inspect Project" : "View Countdown",
      icon: attendiqRevealed ? Smartphone : CalendarClock,
    },
    {
      category: "Active Personal Engineering",
      title: "NEXA & Vibe Coded Portfolio Website",
      detail:
        "Applying classroom programming and system design concepts to my live portfolio architecture and ongoing AI assistant builds.",
      href: "/projects",
      linkLabel: "Explore Projects",
      icon: FolderGit2,
    },
    {
      category: "Verified Extracurricular",
      title: "Shotokan Karate — Black Belt",
      detail:
        "Long-term martial arts discipline supporting consistency, focus, and structured execution in engineering study.",
      href: "/achievements",
      linkLabel: "View Achievement",
      icon: Award,
    },
    {
      category: "Workshops, Certifications & Competitions",
      title: "Structured Record — Ready for Verified Entries",
      detail:
        "Technical workshops, developer community events, certifications, and competition outcomes will be added here as completed.",
      href: null,
      linkLabel: null,
      icon: Sparkles,
    },
  ] as const;

  return (
    <StaggerContainer className="mt-8 grid gap-4 md:grid-cols-2">
      {highlights.map((item) => {
        const Icon = item.icon;
        return (
          <StaggerItem key={item.title}>
            <article className="obsidian-surface flex h-full flex-col justify-between rounded-sm p-5 transition-colors hover:border-[#373e3b] sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#C5F467] uppercase">
                    {item.category}
                  </span>
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#969B99]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#F4F5F3]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#969B99]">
                  {item.detail}
                </p>
              </div>

              {item.href && item.linkLabel ? (
                <div className="mt-4 border-t border-[#282D2B] pt-3.5">
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#C5F467] hover:underline"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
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
