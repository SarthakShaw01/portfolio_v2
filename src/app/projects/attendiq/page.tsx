import type { Metadata } from "next";
import { AttendiqDetailGate } from "@/components/projects/AttendiqDetailGate";
import { PageEnter } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "ATTENDIQ — Intelligent Academic Attendance & Productivity System",
  description:
    "ATTENDIQ upcoming major academic mobile application (Android) by Sarthak Shaw — development kickoff and automatic project reveal scheduled for 8 March 2027.",
  alternates: { canonical: "/projects/attendiq" },
};

export default function AttendiqProjectPage() {
  return (
    <PageEnter>
      <AttendiqDetailGate />
    </PageEnter>
  );
}
