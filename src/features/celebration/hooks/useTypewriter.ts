"use client";

import { useEffect, useRef, useState } from "react";
import { APP_CONFIG } from "@/config/constants";

interface TypewriterResult {
  displayText: string;
  isComplete: boolean;
}

export function useTypewriter(
  text: string,
  enabled: boolean,
  startDelayMs: number = APP_CONFIG.DATE_TYPING_START_DELAY_MS,
  charIntervalMs: number = APP_CONFIG.DATE_TYPING_CHAR_INTERVAL_MS,
): TypewriterResult {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!enabled || completedRef.current) return;

    const chars = text.split("");
    let index = 0;
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const startTimeout = setTimeout(() => {
      intervalId = setInterval(() => {
        if (index < chars.length) {
          index += 1;
          setDisplayText(chars.slice(0, index).join(""));
        } else {
          if (intervalId) clearInterval(intervalId);
          completedRef.current = true;
          setIsComplete(true);
        }
      }, charIntervalMs);
    }, startDelayMs);

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, enabled, startDelayMs, charIntervalMs]);

  return { displayText, isComplete };
}
