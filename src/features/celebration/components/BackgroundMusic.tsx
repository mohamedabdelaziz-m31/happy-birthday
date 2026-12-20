"use client";

import type { RefObject } from "react";
import { Pause, Play } from "lucide-react";
import { useBackgroundAudio } from "@/features/celebration/hooks/useBackgroundAudio";

interface BackgroundMusicProps {
  audioRef: RefObject<HTMLAudioElement | null>;
  showControl: boolean;
}

export function BackgroundMusic({ audioRef, showControl }: BackgroundMusicProps) {
  const { isPlaying, toggle } = useBackgroundAudio(audioRef, showControl);

  return (
    <>
      <audio ref={audioRef} id="bgMusic" loop preload="auto">
        <source src="/audio/bg-music.mp3" type="audio/mpeg" />
      </audio>

      {showControl && (
        <button
          type="button"
          id="musicControlBtn"
          className={`music-control-btn ${isPlaying ? "music-control-btn--playing" : ""}`}
          onClick={toggle}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          aria-pressed={isPlaying}
          title={isPlaying ? "Pause music" : "Play music"}
        >
          <span className="music-control-btn__icon" aria-hidden="true">
            {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          </span>
          <span className="music-control-btn__label">{isPlaying ? "Pause" : "Play Music"}</span>
        </button>
      )}
    </>
  );
}
