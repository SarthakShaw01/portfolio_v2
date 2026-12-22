import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { PageEnter } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "WhatsApp AI Automation — Salon",
  description:
    "Overview, problem framing, and development status of Sarthak Shaw's WhatsApp AI Automation project for salon customer workflows.",
  alternates: { canonical: "/projects/whatsapp-automation" },
};

export default function WhatsAppAutomationPage() {
  const project = getProjectBySlug("whatsapp-automation");
  if (!project) notFound();

  return (
    <PageEnter>
      <ProjectDetailView project={project} />
    </PageEnter>
  );
}
