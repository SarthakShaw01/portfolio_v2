import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { LeetCodeIcon } from "@/components/ui/SocialIcons";
import { PageHeader } from "@/components/ui/SectionHeading";
import { PageEnter, Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Verified extracurricular accomplishments of Sarthak Shaw, including Shotokan Karate Black Belt.",
  alternates: { canonical: "/achievements" },
};

export default function AchievementsPage() {
  const achievement = PROFILE.achievements[0];

  return (
    <PageEnter>
      <PageHeader
        eyebrow="06 / ACHIEVEMENTS"
        title="Discipline forged over years of practice."
        description="A focused record of verified extracurricular accomplishment—kept concise and authentic without fabricated certificates or inflated competition claims."
      />

      <section className="bg-[#08090A] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal y={18}>
            <article className="obsidian-card rounded-sm p-7 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#282D2B] pb-6">
                <div className="inline-flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#C5F467]/40 bg-[#C5F467]/10 text-[#C5F467]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                      {achievement.category}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-[#F4F5F3] sm:text-3xl">
                      {achievement.title}
                    </h2>
                  </div>
                </div>
                <span className="rounded-sm border border-[#282D2B] bg-[#101214] px-3 py-1 font-mono text-xs text-[#F4F5F3]">
                  Verified Extracurricular
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#F4F5F3]/90 sm:text-lg">
                {achievement.summary}
              </p>

              <div className="mt-8 grid gap-4 border-t border-[#282D2B] pt-6 sm:grid-cols-3">
                <div className="rounded-sm border border-[#282D2B] bg-[#101214] p-4">
                  <p className="font-mono text-[11px] text-[#C5F467] uppercase">
                    Consistency
                  </p>
                  <p className="mt-1.5 text-sm text-[#969B99]">
                    Long-term daily repetition to master foundational technique.
                  </p>
                </div>
                <div className="rounded-sm border border-[#282D2B] bg-[#101214] p-4">
                  <p className="font-mono text-[11px] text-[#C5F467] uppercase">
                    Composure
                  </p>
                  <p className="mt-1.5 text-sm text-[#969B99]">
                    Maintaining clarity and focus when solving difficult problems.
                  </p>
                </div>
                <div className="rounded-sm border border-[#282D2B] bg-[#101214] p-4">
                  <p className="font-mono text-[11px] text-[#C5F467] uppercase">
                    Accountability
                  </p>
                  <p className="mt-1.5 text-sm text-[#969B99]">
                    Respecting fundamentals before chasing complexity.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal y={14} delay={0.08}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#282D2B] bg-[#101214] px-6 py-5">
              <p className="max-w-lg text-sm text-[#969B99]">
                Technical certifications will be added here as formally earned.
                You can follow my ongoing DSA practice on LeetCode or inspect my
                engineering builds.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={PROFILE.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#F4F5F3] uppercase hover:text-[#C5F467]"
                >
                  <LeetCodeIcon className="h-3.5 w-3.5 text-[#C5F467]" />
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#C5F467] uppercase hover:underline"
                >
                  <span>View Engineering Projects</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageEnter>
  );
}
