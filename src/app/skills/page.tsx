import type { Metadata } from "next";
import { SKILL_GROUPS, VERIFIED_SKILLS } from "@/data/skills";
import { PageHeader, SectionHeading } from "@/components/ui/SectionHeading";
import { TechLogo } from "@/components/ui/TechLogo";
import { ScrollReactiveMarquee } from "@/components/skills/ScrollReactiveMarquee";
import {
  PageEnter,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Verified programming languages, web fundamentals, developer tools, AI APIs, and IoT technologies used by Sarthak Shaw.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <PageEnter>
      <PageHeader
        eyebrow="02 / SKILLS"
        title="Verified tools, languages & connected systems."
        description="Every technology listed here reflects tools and concepts I actively study and use across coursework and personal prototypes—with zero fabricated proficiency scores."
        badge={`${VERIFIED_SKILLS.length} Verified Technologies`}
      />

      {/* Signature Scroll-Reactive Infinite Technology Marquee */}
      <ScrollReactiveMarquee />

      {/* Grouped Skill Categories */}
      <section className="bg-[#08090A] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            label="CATEGORIZED STACK"
            title="Organized by engineering domain."
            description="Grouped by how I apply each technology—from foundational languages and web standards to AI and IoT prototyping."
          />

          <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <StaggerItem key={group.category}>
                <article className="obsidian-card flex h-full flex-col justify-between rounded-sm p-6 sm:p-8">
                  <div>
                    <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                      {group.label}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#F4F5F3] sm:text-2xl">
                      {group.category}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#969B99]">
                      {group.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {group.items.map((skill) => (
                        <li
                          key={skill.id}
                          className="flex items-start gap-3.5 rounded-sm border border-[#282D2B] bg-[#101214] p-3.5"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#282D2B] bg-[#08090A]">
                            <TechLogo id={skill.id} className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-display text-sm font-bold text-[#F4F5F3]">
                              {skill.name}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#969B99]">
                              {skill.summary}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageEnter>
  );
}
