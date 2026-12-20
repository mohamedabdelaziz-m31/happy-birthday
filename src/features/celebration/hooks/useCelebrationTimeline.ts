"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Celebration animation stages (monotonic, runs once per mount):
 * 0: Inactive (cake loader still visible)
 * 1: Stage 1 — Side garlands (left & right) + background black stars & decorations (parallel)
 * 2: Stage 2 — Rotating "Happy Birthday" circle
 * 3: Stage 3 — Main "Happy Birthday" title text
 * 4: Stage 4 — Party cone / hat (القمع)
 * 5: Stage 5 — "Special Day" & "Leave a Message For Me" (parallel)
 * 6: Stage 6 & 7 — Multi-balloon launch + all 4 envelopes (parallel)
 */
export type CelebrationStage = 0 | 1 | 2 | 3 | 4 | 5 | 6;

const STAGE_SCHEDULE: ReadonlyArray<{ stage: CelebrationStage; delayMs: number }> = [
  { stage: 1, delayMs: 0 },
  { stage: 2, delayMs: 1600 },
  { stage: 3, delayMs: 2900 },
  { stage: 4, delayMs: 5300 },
  { stage: 5, delayMs: 6900 },
  { stage: 6, delayMs: 9000 },
];

export function useCelebrationTimeline(active: boolean): CelebrationStage {
  const [stage, setStage] = useState<CelebrationStage>(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active || startedRef.current) return;
    startedRef.current = true;

    const timers: ReturnType<typeof setTimeout>[] = [];

    for (const entry of STAGE_SCHEDULE) {
      if (entry.delayMs === 0) {
        setStage(entry.stage);
      } else {
        const timer = setTimeout(() => {
          setStage((prev) => (entry.stage > prev ? entry.stage : prev));
        }, entry.delayMs);
        timers.push(timer);
      }
    }

    return () => {
      for (const timer of timers) {
        clearTimeout(timer);
      }
    };
  }, [active]);

  return stage;
}
