import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, Store } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PageHeader } from "@/components/ui/SectionHeading";
import { SwiftCraftCard } from "@/components/projects/SwiftCraftCard";
import { ExperienceTracks } from "@/components/experience/ExperienceTracks";
import { PageEnter, Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Independent software builds, SwiftCraft Studios side venture, B.Tech CSBS academic practicals, and LeetCode problem solving by Sarthak Shaw.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <PageEnter>
      <PageHeader
        eyebrow="04 / EXPERIENCE"
        title="Hands-on engineering & technical exploration."
        description="I am currently a 2nd-year B.Tech student seeking my first formal industry internship. Below is an accurate record of my independent builds, occasional side venture, academic practical work, and self-directed exploration."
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
                  I have not held formal corporate employment yet. All tracks
                  below represent independent personal engineering, an occasional
                  local-business side initiative (SwiftCraft Studios), academic
                  lab work, and active technical exploration rather than prior
                  corporate jobs.
                </p>
              </div>
            </div>
          </Reveal>

          <ExperienceTracks />

          <Reveal y={14}>
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                <Store className="h-4 w-4" aria-hidden="true" />
                <span>Side Initiative Details</span>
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
