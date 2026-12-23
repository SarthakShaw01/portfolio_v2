"use client";

import { PROJECTS } from "@/data/projects";
import { ATTENDIQ_REVEAL_TIME_LABEL } from "@/data/upcomingProject";
import { useAttendiqRevealed } from "@/lib/useAttendiqRevealed";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { AttendiqCountdownCard } from "@/components/projects/AttendiqCountdownCard";
import { SwiftCraftCard } from "@/components/projects/SwiftCraftCard";
import { PageHeader } from "@/components/ui/SectionHeading";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function ProjectsDirectory() {
  const attendiqRevealed = useAttendiqRevealed();

  return (
    <>
      <PageHeader
        eyebrow="03 / PROJECTS"
        title="Systems shipped & in active development."
        description={
          attendiqRevealed
            ? "Live web engineering builds alongside active AI, IoT, and seven-phase Android application development—plus an occasional startup initiative for local businesses."
            : "Live web engineering builds alongside ongoing AI-assisted workflows, my upcoming major academic project unlocking on 8 March 2027, and an occasional startup initiative for local businesses."
        }
        badge={
          attendiqRevealed
            ? "1 Live · 2 In Development"
            : "1 Live · 1 Active · 1 Upcoming"
        }
      />

      <section className="bg-[#08090A] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <StaggerContainer className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} index={index} />
              </StaggerItem>
            ))}
            <StaggerItem className="md:col-span-2">
              <AttendiqCountdownCard />
            </StaggerItem>
          </StaggerContainer>

          {/* Occasional Side Venture */}
          <div className="mt-14">
            <Reveal y={14}>
              <div className="mb-5">
                <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  Side Venture / Occasional Initiative
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F4F5F3]">
                  Digital solutions for local shops
                </h2>
              </div>
            </Reveal>
            <Reveal y={16} delay={0.06}>
              <SwiftCraftCard />
            </Reveal>
          </div>

          {/* Engineering Transparency (updates automatically after 8 March 2027 kickoff) */}
          <Reveal y={14} delay={0.12}>
            <div className="obsidian-surface mt-10 rounded-sm p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                Engineering Transparency
              </p>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#969B99] sm:text-base">
                {attendiqRevealed
                  ? "The Vibe Coded Portfolio Website is live with its public source repository on GitHub. NEXA and ATTENDIQ are both currently in active development (with ATTENDIQ progressing through its seven-phase Android & Python roadmap), while SwiftCraft Studios remains an occasional side initiative helping local businesses get online."
                  : `The Vibe Coded Portfolio Website is live with its public source repository on GitHub. NEXA is currently in active development, ATTENDIQ kicks off on ${ATTENDIQ_REVEAL_TIME_LABEL}, and SwiftCraft Studios is an occasional side initiative helping local businesses get online.`}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
