import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/SectionHeading";
import { PageEnter, Reveal } from "@/components/motion/MotionPrimitives";
import { ResumeActions } from "@/components/resume/ResumeActions";
import { ResumeDocument } from "@/components/resume/ResumeDocument";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "ATS-friendly one-page fresher resume for Sarthak Shaw, B.Tech CSBS student at Academy of Technology (MAKAUT), Hooghly, West Bengal — available for software developer internships.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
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
            <ResumeDocument />
          </Reveal>
        </div>
      </section>
    </PageEnter>
  );
}
