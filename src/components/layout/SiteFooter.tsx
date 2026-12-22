import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "@/components/ui/SocialIcons";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#282D2B] bg-[#08090A]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <Reveal y={16}>
          {/* Closing CTA strip */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#282D2B] pb-12 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[#C5F467] uppercase">
                {PROFILE.availability}
              </p>
              <h2 className="mt-3 max-w-xl font-display text-2xl font-bold tracking-tight text-[#F4F5F3] sm:text-3xl">
                Looking for a dedicated CSBS intern or software development collaborator?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-sm bg-[#C5F467] px-5 py-3 text-sm font-semibold text-[#08090A] transition-transform hover:-translate-y-0.5"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-sm border border-[#282D2B] bg-[#101214] px-5 py-3 text-sm font-medium text-[#F4F5F3] transition-colors hover:border-[#C5F467]"
              >
                View Resume
              </Link>
            </div>
          </div>

          {/* Multi-column footer directory */}
          <div className="grid gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 text-[#F4F5F3]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-[#282D2B] bg-[#101214] font-mono text-xs font-semibold text-[#C5F467]">
                  SS
                </span>
                <span className="font-display text-sm font-bold tracking-wide">
                  SARTHAK SHAW
                </span>
              </Link>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#969B99]">
                B.Tech Computer Science & Business Systems student at Academy of
                Technology (MAKAUT). Exploring software engineering, AI-powered
                applications, and connected IoT systems.
              </p>
              <p className="mt-3 font-mono text-xs text-[#969B99]">
                {PROFILE.location}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#F4F5F3] uppercase">
                Pages
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#969B99] transition-colors hover:text-[#C5F467]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#F4F5F3] uppercase">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-[#969B99] transition-colors hover:text-[#C5F467]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span className="break-all">{PROFILE.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#969B99] transition-colors hover:text-[#C5F467]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#969B99] transition-colors hover:text-[#C5F467]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#969B99] transition-colors hover:text-[#C5F467]"
                  >
                    <LeetCodeIcon className="h-4 w-4" />
                    <span>LeetCode</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#969B99] transition-colors hover:text-[#C5F467]"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    <span>Instagram</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#282D2B] pt-6 font-mono text-xs text-[#969B99] sm:flex-row sm:items-center">
            <p>© 2026 {PROFILE.name}. Built with Obsidian precision.</p>
            <p>sarthakshaw.in</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
