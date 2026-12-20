"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import confetti from "canvas-confetti";
import { Heart, Sparkles, X } from "lucide-react";
import type { CelebrationStage } from "@/features/celebration/hooks/useCelebrationTimeline";
import type { SiteSettings } from "@/shared/types/domain";

interface BirthdayEnvelopeCardProps {
  settings: SiteSettings;
  stage: CelebrationStage;
}

interface EnvelopeItem {
  id: string;
  label: string;
  closedImage: string;
  openImage: string;
  image: string;
  badge: string;
  message: string;
  author?: string;
  delay: string;
}

const CIRCLE_CHARS = "happy-birthday-".split("");
const CARD_REVEAL_DELAY_MS = 320;
const ENVELOPE_CLOSE_DELAY_MS = 220;

export function BirthdayEnvelopeCard({ settings, stage }: BirthdayEnvelopeCardProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [cardVisibleIds, setCardVisibleIds] = useState<Record<string, boolean>>({});
  const [lastActiveId, setLastActiveId] = useState<string | null>(null);
  const timersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const showRotatingCircle = stage >= 2;
  const showBalloonsAndEnvelopes = stage >= 6;

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      Object.values(timers).forEach(clearTimeout);
    };
  }, []);

  const envelopes: EnvelopeItem[] = [
    {
      id: "env-1",
      label: "Special Letter",
      closedImage: "/images/envelopes/envelope-1-closed.png",
      openImage: "/images/envelopes/envelope-1-open.png",
      image: settings.profile_image,
      badge: `Dear ${settings.recipient_name}`,
      message: settings.small_letter_content,
      author: settings.small_letter_author,
      delay: "0s",
    },
    {
      id: "env-2",
      label: "Wish #2",
      closedImage: "/images/envelopes/envelope-2-closed.png",
      openImage: "/images/envelopes/envelope-2-open.png",
      image: settings.card1_image,
      badge: settings.card1_title,
      message: settings.card1_text,
      delay: "0.15s",
    },
    {
      id: "env-3",
      label: "Wish #3",
      closedImage: "/images/envelopes/envelope-3-closed.png",
      openImage: "/images/envelopes/envelope-3-open.png",
      image: settings.card2_image,
      badge: settings.card2_title,
      message: settings.card2_text,
      delay: "0.3s",
    },
  ];

  const clearTimer = (id: string) => {
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
  };

  const handleOpen = (id: string) => {
    clearTimer(id);
    setLastActiveId(id);
    setOpenIds((prev) => ({ ...prev, [id]: true }));

    timersRef.current[id] = setTimeout(() => {
      setCardVisibleIds((prev) => ({ ...prev, [id]: true }));
      delete timersRef.current[id];
    }, CARD_REVEAL_DELAY_MS);

    confetti({
      particleCount: 45,
      spread: 70,
      origin: { x: 0.65, y: 0.5 },
      colors: ["#ff7882", "#ffd1dc", "#ff4d6d", "#fff59d", "#ffffff"],
    });
  };

  const handleClose = (id: string) => {
    clearTimer(id);
    setCardVisibleIds((prev) => ({ ...prev, [id]: false }));

    timersRef.current[id] = setTimeout(() => {
      setOpenIds((prev) => ({ ...prev, [id]: false }));
      delete timersRef.current[id];
    }, ENVELOPE_CLOSE_DELAY_MS);
  };

  const handleToggle = (id: string) => {
    if (openIds[id]) {
      handleClose(id);
    } else {
      handleOpen(id);
    }
  };

  return (
    <div className="right">
      <div
        className={`balloon_one ${
          showBalloonsAndEnvelopes ? "timeline-stage-active" : "timeline-stage-hidden"
        }`}
      >
        <img alt="" src="/images/balloon.png" width={100} />
      </div>

      <div className="photo-envelopes-grid">
        {envelopes.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          const isCardVisible = Boolean(cardVisibleIds[item.id]);
          const isTopLayer = lastActiveId === item.id;

          return (
            <div
              key={item.id}
              className={`photo-envelope-stage ${isOpen ? "is-open" : ""} ${
                isTopLayer ? "is-top-layer" : ""
              } ${showBalloonsAndEnvelopes ? "timeline-stage-active" : "timeline-stage-hidden"}`}
              style={{ "--env-delay": item.delay } as CSSProperties}
            >
              <div
                className={`photo-envelope ${isOpen ? "photo-envelope--open" : ""}`}
                onClick={() => handleToggle(item.id)}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-label={`${isOpen ? "Close" : "Open"} ${item.label}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleToggle(item.id);
                  }
                }}
              >
                <div className="photo-envelope__media">
                  <img
                    src={item.closedImage}
                    alt={`${item.label} closed`}
                    className="photo-envelope__img photo-envelope__img--closed"
                    draggable={false}
                  />
                  <img
                    src={item.openImage}
                    alt={`${item.label} open`}
                    className="photo-envelope__img photo-envelope__img--open"
                    draggable={false}
                  />
                </div>
                {!isOpen && (
                  <div className="photo-envelope__hint">
                    <Sparkles size={12} className="inline-block mr-1" />
                    {item.label}
                  </div>
                )}
              </div>

              <div className={`photo-card ${isCardVisible ? "photo-card--visible" : ""}`}>
                <button
                  type="button"
                  onClick={() => handleClose(item.id)}
                  aria-label="Close birthday card"
                  className="photo-card__close"
                >
                  <X size={16} />
                </button>

                <span className="photo-card__sparkle photo-card__sparkle--1">✨</span>
                <span className="photo-card__sparkle photo-card__sparkle--2">💖</span>
                <span className="photo-card__sparkle photo-card__sparkle--3">🌸</span>
                <span className="photo-card__sparkle photo-card__sparkle--4">✨</span>

                <div className="photo-card__frame-outer">
                  <div className="photo-card__frame-inner">
                    {item.image ? (
                      <img src={item.image} alt={item.badge} className="photo-card__img" />
                    ) : (
                      <div className="photo-card__fallback">🎂</div>
                    )}
                  </div>
                </div>

                <div className="photo-card__badge">
                  <Heart className="inline-block fill-current" size={14} />
                  <span>{item.badge}</span>
                  <Heart className="inline-block fill-current" size={14} />
                </div>

                <div className="photo-card__message">
                  <p style={{ whiteSpace: "pre-line" }}>{item.message}</p>
                  {item.author && <span className="photo-card__author">— {item.author}</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Rotating Happy Birthday Circle */}
      <div
        className={`cricle ${showRotatingCircle ? "timeline-stage-active" : "timeline-stage-hidden"}`}
      >
        <div className="text__cricle" style={{ position: "relative" }}>
          {CIRCLE_CHARS.map((char, idx) => (
            <span key={idx} style={{ "--i": idx + 1 } as CSSProperties}>
              {char}
            </span>
          ))}
        </div>
        <Heart className="fa-heart inline-block fill-current text-[#FF7882]" size={22} />
      </div>
    </div>
  );
}
