"use client";

import type { CSSProperties } from "react";

interface FloatingBalloonsProps {
  active: boolean;
}

interface BalloonSpec {
  id: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
  swayDuration: string;
  swayDistance: string;
  tilt: string;
  filter: string;
  opacity: number;
}

const BALLOONS: ReadonlyArray<BalloonSpec> = [
  { id: "b1", left: "4%", size: 84, delay: "0s", duration: "9.2s", swayDuration: "3.1s", swayDistance: "18px", tilt: "-4deg", filter: "none", opacity: 0.92 },
  { id: "b2", left: "88%", size: 78, delay: "0.35s", duration: "10.4s", swayDuration: "3.6s", swayDistance: "-22px", tilt: "5deg", filter: "hue-rotate(-14deg) saturate(1.08)", opacity: 0.9 },
  { id: "b3", left: "16%", size: 68, delay: "0.75s", duration: "11.2s", swayDuration: "2.9s", swayDistance: "24px", tilt: "3deg", filter: "hue-rotate(12deg) brightness(1.04)", opacity: 0.85 },
  { id: "b4", left: "74%", size: 90, delay: "1.15s", duration: "8.8s", swayDuration: "3.4s", swayDistance: "-16px", tilt: "-3deg", filter: "none", opacity: 0.9 },
  { id: "b5", left: "29%", size: 62, delay: "1.6s", duration: "12.0s", swayDuration: "3.8s", swayDistance: "20px", tilt: "-5deg", filter: "hue-rotate(-20deg) brightness(1.05)", opacity: 0.8 },
  { id: "b6", left: "61%", size: 72, delay: "2.05s", duration: "9.8s", swayDuration: "3.2s", swayDistance: "-24px", tilt: "4deg", filter: "hue-rotate(18deg) saturate(0.95)", opacity: 0.84 },
  { id: "b7", left: "9%", size: 92, delay: "2.55s", duration: "10.8s", swayDuration: "3.5s", swayDistance: "16px", tilt: "2deg", filter: "hue-rotate(-8deg) saturate(1.06)", opacity: 0.9 },
  { id: "b8", left: "82%", size: 66, delay: "3.0s", duration: "11.6s", swayDuration: "2.8s", swayDistance: "-18px", tilt: "-4deg", filter: "hue-rotate(8deg) brightness(1.03)", opacity: 0.85 },
  { id: "b9", left: "44%", size: 60, delay: "3.5s", duration: "12.4s", swayDuration: "4.0s", swayDistance: "22px", tilt: "3deg", filter: "none", opacity: 0.78 },
  { id: "b10", left: "92%", size: 80, delay: "4.05s", duration: "9.5s", swayDuration: "3.3s", swayDistance: "-20px", tilt: "-3deg", filter: "hue-rotate(-16deg) brightness(1.04)", opacity: 0.9 },
  { id: "b11", left: "22%", size: 76, delay: "4.6s", duration: "10.2s", swayDuration: "3.0s", swayDistance: "19px", tilt: "4deg", filter: "hue-rotate(15deg) saturate(1.05)", opacity: 0.86 },
  { id: "b12", left: "68%", size: 70, delay: "5.2s", duration: "11.0s", swayDuration: "3.7s", swayDistance: "-21px", tilt: "-2deg", filter: "none", opacity: 0.85 },
];

export function FloatingBalloons({ active }: FloatingBalloonsProps) {
  if (!active) return null;

  return (
    <div className="floating-balloons-layer" aria-hidden="true">
      {BALLOONS.map((balloon) => (
        <div
          key={balloon.id}
          className="floating-balloon"
          style={
            {
              left: balloon.left,
              width: `${balloon.size}px`,
              "--balloon-delay": balloon.delay,
              "--balloon-duration": balloon.duration,
              "--balloon-opacity": balloon.opacity,
            } as CSSProperties
          }
        >
          <div
            className="floating-balloon__sway"
            style={
              {
                "--sway-duration": balloon.swayDuration,
                "--sway-distance": balloon.swayDistance,
                "--balloon-tilt": balloon.tilt,
              } as CSSProperties
            }
          >
            <img
              alt=""
              src="/images/balloon.png"
              className="floating-balloon__img"
              style={{ filter: balloon.filter }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
