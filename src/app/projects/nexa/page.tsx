import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { PageEnter } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "NEXA — Personal AI Assistant",
  description:
    "Architecture, objectives, and development progress of NEXA — Sarthak Shaw's ongoing personal AI assistant exploring Python, FastAPI, OpenAI API, MQTT, and ESP32.",
  alternates: { canonical: "/projects/nexa" },
};

export default function NexaProjectPage() {
  const project = getProjectBySlug("nexa");
  if (!project) notFound();

  return (
    <PageEnter>
      <ProjectDetailView project={project} />
    </PageEnter>
  );
}
