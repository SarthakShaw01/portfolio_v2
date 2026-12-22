import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Cpu, GraduationCap, Shield } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { PageHeader } from "@/components/ui/SectionHeading";
import {
  PageEnter,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Sarthak Shaw — a B.Tech Computer Science and Business Systems student at Academy of Technology exploring software development, AI, and IoT.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  {
    icon: Compass,
    title: "Learning Philosophy",
    body: "Build first principles through C, C++, Java, and Python, then test ideas in small, real prototypes where code meets practical constraints.",
  },
  {
    icon: Cpu,
    title: "AI & Connected IoT",
    body: "Exploring how OpenAI APIs, prompt engineering, and machine learning can pair with MQTT and ESP32 hardware to automate everyday tasks.",
  },
  {
    icon: GraduationCap,
    title: "CSBS Perspective",
    body: "Computer Science and Business Systems trains me to think about both technical architecture and the business workflows software serves.",
  },
  {
    icon: Shield,
    title: "Discipline Beyond Code",
    body: "Training to earn a Black Belt in Shotokan Karate reinforced consistency, composure under pressure, and deliberate incremental practice.",
  },
] as const;

export default function AboutPage() {
  return (
    <PageEnter>
      <PageHeader
        eyebrow="01 / ABOUT"
        title="Software engineering curiosity grounded in discipline."
        description="A closer look at my academic background in Computer Science & Business Systems, how I approach learning, and the systems I am working towards."
        badge={PROFILE.availability}
      />

      <section className="border-b border-[#282D2B] bg-[#08090A] py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Portrait column */}
          <div className="lg:col-span-5">
            <Reveal y={18}>
              <div className="obsidian-card overflow-hidden rounded-sm">
                <div className="relative aspect-[4/4.3] w-full bg-[#101214]">
                  <Image
                    src={PROFILE.images.about}
                    alt="Sarthak Shaw portrait in dark jacket"
                    fill
                    sizes="(max-width: 1024px) 92vw, 440px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="border-t border-[#282D2B] bg-[#101214] p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-base font-bold text-[#F4F5F3]">
                        {PROFILE.name}
                      </p>
                      <p className="font-mono text-xs text-[#969B99]">
                        {PROFILE.location}
                      </p>
                    </div>
                    <span className="rounded-sm border border-[#C5F467]/40 bg-[#C5F467]/10 px-2.5 py-1 font-mono text-[11px] text-[#C5F467]">
                      2nd Year CSBS
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-[#282D2B] pt-4">
                    <a
                      href={PROFILE.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#282D2B] bg-[#08090A] px-2.5 py-1 font-mono text-[11px] text-[#969B99] transition-colors hover:border-[#C5F467] hover:text-[#F4F5F3]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5 text-[#C5F467]" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={PROFILE.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#282D2B] bg-[#08090A] px-2.5 py-1 font-mono text-[11px] text-[#969B99] transition-colors hover:border-[#C5F467] hover:text-[#F4F5F3]"
                    >
                      <LinkedInIcon className="h-3.5 w-3.5 text-[#C5F467]" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={PROFILE.socials.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#282D2B] bg-[#08090A] px-2.5 py-1 font-mono text-[11px] text-[#969B99] transition-colors hover:border-[#C5F467] hover:text-[#F4F5F3]"
                    >
                      <LeetCodeIcon className="h-3.5 w-3.5 text-[#C5F467]" />
                      <span>LeetCode</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Narrative column */}
          <div className="space-y-8 lg:col-span-7">
            <Reveal y={16}>
              <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                Personal Introduction
              </p>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#F4F5F3]/90 sm:text-[1.05rem]">
                {PROFILE.introduction.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal y={16} delay={0.08}>
              <div className="obsidian-surface rounded-sm p-6">
                <h2 className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  Career Objective &amp; Current Focus
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#969B99] sm:text-base">
                  My near-term objective is to contribute to a software
                  engineering or product development team through an internship
                  where I can write production code, learn from experienced
                  engineers, and continue building reliable applications across
                  software, web, and AI-assisted systems. Alongside academics
                  (ICSE 78.98% → CBSE 62.20% → B.Tech CSBS), I occasionally
                  build websites and automations for local businesses under{" "}
                  <Link
                    href="/projects/swiftcraft-studios"
                    className="inline-flex items-center gap-0.5 text-[#C5F467] hover:underline"
                  >
                    <span>SwiftCraft Studios</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  .
                </p>
              </div>
            </Reveal>

            <Reveal y={16} delay={0.12}>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[#C5F467] px-5 py-3 text-sm font-semibold text-[#08090A] transition-colors hover:bg-[#d4fa85]"
                >
                  <span>Inspect Ongoing Projects</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#282D2B] bg-[#101214] px-5 py-3 text-sm font-medium text-[#F4F5F3] transition-colors hover:border-[#C5F467]"
                >
                  Explore Verified Skills
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core pillars */}
      <section className="bg-[#101214] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <StaggerContainer className="grid gap-6 sm:grid-cols-2">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <div className="obsidian-card h-full rounded-sm p-6 sm:p-8">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#282D2B] bg-[#08090A] text-[#C5F467]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 font-display text-xl font-bold text-[#F4F5F3]">
                      {pillar.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#969B99] sm:text-base">
                      {pillar.body}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    </PageEnter>
  );
}
