"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CalendarClock, Lock, Smartphone } from "lucide-react";
import {
  ATTENDIQ,
  ATTENDIQ_REVEAL_LABEL,
  ATTENDIQ_REVEAL_TIME_LABEL,
  getCountdownParts,
} from "@/data/upcomingProject";
import { emitSoundEvent } from "@/lib/soundEffects";
import { TiltCard } from "@/components/motion/MotionPrimitives";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function AttendiqCountdownCard() {
  const [nowMs, setNowMs] = useState<number | null>(null);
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
      { threshold: 0.25 }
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
    <TiltCard>
      <article className="group obsidian-card obsidian-interactive relative flex h-full flex-col justify-between overflow-hidden rounded-sm p-6 sm:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#C5F467] transition-transform duration-300 group-hover:scale-x-100"
        />

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs tracking-[0.16em] text-[#969B99] uppercase">
              04 / {ATTENDIQ.category}
            </span>

            {parts.isRevealed ? (
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#C5F467]/40 bg-[#C5F467]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#C5F467] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
                {ATTENDIQ.status} · Revealed
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#C5F467]/35 bg-[#C5F467]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#C5F467] uppercase">
                <CalendarClock className="h-3 w-3" aria-hidden="true" />
                <span>Kickoff · {ATTENDIQ_REVEAL_LABEL}</span>
              </span>
            )}
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#F4F5F3] transition-colors group-hover:text-[#C5F467] sm:text-[1.65rem]">
            {ATTENDIQ.name} — {ATTENDIQ.subtitle}
          </h3>

          {parts.isRevealed ? (
            <>
              <p className="mt-3 text-sm leading-relaxed text-[#969B99] sm:text-base">
                {ATTENDIQ.overview[0]}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Flutter", "Dart", "Python", "REST API", "Android"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-[#282D2B] bg-[#101214] px-2.5 py-1 font-mono text-[11px] text-[#F4F5F3]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </>
          ) : (
            <>
              <p className="mt-3 text-sm leading-relaxed text-[#969B99] sm:text-base">
                {ATTENDIQ.teaserSummary}
              </p>

              {/* Live countdown strip */}
              <div
                ref={countdownRef}
                aria-label={`Countdown to ${ATTENDIQ_REVEAL_LABEL}`}
                className="mt-6 grid grid-cols-4 gap-2 sm:gap-3"
              >
                {[
                  { label: "DAYS", value: ready ? pad(parts.days) : "--" },
                  { label: "HRS", value: ready ? pad(parts.hours) : "--" },
                  { label: "MIN", value: ready ? pad(parts.minutes) : "--" },
                  { label: "SEC", value: ready ? pad(parts.seconds) : "--" },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-sm border border-[#282D2B] bg-[#101214] px-2 py-2.5 text-center"
                  >
                    <p className="font-mono text-lg font-semibold tracking-tight text-[#C5F467] tabular-nums sm:text-xl">
                      {unit.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] tracking-widest text-[#969B99]">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#282D2B] pt-5">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#969B99]">
            {parts.isRevealed ? (
              <>
                <Smartphone className="h-3.5 w-3.5 text-[#C5F467]" aria-hidden="true" />
                <span>Android · 7 Phases</span>
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5 text-[#C5F467]" aria-hidden="true" />
                <span>Auto-unlocks {ATTENDIQ_REVEAL_TIME_LABEL}</span>
              </>
            )}
          </span>

          <Link
            href={ATTENDIQ.href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4F5F3] transition-colors group-hover:text-[#C5F467]"
          >
            <span>
              {parts.isRevealed ? "Inspect Project" : "View Countdown"}
            </span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </TiltCard>
  );
}
