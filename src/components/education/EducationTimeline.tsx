"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { Award, Building2, Calendar, GraduationCap } from "lucide-react";

export interface EducationMilestone {
  id: string;
  period: string;
  status: string;
  isCurrent: boolean;
  title: string;
  institutionLabel: string;
  institution: string;
  affiliationLabel?: string;
  affiliation?: string;
  scoreLabel?: string;
  score?: string;
  details: readonly string[];
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function EducationTimeline({
  milestones,
}: {
  milestones: readonly EducationMilestone[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const prefersReduced = useReducedMotion();

  const [railMetrics, setRailMetrics] = useState<{
    top: number;
    height: number;
    dotOffsets: number[];
  }>({
    top: 36,
    height: 460,
    dotOffsets: milestones.map((_, idx) =>
      milestones.length > 1 ? idx / (milestones.length - 1) : 0
    ),
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [reachedIndex, setReachedIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState<boolean[]>(() =>
    milestones.map((_, idx) => idx === 0)
  );
  const [isAtMilestone, setIsAtMilestone] = useState(true);

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 240,
    damping: 32,
    mass: 0.45,
    restDelta: 0.001,
  });

  const activeProgress = prefersReduced ? rawProgress : smoothProgress;
  const indicatorY = useTransform(
    activeProgress,
    (v) => v * Math.max(0, railMetrics.height)
  );

  const measureRail = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const centers = milestones.map((_, idx) => {
      const dot = dotRefs.current[idx];
      if (!dot) return null;
      const rect = dot.getBoundingClientRect();
      return rect.top - containerRect.top + rect.height / 2;
    });

    const first = centers[0];
    const last = centers[centers.length - 1];
    if (
      first === null ||
      last === null ||
      first === undefined ||
      last === undefined
    ) {
      return;
    }

    const totalHeight = Math.max(1, last - first);
    const dotOffsets = centers.map((c) =>
      c === null ? 0 : Math.max(0, Math.min(1, (c - first) / totalHeight))
    );

    setRailMetrics((prev) => {
      const sameOffsets =
        prev.dotOffsets.length === dotOffsets.length &&
        prev.dotOffsets.every((v, i) => Math.abs(v - dotOffsets[i]) < 0.002);
      if (
        Math.abs(prev.top - first) < 0.5 &&
        Math.abs(prev.height - totalHeight) < 0.5 &&
        sameOffsets
      ) {
        return prev;
      }
      return { top: first, height: totalHeight, dotOffsets };
    });
  }, [milestones]);

  // Keep rail geometry synced across fonts, images, and viewport resizes
  useEffect(() => {
    measureRail();
    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => {
      measureRail();
    });
    ro.observe(container);
    cardRefs.current.forEach((el) => {
      if (el) ro.observe(el);
    });
    window.addEventListener("resize", measureRail, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureRail);
    };
  }, [measureRail]);

  // Observe card entrance + intersection state cleanly
  useEffect(() => {
    const elements = cardRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number((entry.target as HTMLElement).dataset.index);
          if (Number.isNaN(idx)) return;
          if (entry.isIntersecting) {
            setVisibleCards((prev) => {
              if (prev[idx]) return prev;
              const next = [...prev];
              next[idx] = true;
              return next;
            });
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [milestones.length]);

  // Continuous scroll-driven progress linked precisely to first and last timeline milestone dots
  useEffect(() => {
    let rafId: number | null = null;

    const updateProgressFromScroll = () => {
      rafId = null;
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollY = window.scrollY || window.pageYOffset;
      const vh = window.innerHeight || 800;
      const docTop = rect.top + scrollY;
      const trackTopInDoc = docTop + railMetrics.top;
      const trackBottomInDoc = trackTopInDoc + railMetrics.height;

      const startScroll = Math.max(0, trackTopInDoc - vh * 0.5);
      const maxDocScroll = Math.max(
        startScroll + 160,
        document.documentElement.scrollHeight - vh
      );
      const rawEndScroll = trackBottomInDoc - vh * 0.42;
      const endScroll = Math.min(
        maxDocScroll,
        Math.max(startScroll + 180, rawEndScroll)
      );

      const p =
        endScroll <= startScroll
          ? 0
          : Math.max(
              0,
              Math.min(1, (scrollY - startScroll) / (endScroll - startScroll))
            );

      rawProgress.set(p);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgressFromScroll);
    };

    updateProgressFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [rawProgress, railMetrics.top, railMetrics.height]);

  // Sync active milestone & pulse state directly with the moving indicator position
  useEffect(() => {
    const unsubscribe = activeProgress.on("change", (latest) => {
      const offsets = railMetrics.dotOffsets;
      let nearestIdx = 0;
      let minDist = Infinity;
      let highestReached = 0;

      offsets.forEach((offset, idx) => {
        const dist = Math.abs(latest - offset);
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = idx;
        }
        if (latest >= offset - 0.05) {
          highestReached = idx;
        }
      });

      setActiveIndex((prev) => (prev === nearestIdx ? prev : nearestIdx));
      setReachedIndex((prev) =>
        prev === highestReached ? prev : highestReached
      );
      setIsAtMilestone(minDist < 0.08);
    });

    return () => unsubscribe();
  }, [activeProgress, railMetrics.dotOffsets]);

  return (
    <div ref={containerRef} className="relative pl-9 sm:pl-14">
      {/* Vertical timeline rail system (Background track + Active Obsidian Lime Progress Line + Glowing Indicator) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-0 w-7 sm:w-9"
      >
        {/* Background static dark-grey track */}
        <div
          style={{ top: railMetrics.top, height: railMetrics.height }}
          className="absolute left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-[#282D2B]"
        />

        {/* Active illuminated lime-green progress track (physically locked to indicator) */}
        <motion.div
          style={{
            top: railMetrics.top,
            height: railMetrics.height,
            scaleY: activeProgress,
            transformOrigin: "top center",
            boxShadow:
              "0 0 10px rgba(197, 244, 103, 0.35), 0 0 20px rgba(197, 244, 103, 0.12)",
          }}
          className="absolute left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#C5F467]/60 via-[#C5F467] to-[#C5F467] will-change-transform"
        />

        {/* Moving glowing Obsidian lime-green circular tracker */}
        <motion.div
          style={{
            top: railMetrics.top,
            y: indicatorY,
          }}
          className="absolute left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        >
          {/* Secondary blurred ambient halo */}
          <motion.span
            animate={
              prefersReduced
                ? undefined
                : isAtMilestone
                ? { scale: [1, 1.32, 1], opacity: [0.55, 0.9, 0.55] }
                : { scale: 1, opacity: 0.45 }
            }
            transition={
              isAtMilestone && !prefersReduced
                ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.25 }
            }
            style={{ backgroundColor: "rgba(197, 244, 103, 0.14)" }}
            className="absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[6px]"
          />

          {/* Primary soft radial glow */}
          <span
            style={{
              backgroundColor: "rgba(197, 244, 103, 0.35)",
              boxShadow:
                "0 0 14px rgba(197, 244, 103, 0.48), 0 0 26px rgba(197, 244, 103, 0.18)",
            }}
            className="absolute top-1/2 left-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[1px]"
          />

          {/* Bright Obsidian lime central core */}
          <span
            style={{
              backgroundColor: "#C5F467",
              boxShadow: "0 0 8px rgba(197, 244, 103, 0.85)",
            }}
            className="relative flex h-2.5 w-2.5 items-center justify-center rounded-full ring-1 ring-[#ecfccb]/70"
          >
            <span className="h-1 w-1 rounded-full bg-[#f7fee7]" />
          </span>
        </motion.div>
      </div>

      {/* Milestone cards */}
      <div className="space-y-8">
        {milestones.map((entry, idx) => {
          const isActive = activeIndex === idx;
          const isReached = idx <= reachedIndex;
          const isVisible = prefersReduced || visibleCards[idx];

          return (
            <div key={entry.id} className="relative">
              {/* Milestone dot aligned precisely to the timeline rail center */}
              <span
                ref={(el) => {
                  dotRefs.current[idx] = el;
                }}
                aria-hidden="true"
                style={{
                  boxShadow: isActive
                    ? "0 0 0 4px rgba(197, 244, 103, 0.16), 0 0 14px rgba(197, 244, 103, 0.52)"
                    : isReached
                    ? "0 0 8px rgba(197, 244, 103, 0.28)"
                    : "none",
                }}
                className={`absolute top-8 -left-[28px] z-10 h-3 w-3 rounded-full border-2 transition-all duration-300 sm:-left-[44px] ${
                  isActive
                    ? "scale-110 border-[#ecfccb]/85 bg-[#C5F467]"
                    : isReached
                    ? "border-[#08090A] bg-[#C5F467]/85"
                    : "border-[#282D2B] bg-[#101214]"
                }`}
              />

              <motion.article
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-index={idx}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={
                  isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
                }
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                style={{
                  boxShadow: isActive
                    ? "0 20px 48px -28px rgba(197, 244, 103, 0.22), 0 0 0 1px rgba(197, 244, 103, 0.18)"
                    : "0 20px 48px -28px rgba(0, 0, 0, 0.85)",
                }}
                className={`group relative overflow-hidden rounded-sm border bg-[#171A1C] p-6 transition-[border-color,box-shadow,background-color] duration-300 sm:p-8 ${
                  isActive
                    ? "border-[#C5F467]/45 bg-[#191d1a]"
                    : "border-[#282D2B] hover:border-[#373e3b]"
                }`}
              >
                {/* Top hairline indicator for active milestone */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left transition-all duration-500 ${
                    isActive
                      ? "scale-x-100 bg-gradient-to-r from-[#C5F467] via-[#C5F467]/70 to-transparent"
                      : "scale-x-0 bg-[#C5F467]/40"
                  }`}
                />

                {/* Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#C5F467] uppercase">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{entry.period}</span>
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    {entry.score ? (
                      <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#C5F467]/35 bg-[#C5F467]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#C5F467]">
                        {entry.scoreLabel ? `${entry.scoreLabel}: ` : ""}
                        {entry.score}
                      </span>
                    ) : null}

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 font-mono text-[11px] transition-colors duration-300 ${
                        isActive
                          ? "border-[#C5F467]/40 bg-[#C5F467]/10 text-[#F4F5F3]"
                          : "border-[#282D2B] bg-[#101214] text-[#969B99]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                          isActive || entry.isCurrent
                            ? "bg-[#C5F467]"
                            : "bg-[#969B99]"
                        }`}
                      />
                      {entry.status}
                    </span>
                  </div>
                </div>

                {/* Degree / Qualification Title */}
                <h2 className="mt-4 font-display text-xl font-bold tracking-tight text-[#F4F5F3] sm:text-2xl">
                  {entry.title}
                </h2>

                {/* Distinct Institution / Board vs. University / Score Metadata */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-sm border border-[#282D2B] bg-[#101214]/90 px-3.5 py-2.5 transition-colors group-hover:border-[#373e3b]">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#969B99] uppercase">
                      {entry.institutionLabel}
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#F4F5F3]">
                      <Building2
                        className="h-4 w-4 shrink-0 text-[#C5F467]"
                        aria-hidden="true"
                      />
                      <span>{entry.institution}</span>
                    </p>
                  </div>

                  {entry.affiliation && entry.affiliationLabel ? (
                    <div className="rounded-sm border border-[#282D2B] bg-[#101214]/90 px-3.5 py-2.5 transition-colors group-hover:border-[#373e3b]">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#969B99] uppercase">
                        {entry.affiliationLabel}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#F4F5F3]">
                        <GraduationCap
                          className="h-4 w-4 shrink-0 text-[#C5F467]"
                          aria-hidden="true"
                        />
                        <span>{entry.affiliation}</span>
                      </p>
                    </div>
                  ) : entry.score ? (
                    <div className="rounded-sm border border-[#282D2B] bg-[#101214]/90 px-3.5 py-2.5 transition-colors group-hover:border-[#373e3b]">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#969B99] uppercase">
                        {entry.scoreLabel ?? "Aggregate Score"}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#F4F5F3]">
                        <Award
                          className="h-4 w-4 shrink-0 text-[#C5F467]"
                          aria-hidden="true"
                        />
                        <span>{entry.score}</span>
                      </p>
                    </div>
                  ) : null}
                </div>

                {/* Concise supporting notes */}
                <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[#F4F5F3]/90">
                  {entry.details.map((detail) => (
                    <li key={detail} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5F467]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
