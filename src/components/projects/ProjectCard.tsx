"use client";

import Link from "next/link";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { TiltCard } from "@/components/motion/MotionPrimitives";

export function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  return (
    <TiltCard>
      <article className="group obsidian-card obsidian-interactive flex h-full flex-col justify-between overflow-hidden rounded-sm p-6 sm:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#C5F467] transition-transform duration-300 group-hover:scale-x-100"
        />
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs tracking-[0.16em] text-[#969B99]">
              0{index + 1} / {project.category.toUpperCase()}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#C5F467]/35 bg-[#C5F467]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#C5F467] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
              {project.status}
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#F4F5F3] transition-colors group-hover:text-[#C5F467] sm:text-[1.65rem]">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#969B99] sm:text-base">
            {project.tagline}
          </p>

          {project.technologies.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech.name}
                  className="rounded-sm border border-[#282D2B] bg-[#101214] px-2.5 py-1 font-mono text-[11px] text-[#F4F5F3]"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-6 rounded-sm border border-[#282D2B] bg-[#101214] px-3 py-2 font-mono text-xs text-[#969B99]">
              Architecture & integrations actively being documented
            </p>
          )}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#282D2B] pt-5">
          {project.repositoryUrl ? (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C5F467] hover:underline"
            >
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub Repo</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#969B99]">
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Repo not public yet</span>
            </span>
          )}

          <Link
            href={project.href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4F5F3] transition-colors group-hover:text-[#C5F467]"
          >
            <span>Inspect Project</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </TiltCard>
  );
}
