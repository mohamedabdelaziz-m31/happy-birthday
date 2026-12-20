"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

interface BackgroundAudioControls {
  isPlaying: boolean;
  toggle: () => void;
}

export function useBackgroundAudio(
  audioRef: RefObject<HTMLAudioElement | null>,
  canAutoPlay: boolean,
): BackgroundAudioControls {
  const [isPlaying, setIsPlaying] = useState(false);
  const userInteractedRef = useRef(false);
  const attemptedAutoPlayRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    setIsPlaying(!audio.paused && !audio.ended);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [audioRef]);

  useEffect(() => {
    if (!canAutoPlay || attemptedAutoPlayRef.current || userInteractedRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;

    attemptedAutoPlayRef.current = true;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Blocked by browser autoplay policy — stay paused until user clicks Play
        setIsPlaying(false);
      });
    }
  }, [audioRef, canAutoPlay]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    userInteractedRef.current = true;

    if (audio.paused || audio.ended) {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      audio.pause();
    }
  }, [audioRef]);

  return { isPlaying, toggle };
}
