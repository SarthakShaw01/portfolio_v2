"use client";

import { useEffect, useState } from "react";
import { ATTENDIQ_REVEAL_TIMESTAMP } from "@/data/upcomingProject";

export function useAttendiqReveal(): boolean {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const check = () => {
      const revealed = Date.now() >= ATTENDIQ_REVEAL_TIMESTAMP;
      setIsRevealed(revealed);
      return revealed;
    };

    if (check()) return;

    const remaining = ATTENDIQ_REVEAL_TIMESTAMP - Date.now();
    // Schedule exact flip if within ~24 days (safe setTimeout limit), otherwise recheck periodically
    if (remaining <= 2_000_000_000) {
      const timeoutId = window.setTimeout(() => {
        check();
      }, remaining + 50);
      return () => window.clearTimeout(timeoutId);
    }

    const intervalId = window.setInterval(check, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return isRevealed;
}
