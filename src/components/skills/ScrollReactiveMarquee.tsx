"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from "motion/react";
import { MARQUEE_ROWS, type VerifiedSkill } from "@/data/skills";
import { TechLogo } from "@/components/ui/TechLogo";

function SkillBadge({
  skill,
  isPrimary,
}: {
  skill: VerifiedSkill;
  isPrimary: boolean;
}) {
  return (
    <div
      className="group obsidian-interactive relative flex shrink-0 cursor-default items-center gap-3 rounded-sm border border-[#282D2B] bg-[#171A1C] px-4 py-3 transition-[transform,border-color,background-color] duration-200 hover:z-20 hover:scale-[1.06] hover:border-[#C5F467] hover:bg-[#1d2124] active:scale-[0.97] active:border-[#C5F467] sm:px-5 sm:py-3.5"
      title={`${skill.name} — ${skill.category}`}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#282D2B] bg-[#08090A] p-1.5 transition-transform duration-200 group-hover:scale-110">
        <TechLogo id={skill.id} className="h-5 w-5" />
      </div>
      <div className="flex flex-col">
        <span className="font-display text-sm font-bold tracking-tight text-[#F4F5F3] whitespace-nowrap sm:text-base">
          {skill.name}
        </span>
        <span className="font-mono text-[10px] tracking-wider text-[#969B99] uppercase whitespace-nowrap">
          {skill.category}
        </span>
      </div>

      {/* Hover / focus tooltip */}
      {isPrimary ? (
        <span className="sr-only"> — {skill.summary}</span>
      ) : null}
      <div
        role="tooltip"
        aria-hidden="true"
        className="pointer-events-none absolute -top-11 left-1/2 z-30 hidden -translate-x-1/2 rounded-sm border border-[#C5F467]/40 bg-[#08090A] px-2.5 py-1 font-mono text-[11px] whitespace-nowrap text-[#F4F5F3] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 sm:block"
      >
        {skill.name} · {skill.category}
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  directionOnScrollDown,
  baseSpeed,
  scrollVelocity,
}: {
  items: VerifiedSkill[];
  directionOnScrollDown: 1 | -1;
  baseSpeed: number;
  scrollVelocity: ReturnType<typeof useSpring>;
}) {
  const prefersReduced = useReducedMotion();
  const seqRef = useRef<HTMLDivElement>(null);
  const seqWidthRef = useRef(0);
  const xPosRef = useRef(0);
  const speedRef = useRef(baseSpeed * directionOnScrollDown);
  const scrollDirRef = useRef<1 | -1>(1);
  const x = useMotionValue(0);

  // Repeat items twice per sequence so even the widest desktop screen is cleanly spanned
  const sequenceItems = [...items, ...items];

  useEffect(() => {
    const el = seqRef.current;
    if (!el) return;

    const updateWidth = () => {
      seqWidthRef.current = el.getBoundingClientRect().width;
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_time, delta) => {
    if (prefersReduced) return;
    const seqWidth = seqWidthRef.current;
    if (seqWidth <= 0) return;

    const dt = Math.min(delta, 64) / 1000;
    const rawVel = scrollVelocity.get();

    if (rawVel > 6) {
      scrollDirRef.current = 1;
    } else if (rawVel < -6) {
      scrollDirRef.current = -1;
    }

    // Clamp extreme scroll spikes while preserving crisp velocity response
    const clampedVel = Math.max(-1600, Math.min(1600, rawVel));
    const targetSpeed =
      directionOnScrollDown *
      (baseSpeed * scrollDirRef.current + clampedVel * 0.28);

    const blend = 1 - Math.exp(-delta * 0.012);
    speedRef.current += (targetSpeed - speedRef.current) * blend;

    let nextX = xPosRef.current + speedRef.current * dt;
    // Wrap seamlessly into (-seqWidth, 0] so clones align pixel-for-pixel
    nextX = ((nextX % seqWidth) - seqWidth) % seqWidth;
    xPosRef.current = nextX;
    x.set(nextX);
  });

  if (prefersReduced) {
    return (
      <div className="flex flex-wrap gap-3 px-5 sm:px-8">
        {items.map((skill) => (
          <SkillBadge key={skill.id} skill={skill} isPrimary />
        ))}
      </div>
    );
  }

  return (
    <div className="relative overflow-x-clip py-1.5">
      <motion.div
        style={{ x }}
        className="flex w-max will-change-transform"
      >
        {/* Sequence 0: Primary accessible sequence */}
        <div
          ref={seqRef}
          className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
        >
          {sequenceItems.map((skill, idx) => (
            <SkillBadge
              key={`primary-${skill.id}-${idx}`}
              skill={skill}
              isPrimary={idx < items.length}
            />
          ))}
        </div>

        {/* Sequence 1 & 2: Visual clones hidden from screen readers */}
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
        >
          {sequenceItems.map((skill, idx) => (
            <SkillBadge
              key={`clone1-${skill.id}-${idx}`}
              skill={skill}
              isPrimary={false}
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
        >
          {sequenceItems.map((skill, idx) => (
            <SkillBadge
              key={`clone2-${skill.id}-${idx}`}
              skill={skill}
              isPrimary={false}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function ScrollReactiveMarquee() {
  const { scrollY } = useScroll();
  const scrollVelocityRaw = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocityRaw, {
    damping: 42,
    stiffness: 320,
  });
  const [scrollDirectionLabel, setScrollDirectionLabel] = useState<
    "Down · Forward" | "Up · Reversed"
  >("Down · Forward");

  useEffect(() => {
    const unsubscribe = scrollVelocityRaw.on("change", (latest) => {
      if (latest > 10) setScrollDirectionLabel("Down · Forward");
      else if (latest < -10) setScrollDirectionLabel("Up · Reversed");
    });
    return () => unsubscribe();
  }, [scrollVelocityRaw]);

  return (
    <section
      aria-label="Scroll-reactive verified technology marquee"
      className="relative overflow-hidden border-y border-[#282D2B] bg-[#101214] py-10 sm:py-14"
    >
      <div className="mx-auto mb-6 flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 sm:px-8">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-[#C5F467] uppercase">
            Scroll-Reactive Technology Stream
          </p>
          <p className="mt-1 text-xs text-[#969B99] sm:text-sm">
            Scroll down or up to control stream velocity and reverse all rows in
            real time.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-sm border border-[#282D2B] bg-[#08090A] px-3 py-1 font-mono text-[11px] text-[#969B99]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
          <span>Scroll Vector: {scrollDirectionLabel}</span>
        </span>
      </div>

      {/* Edge fade masks */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#101214] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#101214] to-transparent sm:w-24"
        />

        <div className="space-y-3 sm:space-y-4">
          {MARQUEE_ROWS.map((row) => (
            <MarqueeRow
              key={row.id}
              items={row.items}
              directionOnScrollDown={row.directionOnScrollDown}
              baseSpeed={row.baseSpeed}
              scrollVelocity={smoothVelocity}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
