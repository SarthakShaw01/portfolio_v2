"use client";

import { useAttendiqReveal } from "@/hooks/useAttendiqReveal";

export function ResumeAttendiqEntry() {
  const isRevealed = useAttendiqReveal();

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-semibold text-neutral-950">
          ATTENDIQ — Intelligent Academic Attendance &amp; Productivity System
        </p>
        <span className="font-mono text-[11px] font-semibold text-neutral-600">
          {isRevealed ? "IN DEVELOPMENT" : "UPCOMING · 8 MAR 2027"}
        </span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-neutral-700 sm:text-sm">
        {isRevealed
          ? "Major academic Android mobile application currently in phase-wise development to digitize attendance tracking and academic analytics."
          : "Planned major academic Android mobile application designed to digitize attendance tracking and academic analytics in seven development phases."}
      </p>
      <p className="mt-1 font-mono text-[11px] text-neutral-600">
        {isRevealed ? "Stack" : "Planned Stack"}: Flutter · Dart · Python ·
        REST API
      </p>
    </div>
  );
}
