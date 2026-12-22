"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Compass,
  Cpu,
  Layers,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import {
  ATTENDIQ,
  ATTENDIQ_REVEAL_LABEL,
  ATTENDIQ_REVEAL_TIME_LABEL,
  getCountdownParts,
} from "@/data/upcomingProject";
import { emitSoundEvent } from "@/lib/soundEffects";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function AttendiqDetailGate() {
  const [nowMs, setNowMs] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();
  const wasRevealedRef = useRef<boolean | null>(null);
  const countdownRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const el = countdownRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisibleRef.current = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => {
      isVisibleRef.current = false;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const sync = (playTick: boolean) => {
      const now = Date.now();
      setNowMs(now);
      const current = getCountdownParts(now);

      const pageVisible =
        typeof document !== "undefined" &&
        document.visibilityState === "visible";

      if (wasRevealedRef.current === false && current.isRevealed) {
        if (isVisibleRef.current && pageVisible) {
          emitSoundEvent("unlock");
        }
      } else if (
        playTick &&
        !current.isRevealed &&
        isVisibleRef.current &&
        pageVisible
      ) {
        emitSoundEvent("tick");
      }
      wasRevealedRef.current = current.isRevealed;
    };

    sync(false);
    const timer = window.setInterval(() => sync(true), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const parts = getCountdownParts(nowMs);
  const ready = nowMs !== null;

  return (
    <div className="bg-[#08090A]">
      {/* Shared Top Header */}
      <section className="border-b border-[#282D2B] pt-12 pb-12 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#969B99] transition-colors hover:text-[#C5F467]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-[0.16em] text-[#969B99] uppercase">
              {ATTENDIQ.category} · {ATTENDIQ.type}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#C5F467]/40 bg-[#C5F467]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#C5F467] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
              {parts.isRevealed
                ? `${ATTENDIQ.status} · Revealed`
                : `Upcoming · Reveal ${ATTENDIQ_REVEAL_LABEL}`}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-3xl font-bold tracking-tight text-[#F4F5F3] sm:text-5xl">
            {ATTENDIQ.name} — {ATTENDIQ.subtitle}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#969B99] sm:text-lg">
            {parts.isRevealed
              ? ATTENDIQ.overview[0]
              : ATTENDIQ.teaserSummary}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="obsidian-surface rounded-sm p-4">
              <p className="font-mono text-[11px] tracking-wider text-[#969B99] uppercase">
                Target Platform
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#F4F5F3]">
                <Smartphone className="h-4 w-4 text-[#C5F467]" aria-hidden="true" />
                <span>{ATTENDIQ.platform} Mobile App</span>
              </p>
            </div>
            <div className="obsidian-surface rounded-sm p-4">
              <p className="font-mono text-[11px] tracking-wider text-[#969B99] uppercase">
                Development Approach
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#F4F5F3]">
                <Layers className="h-4 w-4 text-[#C5F467]" aria-hidden="true" />
                <span>{ATTENDIQ.approach}</span>
              </p>
            </div>
            <div className="obsidian-surface rounded-sm p-4">
              <p className="font-mono text-[11px] tracking-wider text-[#969B99] uppercase">
                Kickoff / Reveal Date
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#C5F467]">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                <span>
                  {parts.isRevealed
                    ? `${ATTENDIQ_REVEAL_TIME_LABEL} (Active)`
                    : ATTENDIQ_REVEAL_TIME_LABEL}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Conditional Gate: Countdown before 8 March 2027, Full Spec automatically on/after 8 March 2027 */}
      {!parts.isRevealed ? (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="obsidian-card rounded-sm p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#282D2B] pb-5">
                <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>Scheduled Automatic Reveal</span>
                </div>
                <span className="font-mono text-xs text-[#969B99]">
                  {ATTENDIQ_REVEAL_TIME_LABEL}
                </span>
              </div>

              <div
                ref={countdownRef}
                aria-label={`Live countdown to ${ATTENDIQ_REVEAL_LABEL}`}
                className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
              >
                {[
                  { label: "DAYS", value: ready ? pad(parts.days) : "--" },
                  { label: "HOURS", value: ready ? pad(parts.hours) : "--" },
                  { label: "MINUTES", value: ready ? pad(parts.minutes) : "--" },
                  { label: "SECONDS", value: ready ? pad(parts.seconds) : "--" },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-sm border border-[#282D2B] bg-[#08090A] px-4 py-6 text-center"
                  >
                    <p className="font-display text-3xl font-extrabold tracking-tight text-[#C5F467] tabular-nums sm:text-5xl">
                      {unit.value}
                    </p>
                    <p className="mt-2 font-mono text-[11px] tracking-[0.2em] text-[#969B99]">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-sm border border-[#282D2B] bg-[#101214] p-5">
                <p className="font-mono text-xs tracking-[0.14em] text-[#F4F5F3] uppercase">
                  What unlocks on {ATTENDIQ_REVEAL_LABEL}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#969B99]">
                  Development on ATTENDIQ officially begins on{" "}
                  <strong className="text-[#F4F5F3]">
                    {ATTENDIQ_REVEAL_TIME_LABEL}
                  </strong>
                  . Once the countdown reaches zero, this page automatically
                  reveals the full project overview, objectives, Flutter/Python
                  stack, seven-phase development roadmap, and Student, Faculty,
                  and Admin module specifications.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      ) : (
        <motion.section
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
            {/* Overview & Objectives */}
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="obsidian-card rounded-sm p-6 sm:p-8 lg:col-span-7">
                <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>01 / Project Overview</span>
                </div>
                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#F4F5F3]/90 sm:text-base">
                  {ATTENDIQ.overview.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="obsidian-card rounded-sm p-6 sm:p-8 lg:col-span-5">
                <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <span>02 / Project Objectives</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#F4F5F3]/90">
                  {ATTENDIQ.objectives.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F467]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Technology Stack */}
            <div className="obsidian-surface rounded-sm p-6 sm:p-8">
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>03 / Technology Stack</span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {ATTENDIQ.stack.map((group) => (
                  <div
                    key={group.group}
                    className="rounded-sm border border-[#282D2B] bg-[#08090A] p-4"
                  >
                    <p className="font-mono text-[11px] tracking-wider text-[#C5F467] uppercase">
                      {group.group}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm text-[#F4F5F3]">
                      {group.items.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 7 Development Phases */}
            <div className="obsidian-surface rounded-sm p-6 sm:p-8">
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>04 / Seven-Phase Development Roadmap</span>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {ATTENDIQ.phases.map((phase) => (
                  <div
                    key={phase.number}
                    className="rounded-sm border border-[#282D2B] bg-[#08090A] p-5"
                  >
                    <span className="font-mono text-xs text-[#C5F467]">
                      PHASE {phase.number}
                    </span>
                    <h2 className="mt-1.5 font-display text-lg font-bold text-[#F4F5F3]">
                      {phase.title}
                    </h2>
                    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#969B99] sm:text-sm">
                      {phase.tasks.map((task) => (
                        <li key={task} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C5F467]" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Main Application Modules */}
            <div>
              <div className="mb-5 flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>05 / Main Application Modules</span>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {ATTENDIQ.modules.map((mod) => (
                  <div
                    key={mod.name}
                    className="obsidian-card rounded-sm p-6"
                  >
                    <h2 className="font-display text-xl font-bold text-[#F4F5F3]">
                      {mod.name}
                    </h2>
                    <ul className="mt-4 space-y-2 text-sm text-[#969B99]">
                      {mod.features.map((feat) => (
                        <li key={feat} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5F467]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Expected Outcome & Development Philosophy */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="obsidian-card rounded-sm p-6 sm:p-8">
                <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>06 / Expected Project Outcome</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#F4F5F3]/90">
                  {ATTENDIQ.expectedOutcome.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5F467]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="obsidian-card rounded-sm p-6 sm:p-8">
                <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>07 / Development Philosophy</span>
                </div>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#969B99] sm:text-base">
                  {ATTENDIQ.philosophy.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Vision */}
            <div className="obsidian-surface rounded-sm border-[#C5F467]/30 p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
                08 / Project Vision
              </p>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#F4F5F3] sm:text-lg">
                {ATTENDIQ.vision}
              </p>
              <p className="mt-4 font-display text-lg font-bold text-[#C5F467]">
                {ATTENDIQ.motto}
              </p>
            </div>
          </div>
        </motion.section>
      )}
    </div>
  );
}
