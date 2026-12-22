import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { PROJECTS, SWIFTCRAFT_VENTURE } from "@/data/projects";
import { VERIFIED_SKILLS } from "@/data/skills";
import { PageHeader } from "@/components/ui/SectionHeading";
import { PageEnter, Reveal } from "@/components/motion/MotionPrimitives";
import { ResumeActions } from "@/components/resume/ResumeActions";
import { ResumeAttendiqEntry } from "@/components/resume/ResumeAttendiqEntry";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "ATS-friendly one-page fresher resume for Sarthak Shaw, B.Tech CSBS student at Academy of Technology (MAKAUT), Hooghly, West Bengal — available for software developer internships.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  const skillGroups = [
    {
      label: "Programming Languages",
      values: VERIFIED_SKILLS.filter((s) => s.category === "Programming")
        .map((s) => s.name)
        .join(", "),
    },
    {
      label: "Web Fundamentals",
      values: VERIFIED_SKILLS.filter((s) => s.category === "Web Fundamentals")
        .map((s) => s.name)
        .join(", "),
    },
    {
      label: "Developer Tools & Deployment",
      values: VERIFIED_SKILLS.filter(
        (s) =>
          s.category === "Developer Tools" || s.category === "Deployment"
      )
        .map((s) => s.name)
        .join(", "),
    },
    {
      label: "AI & Connected Systems",
      values: VERIFIED_SKILLS.filter(
        (s) =>
          s.category === "AI & Intelligence" ||
          s.category === "IoT & Connected Systems"
      )
        .map((s) => s.name)
        .join(", "),
    },
  ];

  return (
    <PageEnter>
      <div className="no-print">
        <PageHeader
          eyebrow="07 / RESUME"
          title="ATS-ready one-page resume."
          description="Clean, recruiter-friendly one-page resume built strictly from verified academic, project, and skill data—ready for instant white-background PDF download."
          badge="ATS PDF Ready"
        />
      </div>

      <section className="bg-[#08090A] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs text-[#969B99]">
              Document:{" "}
              <code className="text-[#F4F5F3]">Sarthak_Shaw_Resume.pdf</code>
            </p>
            <ResumeActions />
          </div>

          <Reveal y={16}>
            {/* White-background ATS document preview mirroring the downloadable PDF */}
            <article className="resume-sheet rounded-sm border border-[#282D2B] bg-white p-7 text-neutral-900 shadow-2xl sm:p-11">
              {/* Header */}
              <header className="border-b border-neutral-300 pb-5">
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
                  SARTHAK SHAW
                </h2>
                <p className="mt-1 font-mono text-xs font-semibold tracking-wider text-neutral-700 uppercase">
                  {PROFILE.role} · B.Tech CSBS · {PROFILE.availability}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-neutral-700 sm:text-sm">
                  <span>{PROFILE.location}</span>
                  <span>|</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                  >
                    {PROFILE.email}
                  </a>
                  <span>|</span>
                  <a
                    href={PROFILE.phoneHref}
                    className="text-blue-700 hover:text-blue-900"
                  >
                    {PROFILE.phone}
                  </a>
                  <span>|</span>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                  >
                    github.com/SarthakShaw01
                  </a>
                  <span>|</span>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                  >
                    linkedin.com/in/sarthakshaw
                  </a>
                  <span>|</span>
                  <a
                    href={PROFILE.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                  >
                    leetcode.com/u/SarthakShaw07
                  </a>
                </div>
              </header>

              {/* Summary */}
              <section className="mt-6">
                <h3 className="border-b border-neutral-300 pb-1 font-mono text-xs font-bold tracking-[0.16em] text-neutral-900 uppercase">
                  Summary
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
                  Computer Science and Business Systems undergraduate at Academy
                  of Technology (MAKAUT), passionate about software development,
                  programming, and building practical technology-driven
                  solutions. Continuously strengthening problem-solving
                  fundamentals while exploring AI-powered applications and
                  IoT-based connected systems.
                </p>
              </section>

              {/* Education */}
              <section className="mt-6">
                <h3 className="border-b border-neutral-300 pb-1 font-mono text-xs font-bold tracking-[0.16em] text-neutral-900 uppercase">
                  Education
                </h3>
                <div className="mt-3 space-y-2.5 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="font-semibold text-neutral-950">
                        {PROFILE.education.institution} —{" "}
                        {PROFILE.education.degree} in{" "}
                        {PROFILE.education.specialization}
                      </p>
                      <p className="text-xs text-neutral-600">
                        Affiliated with {PROFILE.education.university} ·{" "}
                        {PROFILE.education.status}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-neutral-700">
                      {PROFILE.education.period}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-700 sm:text-sm">
                    <span className="font-semibold text-neutral-950">
                      Relevant Coursework:
                    </span>{" "}
                    {PROFILE.education.coursework.join(", ")}
                  </p>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1 text-xs text-neutral-700 sm:text-sm">
                    <span className="font-semibold text-neutral-950">
                      Higher Secondary Education (Class 12)
                    </span>
                    <span className="font-mono text-xs text-neutral-600">
                      {PROFILE.education.class12Board} Board · 62.20%
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-neutral-700 sm:text-sm">
                    <span className="font-semibold text-neutral-950">
                      Secondary Education (Class 10)
                    </span>
                    <span className="font-mono text-xs text-neutral-600">
                      ICSE Board · 78.98%
                    </span>
                  </div>
                </div>
              </section>

              {/* Technical Skills */}
              <section className="mt-6">
                <h3 className="border-b border-neutral-300 pb-1 font-mono text-xs font-bold tracking-[0.16em] text-neutral-900 uppercase">
                  Technical Skills
                </h3>
                <div className="mt-2.5 space-y-1.5 text-sm">
                  {skillGroups.map((group) => (
                    <p key={group.label} className="text-neutral-700">
                      <span className="font-semibold text-neutral-950">
                        {group.label}:
                      </span>{" "}
                      <span>{group.values}</span>
                    </p>
                  ))}
                </div>
              </section>

              {/* Projects */}
              <section className="mt-6">
                <h3 className="border-b border-neutral-300 pb-1 font-mono text-xs font-bold tracking-[0.16em] text-neutral-900 uppercase">
                  Projects
                </h3>
                <div className="mt-3 space-y-3.5 text-sm">
                  {PROJECTS.map((project) => (
                    <div key={project.slug}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-neutral-950">
                          {project.title}
                        </p>
                        <span className="font-mono text-[11px] font-semibold text-neutral-600">
                          {project.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                        {project.tagline}
                      </p>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-neutral-600">
                        {project.technologies.length > 0 ? (
                          <span>
                            Stack:{" "}
                            {project.technologies.map((t) => t.name).join(" · ")}
                          </span>
                        ) : null}
                        {project.repositoryUrl ? (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                          >
                            {project.repositoryUrl.replace("https://", "")}
                          </a>
                        ) : null}
                      </div>
                    </div>
                  ))}
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-neutral-950">
                        ATTENDIQ — Intelligent Academic Attendance &amp;
                        Productivity System
                      </p>
                      <span className="font-mono text-[11px] font-semibold text-neutral-600">
                        UPCOMING · 8 MAR 2027
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                      Planned major academic Android mobile application designed
                      to digitize attendance tracking and academic analytics in
                      seven development phases.
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-neutral-600">
                      Planned Stack: Flutter · Dart · Python · REST API
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-neutral-950">
                        {SWIFTCRAFT_VENTURE.name} — Local Business Digital
                        Solutions
                      </p>
                      <span className="font-mono text-[11px] font-semibold text-neutral-600">
                        SIDE VENTURE
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                      {SWIFTCRAFT_VENTURE.tagline}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-neutral-600">
                      <a
                        href={SWIFTCRAFT_VENTURE.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                      >
                        swiftcraftstudios.in
                      </a>
                      <a
                        href={SWIFTCRAFT_VENTURE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                      >
                        github.com/SarthakShaw01/swiftcraft-showcase
                      </a>
                    </div>
                  </div>
                </div>
              </section>

              {/* Hands-On Practice */}
              <section className="mt-6">
                <h3 className="border-b border-neutral-300 pb-1 font-mono text-xs font-bold tracking-[0.16em] text-neutral-900 uppercase">
                  Hands-On Learning & Engineering Practice
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                  <li>
                    Independent Project Development: Designing end-to-end
                    software prototypes, web experiences, API routing concepts,
                    and occasional local-shop solutions.
                  </li>
                  <li>
                    Academic Practicals &amp; Coding Practice: Implementing core
                    algorithms and data structures in C, C++, and Java alongside
                    relational database modeling and LeetCode problem solving.
                  </li>
                </ul>
              </section>

              {/* Extracurricular */}
              <section className="mt-6">
                <h3 className="border-b border-neutral-300 pb-1 font-mono text-xs font-bold tracking-[0.16em] text-neutral-900 uppercase">
                  Extracurricular Achievements
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                  <span className="font-semibold text-neutral-950">
                    {PROFILE.achievements[0].title}:
                  </span>{" "}
                  Earned through years of disciplined training, consistency, and
                  technical precision.
                </p>
              </section>
            </article>
          </Reveal>
        </div>
      </section>
    </PageEnter>
  );
}
