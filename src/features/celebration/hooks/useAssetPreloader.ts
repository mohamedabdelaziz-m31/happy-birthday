"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { SiteSettings } from "@/shared/types/domain";

const STATIC_CELEBRATION_IMAGES = [
  "/images/flag.png",
  "/images/hat.png",
  "/images/balloon.png",
  "/images/flower.png",
  "/images/decorate-bottom.png",
  "/images/smiley.png",
  "/images/envelopes/envelope-1-closed.png",
  "/images/envelopes/envelope-1-open.png",
  "/images/envelopes/envelope-2-closed.png",
  "/images/envelopes/envelope-2-open.png",
  "/images/envelopes/envelope-3-closed.png",
  "/images/envelopes/envelope-3-open.png",
] as const;

const PER_ASSET_TIMEOUT_MS = 10_000;
const GLOBAL_PRELOAD_TIMEOUT_MS = 14_000;

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T | void> {
  return new Promise((resolve) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve();
      }
    }, timeoutMs);

    promise
      .then((value) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(value);
        }
      })
      .catch(() => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve();
        }
      });
  });
}

function preloadImage(src: string, cache: HTMLImageElement[]): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    cache.push(img);

    const done = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => {}).finally(() => resolve());
      } else {
        resolve();
      }
    };

    img.onload = done;
    img.onerror = () => resolve();
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      done();
    }
  });
}

function preloadAudio(audio: HTMLAudioElement | null): Promise<void> {
  if (!audio) return Promise.resolve();
  if (audio.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const finish = () => {
      audio.removeEventListener("canplay", finish);
      audio.removeEventListener("canplaythrough", finish);
      audio.removeEventListener("loadeddata", finish);
      audio.removeEventListener("error", finish);
      resolve();
    };

    audio.addEventListener("canplay", finish, { once: true });
    audio.addEventListener("canplaythrough", finish, { once: true });
    audio.addEventListener("loadeddata", finish, { once: true });
    audio.addEventListener("error", finish, { once: true });

    if (audio.preload !== "auto") {
      audio.preload = "auto";
    }
    if (audio.readyState === HTMLMediaElement.HAVE_NOTHING) {
      audio.load();
    }
  });
}

function preloadFonts(): Promise<void> {
  if (typeof document === "undefined" || !("fonts" in document)) {
    return Promise.resolve();
  }
  return document.fonts.ready.then(() => undefined).catch(() => undefined);
}

export interface AssetPreloadState {
  isReady: boolean;
  progress: number;
}

export function useAssetPreloader(
  settings: SiteSettings,
  audioRef: RefObject<HTMLAudioElement | null>,
): AssetPreloadState {
  const [isReady, setIsReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const imageCacheRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    let cancelled = false;
    const cache: HTMLImageElement[] = [];
    imageCacheRef.current = cache;

    const dynamicImages = [
      settings.profile_image,
      settings.card1_image,
      settings.card2_image,
      settings.card3_image,
    ].filter((url): url is string => typeof url === "string" && url.trim().length > 0);

    const uniqueImages = Array.from(new Set([...STATIC_CELEBRATION_IMAGES, ...dynamicImages]));
    const totalTasks = uniqueImages.length + 2; // images + audio + fonts
    let completedTasks = 0;

    const markTaskComplete = () => {
      if (cancelled) return;
      completedTasks += 1;
      setProgress(Math.min(100, Math.round((completedTasks / totalTasks) * 100)));
    };

    const startPreloading = () => {
      const imageTasks = uniqueImages.map((src) =>
        withTimeout(preloadImage(src, cache), PER_ASSET_TIMEOUT_MS).then(markTaskComplete),
      );

      const audioTask = withTimeout(preloadAudio(audioRef.current), PER_ASSET_TIMEOUT_MS).then(
        markTaskComplete,
      );

      const fontsTask = withTimeout(preloadFonts(), 5_000).then(markTaskComplete);

      const allTasks = Promise.all([...imageTasks, audioTask, fontsTask]);

      withTimeout(allTasks, GLOBAL_PRELOAD_TIMEOUT_MS).then(() => {
        if (!cancelled) {
          setProgress(100);
          setIsReady(true);
        }
      });
    };

    // Defer slightly so initial CakeLoader SVG paint is completely uninterrupted
    const startTimer = setTimeout(startPreloading, 60);

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
    };
  }, [
    settings.profile_image,
    settings.card1_image,
    settings.card2_image,
    settings.card3_image,
    audioRef,
  ]);

  return { isReady, progress };
}
