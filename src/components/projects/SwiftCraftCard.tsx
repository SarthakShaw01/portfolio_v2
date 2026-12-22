import Link from "next/link";
import { ArrowUpRight, FolderGit2, Globe, Store } from "lucide-react";
import { SWIFTCRAFT_VENTURE } from "@/data/projects";

export function SwiftCraftCard() {
  return (
    <article className="obsidian-surface obsidian-interactive rounded-sm p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.16em] text-[#969B99] uppercase">
              <Store className="h-3.5 w-3.5 text-[#C5F467]" aria-hidden="true" />
              <span>{SWIFTCRAFT_VENTURE.category}</span>
            </span>
            <span className="rounded-sm border border-[#282D2B] bg-[#08090A] px-2.5 py-0.5 font-mono text-[11px] tracking-wider text-[#C5F467] uppercase">
              {SWIFTCRAFT_VENTURE.badge}
            </span>
          </div>

          <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#F4F5F3] sm:text-2xl">
            {SWIFTCRAFT_VENTURE.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#969B99] sm:text-base">
            {SWIFTCRAFT_VENTURE.tagline}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {SWIFTCRAFT_VENTURE.offerings.map((item) => (
              <span
                key={item}
                className="rounded-sm border border-[#282D2B] bg-[#08090A] px-2.5 py-1 font-mono text-[11px] text-[#F4F5F3]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <Link
            href={SWIFTCRAFT_VENTURE.href}
            className="group inline-flex items-center gap-2 rounded-sm bg-[#C5F467] px-4 py-2.5 text-sm font-semibold text-[#08090A] transition-colors hover:bg-[#d4fa85]"
          >
            <span>Inspect Details</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <a
            href={SWIFTCRAFT_VENTURE.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-sm border border-[#282D2B] bg-[#08090A] px-4 py-2.5 text-sm font-medium text-[#F4F5F3] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>Visit Website</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 opacity-70"
              aria-hidden="true"
            />
          </a>

          <a
            href={SWIFTCRAFT_VENTURE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-sm border border-[#282D2B] bg-[#08090A] px-4 py-2.5 text-sm font-medium text-[#F4F5F3] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
          >
            <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            <span>GitHub Showcase</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 opacity-70"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
