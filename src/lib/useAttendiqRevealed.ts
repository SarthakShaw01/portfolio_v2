"use client";

import { useEffect, useState } from "react";
import { ATTENDIQ_REVEAL_TIMESTAMP } from "@/data/upcomingProject";

export function useAttendiqRevealed(): boolean {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const check = () => {
      const isNowRevealed = Date.now() >= ATTENDIQ_REVEAL_TIMESTAMP;
      setRevealed((prev) => (prev === isNowRevealed ? prev : isNowRevealed));
      return isNowRevealed;
    };

    if (check()) return;

    const timer = window.setInterval(() => {
      if (check()) {
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return revealed;
}
