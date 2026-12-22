import type { Metadata } from "next";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "@/components/ui/SocialIcons";
import { PROFILE } from "@/data/profile";
import { PageHeader } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageEnter, Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sarthak Shaw for software engineering internships, academic collaborations, or technical inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageEnter>
      <PageHeader
        eyebrow="08 / CONTACT"
        title="Let's build something meaningful."
        description="Reach out directly via email or phone, connect on GitHub and LinkedIn, or send a structured message using the form below."
        badge={PROFILE.availability}
      />

      <section className="bg-[#08090A] py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          {/* Direct contact details */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal y={16}>
              <div className="obsidian-surface rounded-sm p-6">
                <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  Direct Channels
                </p>

                <div className="mt-5 space-y-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group flex items-start gap-3.5 rounded-sm border border-[#282D2B] bg-[#08090A] p-4 transition-colors hover:border-[#C5F467]"
                  >
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F467]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[#969B99] uppercase">
                        Email
                      </p>
                      <p className="mt-0.5 break-all text-sm font-medium text-[#F4F5F3] group-hover:text-[#C5F467]">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={PROFILE.phoneHref}
                    className="group flex items-start gap-3.5 rounded-sm border border-[#282D2B] bg-[#08090A] p-4 transition-colors hover:border-[#C5F467]"
                  >
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F467]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] text-[#969B99] uppercase">
                        Phone
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#F4F5F3] group-hover:text-[#C5F467]">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 rounded-sm border border-[#282D2B] bg-[#08090A] p-4">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F467]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] text-[#969B99] uppercase">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#F4F5F3]">
                        {PROFILE.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal y={16} delay={0.08}>
              <div className="obsidian-surface rounded-sm p-6">
                <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  Social Profiles
                </p>
                <div className="mt-4 space-y-2.5">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-sm border border-[#282D2B] bg-[#08090A] px-4 py-3 text-sm text-[#F4F5F3] transition-colors hover:border-[#C5F467]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <GitHubIcon className="h-4 w-4 text-[#C5F467]" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#969B99] group-hover:text-[#C5F467]"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-sm border border-[#282D2B] bg-[#08090A] px-4 py-3 text-sm text-[#F4F5F3] transition-colors hover:border-[#C5F467]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <LinkedInIcon className="h-4 w-4 text-[#C5F467]" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#969B99] group-hover:text-[#C5F467]"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PROFILE.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-sm border border-[#282D2B] bg-[#08090A] px-4 py-3 text-sm text-[#F4F5F3] transition-colors hover:border-[#C5F467]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <LeetCodeIcon className="h-4 w-4 text-[#C5F467]" />
                      <span>LeetCode</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#969B99] group-hover:text-[#C5F467]"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PROFILE.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-sm border border-[#282D2B] bg-[#08090A] px-4 py-3 text-sm text-[#F4F5F3] transition-colors hover:border-[#C5F467]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <InstagramIcon className="h-4 w-4 text-[#C5F467]" />
                      <span>Instagram</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#969B99] group-hover:text-[#C5F467]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Interactive validated form */}
          <div className="lg:col-span-7">
            <Reveal y={16} delay={0.06}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </PageEnter>
  );
}
