import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { PageEnter } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Vibe Coded Portfolio Website",
  description:
    "Architecture, interactive motion features, and GitHub repository (SarthakShaw01/portfolio_v2) for Sarthak Shaw's Vibe Coded Portfolio Website.",
  alternates: { canonical: "/projects/portfolio-v2" },
};

export default function PortfolioV2ProjectPage() {
  const project = getProjectBySlug("portfolio-v2");
  if (!project) notFound();

  return (
    <PageEnter>
      <ProjectDetailView project={project} />
    </PageEnter>
  );
}
