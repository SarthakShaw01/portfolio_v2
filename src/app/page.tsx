import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu, GraduationCap, Layers, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { HomeHero } from "@/components/home/HomeHero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { AttendiqCountdownCard } from "@/components/projects/AttendiqCountdownCard";
import { SwiftCraftCard } from "@/components/projects/SwiftCraftCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Sarthak Shaw | Aspiring Software Developer",
  description:
    "Explore the portfolio of Sarthak Shaw, a Computer Science and Business Systems student interested in software development, AI-powered applications and IoT.",
  alternates: { canonical: "/" },
};

const TECHNICAL_INTERESTS = [
  {
    icon: Terminal,
    title: "Software Development",
    description:
      "Writing structured, readable code in C, C++, Java, and Python while deepening my command of data structures and backend fundamentals.",
  },
  {
    icon: Cpu,
    title: "AI-Powered Applications",
    description:
      "Building practical assistants and workflow tools powered by the OpenAI API, structured prompt engineering, and applied machine learning.",
  },
  {
    icon: Layers,
    title: "Connected IoT Systems",
    description:
      "Connecting ESP32 microcontrollers and MQTT messaging with modern APIs to explore real-world hardware-software automation.",
  },
] as const;

export default function HomePage() {
  return (
    <div>
      <HomeHero />

      {/* Selected Projects Preview */}
      <section className="border-b border-[#282D2B] bg-[#08090A] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              label="01 / SELECTED WORK"
              title="Projects in active development."
              description="Practical software, AI, and business-automation builds I am engineering to turn classroom theory into real systems."
            />
            <Link
              href="/projects"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs tracking-wider text-[#C5F467] uppercase hover:underline"
            >
              <span>All Projects</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} index={index} />
              </StaggerItem>
            ))}
            <StaggerItem className="md:col-span-2">
              <AttendiqCountdownCard />
            </StaggerItem>
            <StaggerItem className="md:col-span-2">
              <SwiftCraftCard />
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Technical Interests Preview */}
      <section className="border-b border-[#282D2B] bg-[#101214] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              label="02 / TECHNICAL INTERESTS"
              title="Where software meets intelligent & connected systems."
              description="My current technical focus spans core programming languages, applied AI workflows, and lightweight IoT communication."
            />
            <Link
              href="/skills"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs tracking-wider text-[#C5F467] uppercase hover:underline"
            >
              <span>Explore Full Skills Stack</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-3">
            {TECHNICAL_INTERESTS.map((interest) => {
              const Icon = interest.icon;
              return (
                <StaggerItem key={interest.title}>
                  <div className="obsidian-card obsidian-interactive group flex h-full flex-col justify-between overflow-hidden rounded-sm p-6">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#C5F467] transition-transform duration-300 group-hover:scale-x-100"
                    />
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#282D2B] bg-[#101214] text-[#C5F467] transition-transform duration-200 group-hover:scale-105 group-hover:border-[#C5F467]/50">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-[#F4F5F3] transition-colors group-hover:text-[#C5F467]">
                        {interest.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#969B99]">
                        {interest.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Education Preview */}
      <section className="bg-[#08090A] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal y={18}>
            <div className="obsidian-card rounded-sm p-6 sm:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>03 / EDUCATION PREVIEW</span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold text-[#F4F5F3] sm:text-3xl">
                    {PROFILE.education.degree} in {PROFILE.education.specialization}
                  </h2>
                  <p className="mt-2 text-base text-[#969B99]">
                    {PROFILE.education.institution} · Affiliated with{" "}
                    {PROFILE.education.university}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {PROFILE.education.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-sm border border-[#282D2B] bg-[#101214] px-3 py-1 font-mono text-xs text-[#F4F5F3]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-start gap-4 border-t border-[#282D2B] pt-6 lg:col-span-4 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div className="lg:text-right">
                    <p className="font-mono text-xs text-[#969B99] uppercase">
                      Current Standing
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-[#F4F5F3]">
                      {PROFILE.education.status}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#C5F467]">
                      {PROFILE.education.period}
                    </p>
                  </div>
                  <Link
                    href="/education"
                    className="group inline-flex items-center gap-2 rounded-sm border border-[#282D2B] bg-[#101214] px-4 py-2.5 text-sm font-medium text-[#F4F5F3] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
                  >
                    <span>Academic Timeline</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
