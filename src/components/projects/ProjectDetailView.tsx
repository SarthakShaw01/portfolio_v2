import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Cpu,
  GitBranch,
  Globe,
  ImageIcon,
  Layers,
  Target,
  Wrench,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function ProjectDetailView({ project }: { project: ProjectItem }) {
  return (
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
              <span className="font-mono text-xs tracking-[0.16em] text-[#969B99] uppercase">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#C5F467]/40 bg-[#C5F467]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#C5F467] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
                {project.status}
              </span>
            </div>

            <h1 className="mt-4 max-w-4xl font-display text-3xl font-bold tracking-tight text-[#F4F5F3] sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#969B99] sm:text-lg">
              {project.summary}
            </p>

            {/* Honest repository & demo status cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="obsidian-surface flex items-center justify-between gap-4 rounded-sm p-4">
                <div className="flex items-center gap-3">
                  <GitBranch
                    className="h-4 w-4 shrink-0 text-[#C5F467]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#969B99] uppercase">
                      GitHub Repository
                    </p>
                    <p className="mt-0.5 text-sm text-[#F4F5F3]">
                      {project.repositoryUrl
                        ? "Available on GitHub"
                        : "Repository not publicly available yet"}
                    </p>
                  </div>
                </div>
                {project.repositoryUrl ? (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#C5F467] hover:underline"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              <div className="obsidian-surface flex items-center justify-between gap-4 rounded-sm p-4">
                <div className="flex items-center gap-3">
                  <Globe
                    className="h-4 w-4 shrink-0 text-[#C5F467]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#969B99] uppercase">
                      Live Demo
                    </p>
                    <p className="mt-0.5 text-sm text-[#F4F5F3]">
                      {project.liveDemoUrl
                        ? "Live deployment active"
                        : "Not deployed yet (active development)"}
                    </p>
                  </div>
                </div>
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#C5F467] hover:underline"
                  >
                    <span>Visit</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main structured breakdown */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-5 sm:px-8">
          {/* Problem & Objective */}
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal y={16}>
              <div className="obsidian-card h-full rounded-sm p-6 sm:p-8">
                <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                  <span>Problem Statement</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#F4F5F3]/90 sm:text-base">
                  {project.problemStatement}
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
                  {project.objective}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Architecture */}
          <Reveal y={16}>
            <div className="obsidian-surface rounded-sm p-6 sm:p-8">
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>System Architecture</span>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#969B99] sm:text-base">
                {project.architectureOverview}
              </p>

              <StaggerContainer className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {project.architectureNodes.map((node, idx) => (
                  <StaggerItem key={node.label}>
                    <div className="flex h-full flex-col justify-between rounded-sm border border-[#282D2B] bg-[#08090A] p-4">
                      <div>
                        <span className="font-mono text-[11px] text-[#C5F467]">
                          LAYER 0{idx + 1}
                        </span>
                        <h3 className="mt-2 font-display text-base font-bold text-[#F4F5F3]">
                          {node.label}
                        </h3>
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

          {/* Technology Stack */}
          <Reveal y={16}>
            <div className="obsidian-surface rounded-sm p-6 sm:p-8">
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>Technology Stack & Implementation Status</span>
              </div>

              {project.technologies.length > 0 ? (
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {project.technologies.map((tech) => (
                    <div
                      key={tech.name}
                      className="rounded-sm border border-[#282D2B] bg-[#171A1C] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-[#F4F5F3]">
                          {tech.name}
                        </h3>
                        <span
                          className={`rounded-sm px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase ${
                            tech.stage === "Core / Active"
                              ? "border border-[#C5F467]/40 bg-[#C5F467]/10 text-[#C5F467]"
                              : "border border-[#282D2B] bg-[#101214] text-[#969B99]"
                          }`}
                        >
                          {tech.stage}
                        </span>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#969B99] sm:text-sm">
                        {tech.role}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-sm border border-[#282D2B] bg-[#08090A] p-5">
                  <p className="text-sm leading-relaxed text-[#969B99]">
                    Specific libraries, APIs, and service integrations are still
                    under active engineering evaluation and will only be listed
                    once implemented and verified.
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          {/* Implemented Features + Contribution + Challenges */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Reveal y={16}>
              <div className="obsidian-card h-full rounded-sm p-6">
                <h2 className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  Implemented & Current Progress
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F4F5F3]/90">
                  {project.implementedFeatures.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5F467]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal y={16} delay={0.07}>
              <div className="obsidian-card h-full rounded-sm p-6">
                <h2 className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  My Contribution
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F4F5F3]/90">
                  {project.contribution.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5F467]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal y={16} delay={0.14}>
              <div className="obsidian-card h-full rounded-sm p-6">
                <h2 className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  Development Challenges
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F4F5F3]/90">
                  {project.challenges.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5F467]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Screenshots placeholder & Future Plans */}
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal y={16}>
              <div className="obsidian-surface flex h-full flex-col justify-between rounded-sm border-dashed p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#969B99] uppercase">
                    <ImageIcon className="h-4 w-4 text-[#C5F467]" aria-hidden="true" />
                    <span>Screenshots & Media</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#969B99] sm:text-base">
                    {project.screenshotsNote}
                  </p>
                </div>
                <p className="mt-6 font-mono text-[11px] tracking-wider text-[#969B99] uppercase">
                  Status: Pending verified milestone captures
                </p>
              </div>
            </Reveal>

            <Reveal y={16} delay={0.08}>
              <div className="obsidian-card h-full rounded-sm p-6 sm:p-8">
                <h2 className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  Future Development Plans
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F4F5F3]/90">
                  {project.futurePlans.map((plan) => (
                    <li key={plan} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5F467]" />
                      <span>{plan}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
