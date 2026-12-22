import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { AttendiqCountdownCard } from "@/components/projects/AttendiqCountdownCard";
import { PageHeader } from "@/components/ui/SectionHeading";
import {
  PageEnter,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore ongoing software, AI assistant, and business workflow automation projects built by Sarthak Shaw, plus the upcoming ATTENDIQ mobile system.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PageEnter>
      <PageHeader
        eyebrow="03 / PROJECTS"
        title="Systems shipped & in active development."
        description="Live web engineering builds alongside ongoing AI-assisted workflows, modular backend APIs, and my upcoming major academic project unlocking on 8 March 2027."
        badge="1 Live · 2 Active · 1 Upcoming"
      />

      <section className="bg-[#08090A] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <StaggerContainer className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} index={index} />
              </StaggerItem>
            ))}
            <StaggerItem>
              <AttendiqCountdownCard />
            </StaggerItem>
          </StaggerContainer>

          <Reveal y={14} delay={0.12}>
            <div className="obsidian-surface mt-12 rounded-sm p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                Engineering Transparency
              </p>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#969B99] sm:text-base">
                The Vibe Coded Portfolio Website is live with its public source
                repository on GitHub. NEXA and WhatsApp AI Automation are
                currently in active development, while ATTENDIQ kicks off on 8
                March 2027 at 4:30 PM IST.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </PageEnter>
  );
}
