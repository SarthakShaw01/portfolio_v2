"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import {
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "@/components/ui/SocialIcons";
import { PROFILE } from "@/data/profile";
import { MagneticWrap } from "@/components/motion/MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HomeHero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(35);
  const smoothPointerX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 120, damping: 24 });
  const heroSpotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothPointerX}% ${smoothPointerY}%, rgba(197, 244, 103, 0.09), transparent 70%)`;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const accentScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const headlineLines = ["Building ideas into", "digital experiences."];

  function handleHeroPointer(e: React.PointerEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <section
      ref={containerRef}
      onPointerMove={handleHeroPointer}
      onPointerDown={handleHeroPointer}
      className="relative overflow-hidden border-b border-[#282D2B] bg-[#08090A]"
    >
      {/* Interactive pointer-reactive obsidian spotlight */}
      {!prefersReduced ? (
        <motion.div
          aria-hidden="true"
          style={{ background: heroSpotlight }}
          className="pointer-events-none absolute inset-0"
        />
      ) : null}

      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="obsidian-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top_right,black_25%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-18 sm:pb-24 lg:pt-20 lg:pb-28">
        {/* Top meta bar */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#282D2B] pb-5"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-sm border border-[#282D2B] bg-[#101214] px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-[#C5F467] uppercase">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5F467] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C5F467]" />
              </span>
              {PROFILE.availability}
            </span>
            <span className="font-mono text-xs text-[#969B99]">
              {PROFILE.tagline}
            </span>
          </div>
          <span className="hidden items-center gap-1.5 font-mono text-xs text-[#969B99] sm:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-[#C5F467]" aria-hidden="true" />
            {PROFILE.location}
          </span>
        </motion.div>

        {/* Asymmetric 12-column editorial layout */}
        <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Identity + Kinetic Headline + Actions */}
          <div className="min-w-0 lg:col-span-7">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
              className="font-mono text-[11px] tracking-[0.14em] text-[#969B99] uppercase sm:text-xs sm:tracking-[0.18em]"
            >
              {PROFILE.name} — {PROFILE.role}
            </motion.p>

            <h1 className="mt-4 font-display text-[clamp(1.72rem,7.8vw,3.9rem)] leading-[1.08] font-extrabold tracking-tight text-[#F4F5F3] lg:leading-[1.04]">
              {headlineLines.map((line, idx) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.14 + idx * 0.1,
                      ease: EASE,
                    }}
                    className="block"
                  >
                    {idx === 1 ? (
                      <>
                        digital{" "}
                        <span className="text-[#C5F467]">experiences.</span>
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#969B99] sm:text-lg"
            >
              {PROFILE.subheadline}
            </motion.p>

            {/* Primary & secondary CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrap>
                <Link
                  href="/projects"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#C5F467] px-5 py-3 text-sm font-semibold text-[#08090A] transition-all duration-200 hover:bg-[#d4fa85] hover:shadow-[0_0_24px_-6px_rgba(197,244,103,0.65)] active:scale-[0.97]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href="/resume/Sarthak_Shaw_Resume.pdf"
                  download="Sarthak_Shaw_Resume.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#282D2B] bg-[#101214] px-5 py-3 text-sm font-medium text-[#F4F5F3] transition-all duration-200 hover:border-[#C5F467] hover:bg-[#171A1C] hover:text-[#C5F467] active:scale-[0.97]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </MagneticWrap>

              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm px-2.5 py-3 text-sm font-medium text-[#969B99] underline decoration-[#282D2B] underline-offset-4 transition-colors hover:text-[#F4F5F3] hover:decoration-[#C5F467] active:scale-[0.97]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </Link>
            </motion.div>

            {/* Quick social & academic snapshot strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#282D2B] pt-6"
            >
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-xs text-[#969B99] transition-colors hover:text-[#F4F5F3]"
              >
                <GitHubIcon className="h-4 w-4 text-[#C5F467]" />
                <span>GitHub / {PROFILE.handle}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-xs text-[#969B99] transition-colors hover:text-[#F4F5F3]"
              >
                <LinkedInIcon className="h-4 w-4 text-[#C5F467]" />
                <span>LinkedIn / sarthakshaw</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-xs text-[#969B99] transition-colors hover:text-[#F4F5F3]"
              >
                <LeetCodeIcon className="h-4 w-4 text-[#C5F467]" />
                <span>LeetCode / {PROFILE.leetcodeHandle}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Right column: Art-directed Portrait Frame */}
          <div className="min-w-0 lg:col-span-5">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.22, ease: EASE }}
              style={prefersReduced ? undefined : { y: portraitY }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Animated lime corner bracket */}
              <motion.div
                aria-hidden="true"
                style={prefersReduced ? undefined : { scale: accentScale }}
                className="pointer-events-none absolute -top-2.5 -right-2.5 h-16 w-16 border-t-2 border-r-2 border-[#C5F467]/70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-16 w-16 border-b-2 border-l-2 border-[#282D2B]"
              />

              <div className="obsidian-card relative overflow-hidden rounded-sm">
                <div className="relative aspect-[4/4.35] w-full overflow-hidden bg-[#101214]">
                  <Image
                    src={PROFILE.images.hero}
                    alt="Portrait of Sarthak Shaw, Aspiring Software Developer and B.Tech CSBS student in Hooghly, West Bengal"
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 460px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {!prefersReduced ? (
                    <motion.div
                      aria-hidden="true"
                      animate={{ y: ["-100%", "420%"] }}
                      transition={{
                        duration: 5.5,
                        repeat: Infinity,
                        repeatDelay: 3.5,
                        ease: "linear",
                      }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#C5F467]/12 to-transparent"
                    />
                  ) : null}
                  {/* Subtle bottom gradient for caption legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08090A] via-[#08090A]/60 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#C5F467] uppercase">
                        Academy of Technology
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#F4F5F3]">
                        B.Tech CSBS · 2nd Year
                      </p>
                    </div>
                    <span className="rounded-sm border border-[#282D2B] bg-[#08090A]/90 px-2.5 py-1 font-mono text-[11px] text-[#969B99]">
                      Class of 2029
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
