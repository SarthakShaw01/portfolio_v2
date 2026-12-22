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
        title="Systems in active development."
        description="Personal engineering builds focused on AI-assisted workflows, modular backend APIs, and connected systems—plus my upcoming major academic project unlocking on 8 March 2027."
        badge="2 Active + 1 Upcoming"
      />

      <section className="bg-[#08090A] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <StaggerContainer className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} index={index} />
              </StaggerItem>
            ))}
            <StaggerItem className="md:col-span-2">
              <AttendiqCountdownCard />
            </StaggerItem>
          </StaggerContainer>

          <Reveal y={14} delay={0.12}>
            <div className="obsidian-surface mt-12 rounded-sm p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                Engineering Transparency
              </p>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#969B99] sm:text-base">
                NEXA and WhatsApp AI Automation are currently in active
                development, while ATTENDIQ is scheduled to kick off on 8 March
                2027 and will automatically reveal its full specification on
                that date.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </PageEnter>
  );
}
