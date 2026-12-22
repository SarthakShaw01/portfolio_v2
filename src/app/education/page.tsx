import type { Metadata } from "next";
import { BookMarked, Building2, GraduationCap } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PageHeader } from "@/components/ui/SectionHeading";
import {
  PageEnter,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic background of Sarthak Shaw: B.Tech in Computer Science and Business Systems at Academy of Technology (MAKAUT), 2025–2029, and CBSE Class 12.",
  alternates: { canonical: "/education" },
};

const TIMELINE = [
  {
    period: "2025 — 2029 (Expected)",
    status: "Current · 2nd Year — 3rd Semester",
    title: "Bachelor of Technology (B.Tech) — Computer Science and Business Systems",
    institution: "Academy of Technology",
    affiliation: "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
    details: [
      "Focusing on core software engineering principles, algorithms, and business systems alignment.",
      "Actively complementing coursework with independent AI and IoT prototyping.",
    ],
  },
  {
    period: "Prior Secondary Education",
    status: "Completed",
    title: "Higher Secondary (Class 12)",
    institution: "Central Board of Secondary Education (CBSE)",
    affiliation: "CBSE Curriculum",
    details: [
      "Completed senior secondary schooling under the CBSE board prior to entering undergraduate engineering.",
    ],
  },
] as const;

export default function EducationPage() {
  return (
    <PageEnter>
      <PageHeader
        eyebrow="05 / EDUCATION"
        title="Academic foundation in Computer Science & Business Systems."
        description="Structured engineering studies at Academy of Technology (MAKAUT), building a strong base in programming, data structures, mathematics, and database systems."
        badge={PROFILE.education.status}
      />

      <section className="border-b border-[#282D2B] bg-[#08090A] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Clean vertical timeline */}
          <div className="relative space-y-8 border-l border-[#282D2B] pl-6 sm:pl-10">
            {TIMELINE.map((entry, idx) => (
              <Reveal key={entry.title} y={18} delay={idx * 0.08}>
                <article className="obsidian-card relative rounded-sm p-6 sm:p-8">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-8 -left-[31px] h-3 w-3 rounded-full border-2 border-[#08090A] sm:-left-[47px] ${
                      idx === 0 ? "bg-[#C5F467]" : "bg-[#969B99]"
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs tracking-wider text-[#C5F467] uppercase">
                      {entry.period}
                    </span>
                    <span className="rounded-sm border border-[#282D2B] bg-[#101214] px-2.5 py-0.5 font-mono text-[11px] text-[#969B99]">
                      {entry.status}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-[#F4F5F3] sm:text-2xl">
                    {entry.title}
                  </h2>

                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#969B99]">
                    <span className="inline-flex items-center gap-2">
                      <Building2
                        className="h-4 w-4 text-[#C5F467]"
                        aria-hidden="true"
                      />
                      {entry.institution}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <GraduationCap
                        className="h-4 w-4 text-[#C5F467]"
                        aria-hidden="true"
                      />
                      {entry.affiliation}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[#F4F5F3]/90">
                    {entry.details.map((detail) => (
                      <li key={detail} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5F467]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant coursework */}
      <section className="bg-[#101214] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal y={14}>
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
              <BookMarked className="h-4 w-4" aria-hidden="true" />
              <span>Relevant Coursework</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F5F3] sm:text-3xl">
              Core undergraduate subjects
            </h2>
          </Reveal>

          <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.education.coursework.map((subject, idx) => (
              <StaggerItem key={subject}>
                <div className="obsidian-card flex h-full flex-col justify-between rounded-sm p-5">
                  <span className="font-mono text-xs text-[#969B99]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#F4F5F3]">
                    {subject}
                  </h3>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageEnter>
  );
}
