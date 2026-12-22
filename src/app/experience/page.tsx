import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Cpu, Info, Store } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SwiftCraftCard } from "@/components/projects/SwiftCraftCard";
import { PageHeader } from "@/components/ui/SectionHeading";
import {
  PageEnter,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Independent project engineering, academic practical work, and technical exploration by Sarthak Shaw — open to software development internships.",
  alternates: { canonical: "/experience" },
};

const HANDS_ON_TRACKS = [
  {
    icon: Code2,
    label: "TRACK 01 / INDEPENDENT BUILDS",
    title: "Personal Software & Automation Development",
    period: "Ongoing",
    description:
      "Architecting and prototyping personal applications—including NEXA (personal AI assistant) and my Vibe Coded Portfolio Website—to practice backend design, API integration, and frontend motion engineering.",
    highlights: [
      "Breaking down end-to-end user problems into modular technical components.",
      "Writing Python services and experimenting with FastAPI and OpenAI API integration.",
      "Documenting architecture decisions, constraints, and next milestones honestly.",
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
      "Implementing foundational algorithms and data structures in C, C++, and Java.",
      "Studying relational concepts and structured data modeling in Database Management.",
      "Strengthening analytical and mathematical reasoning alongside business systems thinking.",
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

export default function ExperiencePage() {
  return (
    <PageEnter>
      <PageHeader
        eyebrow="04 / EXPERIENCE"
        title="Hands-on engineering & technical exploration."
        description="I am currently a 2nd-year B.Tech student seeking my first formal industry internship. Below is an accurate record of my independent development, academic practical work, and self-directed exploration."
        badge={PROFILE.availability}
      />

      <section className="bg-[#08090A] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-5 sm:px-8">
          {/* Explicit distinction banner */}
          <Reveal y={14}>
            <div className="obsidian-surface flex items-start gap-4 rounded-sm border-[#C5F467]/30 p-5 sm:p-6">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-[#C5F467]"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  Transparency Note — Internship Readiness
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#969B99] sm:text-base">
                  I have not held formal corporate employment yet. All items
                  below represent independent personal engineering, academic lab
                  work, and active technical exploration rather than prior
                  industry jobs.
                </p>
              </div>
            </div>
          </Reveal>

          <StaggerContainer className="space-y-6">
            {HANDS_ON_TRACKS.map((track) => {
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
                <span>Side Initiative</span>
              </div>
              <SwiftCraftCard />
            </div>
          </Reveal>

          <Reveal y={14}>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#282D2B] bg-[#101214] p-6">
              <div>
                <h2 className="font-display text-lg font-bold text-[#F4F5F3]">
                  Interested in offering an internship or engineering project?
                </h2>
                <p className="mt-1 text-sm text-[#969B99]">
                  I am eager to learn, contribute consistently, and grow within
                  a collaborative engineering environment.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-sm bg-[#C5F467] px-5 py-3 text-sm font-semibold text-[#08090A] transition-colors hover:bg-[#d4fa85]"
              >
                <span>Get in Touch</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageEnter>
  );
}
