import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookMarked,
  CalendarClock,
  Code2,
  Cpu,
  Database,
  FolderGit2,
  GitFork,
  Sigma,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PageHeader } from "@/components/ui/SectionHeading";
import {
  PageEnter,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import {
  EducationTimeline,
  type EducationMilestone,
} from "@/components/education/EducationTimeline";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic background of Sarthak Shaw: ICSE Secondary (78.98%), CBSE Higher Secondary (62.20%), and B.Tech in Computer Science and Business Systems at Academy of Technology (MAKAUT), 2025–2029.",
  alternates: { canonical: "/education" },
};

const TIMELINE_MILESTONES: readonly EducationMilestone[] = [
  {
    id: "class-10-icse",
    period: "Secondary (Class 10)",
    status: "Completed",
    isCurrent: false,
    title: "Secondary Education (Class 10)",
    institutionLabel: "Examination Board",
    institution: "Council for the Indian School Certificate Examinations (ICSE)",
    scoreLabel: "Aggregate",
    score: "78.98%",
    details: [
      "Completed Class 10 secondary board examinations under the ICSE curriculum with 78.98%.",
    ],
  },
  {
    id: "class-12-cbse",
    period: "Higher Secondary (Class 12)",
    status: "Completed",
    isCurrent: false,
    title: "Higher Secondary (Class 12)",
    institutionLabel: "Examination Board",
    institution: "Central Board of Secondary Education (CBSE)",
    scoreLabel: "Aggregate",
    score: "62.20%",
    details: [
      "Completed senior secondary education under the CBSE curriculum with 62.20% prior to entering undergraduate engineering.",
    ],
  },
  {
    id: "btech-csbs",
    period: "2025 — 2029 (Expected)",
    status: PROFILE.education.status,
    isCurrent: true,
    title:
      "Bachelor of Technology (B.Tech) — Computer Science and Business Systems",
    institutionLabel: "Institution",
    institution: PROFILE.education.institution,
    affiliationLabel: "University Affiliation",
    affiliation: PROFILE.education.university,
    details: [
      "Focusing on core software engineering principles, algorithms, and business systems alignment.",
      "Actively complementing academic coursework with independent AI and IoT prototyping.",
    ],
  },
] as const;

const CORE_SUBJECTS = [
  {
    index: "01",
    title: "Programming",
    focus: "Structured problem solving, memory concepts & modular code in C, C++, Java & Python.",
    icon: Code2,
  },
  {
    index: "02",
    title: "Data Structures and Algorithms",
    focus: "Linear & non-linear structures, algorithmic complexity, and systematic problem decomposition.",
    icon: GitFork,
  },
  {
    index: "03",
    title: "Mathematics",
    focus: "Discrete foundations, quantitative reasoning, and analytical modeling for computing.",
    icon: Sigma,
  },
  {
    index: "04",
    title: "Database Management Systems",
    focus: "Relational schema design, normalization principles, and structured data querying.",
    icon: Database,
  },
] as const;

const ACADEMIC_HIGHLIGHTS = [
  {
    category: "Relevant Academic Project · Upcoming",
    title: "ATTENDIQ — Intelligent Academic Attendance & Productivity System",
    detail:
      "Major Android mobile application (Flutter, Dart & Python) scheduled for development kickoff on 8 March 2027.",
    href: "/projects/attendiq",
    linkLabel: "View Countdown",
    icon: CalendarClock,
  },
  {
    category: "Active Personal Engineering",
    title: "NEXA & Vibe Coded Portfolio Website",
    detail:
      "Applying classroom programming and system design concepts to my live portfolio architecture and ongoing AI assistant builds.",
    href: "/projects",
    linkLabel: "Explore Projects",
    icon: FolderGit2,
  },
  {
    category: "Verified Extracurricular",
    title: "Shotokan Karate — Black Belt",
    detail:
      "Long-term martial arts discipline supporting consistency, focus, and structured execution in engineering study.",
    href: "/achievements",
    linkLabel: "View Achievement",
    icon: Award,
  },
  {
    category: "Workshops, Certifications & Competitions",
    title: "Structured Record — Ready for Verified Entries",
    detail:
      "Technical workshops, developer community events, certifications, and competition outcomes will be added here as completed.",
    href: null,
    linkLabel: null,
    icon: Sparkles,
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

      {/* Scroll-driven interactive academic timeline */}
      <section
        aria-label="Academic Timeline"
        className="border-b border-[#282D2B] bg-[#08090A] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal y={14}>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] text-[#C5F467] uppercase">
                  Academic Progression
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F5F3] sm:text-3xl">
                  Interactive Education Timeline
                </h2>
              </div>
              <p className="font-mono text-xs text-[#969B99]">
                Scroll to track milestone progression
              </p>
            </div>
          </Reveal>

          <EducationTimeline milestones={TIMELINE_MILESTONES} />
        </div>
      </section>

      {/* Core undergraduate subjects */}
      <section
        aria-label="Core Undergraduate Subjects"
        className="border-b border-[#282D2B] bg-[#101214] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal y={14}>
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
              <BookMarked className="h-4 w-4" aria-hidden="true" />
              <span>Relevant Coursework</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F5F3] sm:text-3xl">
              Core undergraduate subjects
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#969B99] sm:text-base">
              Foundational Computer Science and Business Systems coursework
              currently shaping my software engineering fundamentals.
            </p>
          </Reveal>

          <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SUBJECTS.map((subject) => {
              const Icon = subject.icon;
              return (
                <StaggerItem key={subject.title}>
                  <article className="group obsidian-card flex h-full flex-col justify-between rounded-sm border border-[#282D2B] p-5 transition-[border-color,background-color,box-shadow] duration-250 hover:border-[#C5F467]/50 hover:bg-[#1a1d20]">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs tracking-wider text-[#969B99] transition-colors group-hover:text-[#C5F467]">
                          {subject.index}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#282D2B] bg-[#101214] text-[#C5F467] transition-colors group-hover:border-[#C5F467]/40">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#F4F5F3]">
                        {subject.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#969B99] sm:text-sm">
                      {subject.focus}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Compact Academic Highlights */}
      <section
        aria-label="Academic Highlights"
        className="bg-[#08090A] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal y={14}>
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span>Academic Highlights</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F5F3] sm:text-3xl">
              Verified academic &amp; extracurricular context
            </h2>
          </Reveal>

          <StaggerContainer className="mt-8 grid gap-4 md:grid-cols-2">
            {ACADEMIC_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <article className="obsidian-surface flex h-full flex-col justify-between rounded-sm p-5 transition-colors hover:border-[#373e3b] sm:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] tracking-[0.14em] text-[#C5F467] uppercase">
                          {item.category}
                        </span>
                        <Icon
                          className="h-4 w-4 shrink-0 text-[#969B99]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-[#F4F5F3]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#969B99]">
                        {item.detail}
                      </p>
                    </div>

                    {item.href && item.linkLabel ? (
                      <div className="mt-4 border-t border-[#282D2B] pt-3.5">
                        <Link
                          href={item.href}
                          className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#C5F467] hover:underline"
                        >
                          <span>{item.linkLabel}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    ) : null}
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    </PageEnter>
  );
}
