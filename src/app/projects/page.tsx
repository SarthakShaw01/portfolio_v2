import type { Metadata } from "next";
import { ProjectsDirectory } from "@/components/projects/ProjectsDirectory";
import { PageEnter } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Sarthak Shaw's shipped portfolio website, active AI/IoT project NEXA, ATTENDIQ mobile app, and occasional side venture SwiftCraft Studios.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PageEnter>
      <ProjectsDirectory />
    </PageEnter>
  );
}
