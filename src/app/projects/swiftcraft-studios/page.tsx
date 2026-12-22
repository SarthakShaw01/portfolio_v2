import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  GitBranch,
  Globe,
  Info,
  Layers,
  Store,
  Target,
  Wrench,
} from "lucide-react";
import { SWIFTCRAFT_VENTURE } from "@/data/projects";
import {
  PageEnter,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "SwiftCraft Studios",
  description:
    "Details on SwiftCraft Studios — Sarthak Shaw's occasional side venture providing websites and workflow automations to help local shops go online.",
  alternates: { canonical: "/projects/swiftcraft-studios" },
};

export default function SwiftCraftStudiosPage() {
  return (
    <PageEnter>
      <div className="bg-[#08090A]">
        {/* Header banner */}
        <section className="border-b border-[#282D2B] pt-12 pb-12 sm:pt-16 sm:pb-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal y={14}>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#969B99] transition-colors hover:text-[#C5F467]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Projects</span>
              </Link>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.16em] text-[#969B99] uppercase">
                  <Store
                    className="h-3.5 w-3.5 text-[#C5F467]"
                    aria-hidden="true"
                  />
                  <span>{SWIFTCRAFT_VENTURE.category}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#C5F467]/40 bg-[#C5F467]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#C5F467] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
                  {SWIFTCRAFT_VENTURE.badge}
                </span>
              </div>

              <h1 className="mt-4 max-w-4xl font-display text-3xl font-bold tracking-tight text-[#F4F5F3] sm:text-5xl">
                {SWIFTCRAFT_VENTURE.name}
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#969B99] sm:text-lg">
                {SWIFTCRAFT_VENTURE.summary}
              </p>

              {/* Website & GitHub Showcase links */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="obsidian-surface flex items-center justify-between gap-4 rounded-sm p-4">
                  <div className="flex items-center gap-3">
                    <Globe
                      className="h-4 w-4 shrink-0 text-[#C5F467]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-[#969B99] uppercase">
                        Startup Website
                      </p>
                      <p className="mt-0.5 text-sm text-[#F4F5F3]">
                        swiftcraftstudios.in
                      </p>
                    </div>
                  </div>
                  <a
                    href={SWIFTCRAFT_VENTURE.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#C5F467] hover:underline"
                  >
                    <span>Visit</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="obsidian-surface flex items-center justify-between gap-4 rounded-sm p-4">
                  <div className="flex items-center gap-3">
                    <GitBranch
                      className="h-4 w-4 shrink-0 text-[#C5F467]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-[#969B99] uppercase">
                        GitHub Showcase
                      </p>
                      <p className="mt-0.5 text-sm text-[#F4F5F3]">
                        SarthakShaw01/swiftcraft-showcase
                      </p>
                    </div>
                  </div>
                  <a
                    href={SWIFTCRAFT_VENTURE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#C5F467] hover:underline"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Detailed sections */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              <Reveal y={16}>
                <div className="obsidian-card h-full rounded-sm p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                    <Wrench className="h-4 w-4" aria-hidden="true" />
                    <span>Problem Statement</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#F4F5F3]/90 sm:text-base">
                    {SWIFTCRAFT_VENTURE.problemStatement}
                  </p>
                </div>
              </Reveal>

              <Reveal y={16} delay={0.08}>
                <div className="obsidian-card h-full rounded-sm p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                    <Target className="h-4 w-4" aria-hidden="true" />
                    <span>Objective</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#F4F5F3]/90 sm:text-base">
                    {SWIFTCRAFT_VENTURE.objective}
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal y={16}>
              <div className="obsidian-surface rounded-sm p-6 sm:p-8">
                <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Digital Solutions Focus</span>
                </div>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#969B99] sm:text-base">
                  {SWIFTCRAFT_VENTURE.servicesOverview}
                </p>

                <StaggerContainer className="mt-6 grid gap-4 md:grid-cols-3">
                  {SWIFTCRAFT_VENTURE.serviceNodes.map((node, idx) => (
                    <StaggerItem key={node.label}>
                      <div className="flex h-full flex-col justify-between rounded-sm border border-[#282D2B] bg-[#08090A] p-5">
                        <div>
                          <span className="font-mono text-[11px] text-[#C5F467]">
                            FOCUS 0{idx + 1}
                          </span>
                          <h2 className="mt-2 font-display text-lg font-bold text-[#F4F5F3]">
                            {node.label}
                          </h2>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#969B99] sm:text-sm">
                          {node.detail}
                        </p>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </Reveal>

            <div className="grid gap-6 md:grid-cols-2">
              <Reveal y={16}>
                <div className="obsidian-card h-full rounded-sm p-6 sm:p-8">
                  <h2 className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                    My Role &amp; Contribution
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F4F5F3]/90">
                    {SWIFTCRAFT_VENTURE.contribution.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5F467]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal y={16} delay={0.08}>
                <div className="obsidian-surface h-full rounded-sm border-[#C5F467]/30 p-6 sm:p-8">
                  <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                    <Info className="h-4 w-4" aria-hidden="true" />
                    <span>Activity Cadence &amp; Transparency</span>
                  </div>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#969B99]">
                    {SWIFTCRAFT_VENTURE.activityTransparency.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5F467]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>
    </PageEnter>
  );
}
