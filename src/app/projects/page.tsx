import type { Metadata } from "next";
import { PageEnter } from "@/components/motion/MotionPrimitives";
import { ProjectsIndexClient } from "@/components/projects/ProjectsIndexClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Sarthak Shaw's shipped portfolio website, active AI/IoT project NEXA, upcoming ATTENDIQ mobile app, and occasional side venture SwiftCraft Studios.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PageEnter>
      <ProjectsIndexClient />
    </PageEnter>
  );
}
