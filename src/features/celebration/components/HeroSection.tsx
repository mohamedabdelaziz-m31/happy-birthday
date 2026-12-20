"use client";

import type { CSSProperties } from "react";
import type { CelebrationStage } from "@/features/celebration/hooks/useCelebrationTimeline";
import { useTypewriter } from "@/features/celebration/hooks/useTypewriter";

interface HeroSectionProps {
  birthdayDate: string;
  stage: CelebrationStage;
  onOpenMessageModal: () => void;
}

const HAPPY_LETTERS = [
  { char: "H", delay: "0s" },
  { char: "a", delay: "0.15s" },
  { char: "p", delay: "0.3s" },
  { char: "p", delay: "0.45s" },
  { char: "y", delay: "0.6s" },
] as const;

const BIRTHDAY_LETTERS = [
  { char: "B", delay: "0.75s" },
  { char: "i", delay: "0.9s" },
  { char: "r", delay: "1.05s" },
  { char: "t", delay: "1.2s" },
  { char: "h", delay: "1.35s" },
  { char: "d", delay: "1.5s" },
  { char: "a", delay: "1.65s" },
  { char: "y", delay: "1.8s" },
] as const;

function StarBadge() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24">
      <path
        fill="#a31414"
        d="M18.483 16.767A8.5 8.5 0 0 1 8.118 7.081a1 1 0 0 1-.113.097c-.28.213-.63.292-1.33.45l-.635.144c-2.46.557-3.69.835-3.983 1.776c-.292.94.546 1.921 2.223 3.882l.434.507c.476.557.715.836.822 1.18c.107.345.071.717-.001 1.46l-.066.677c-.253 2.617-.38 3.925.386 4.506s1.918.052 4.22-1.009l.597-.274c.654-.302.981-.452 1.328-.452s.674.15 1.329.452l.595.274c2.303 1.06 3.455 1.59 4.22 1.01c.767-.582.64-1.89.387-4.507z"
      />
      <path
        fill="#a31414"
        d="m9.153 5.408l-.328.588c-.36.646-.54.969-.82 1.182q.06-.045.113-.097a8.5 8.5 0 0 0 10.366 9.686l-.02-.19c-.071-.743-.107-1.115 0-1.46c.107-.344.345-.623.822-1.18l.434-.507c1.677-1.96 2.515-2.941 2.222-3.882c-.292-.941-1.522-1.22-3.982-1.776l-.636-.144c-.699-.158-1.049-.237-1.33-.45c-.28-.213-.46-.536-.82-1.182l-.327-.588C13.58 3.136 12.947 2 12 2s-1.58 1.136-2.847 3.408"
        opacity="0.5"
      />
    </svg>
  );
}

export function HeroSection({ birthdayDate, stage, onOpenMessageModal }: HeroSectionProps) {
  const showTitle = stage >= 3;
  const showHat = stage >= 4;
  const showFinalPhrases = stage >= 5;

  const { displayText, isComplete } = useTypewriter(
    birthdayDate || "Special Day",
    showFinalPhrases,
    600,
    70,
  );

  return (
    <div className="left">
      <div className="title">
        <h1 className={`happy ${showTitle ? "timeline-stage-active" : "timeline-stage-hidden"}`}>
          {HAPPY_LETTERS.map((item, idx) => (
            <span key={idx} style={{ "--t": item.delay } as CSSProperties}>
              {item.char}
            </span>
          ))}
        </h1>
        <h1
          className={`birthday ${showTitle ? "timeline-stage-active" : "timeline-stage-hidden"}`}
          id="mainBirthdayText"
        >
          {BIRTHDAY_LETTERS.map((item, idx) => (
            <span key={idx} style={{ "--t": item.delay } as CSSProperties}>
              {item.char}
            </span>
          ))}
        </h1>
        <div className={`hat ${showHat ? "timeline-stage-active" : "timeline-stage-hidden"}`}>
          <img alt="" src="/images/hat.png" width={130} />
        </div>
      </div>

      <div className={`date__of__birth ${showFinalPhrases ? "timeline-stage-active" : "timeline-stage-hidden"}`}>
        {isComplete && <StarBadge />}
        <span>{displayText}</span>
        {isComplete && <StarBadge />}
      </div>

      <div
        className={`btn flex md:gap-2 md:flex-row flex-col ${
          showFinalPhrases ? "timeline-stage-active" : "timeline-stage-hidden"
        }`}
      >
        <div id="Fromnana" style={{ cursor: "pointer" }} onClick={onOpenMessageModal}>
          <div className="flex items-center gap-2 md:text-[1rem] text-sm">
            <svg className="w-7 h-7" viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M65.086 55.5H6.878A2.877 2.877 0 0 1 4 52.623V17.248A2.25 2.25 0 0 1 6.248 15h59.446A2.306 2.306 0 0 1 68 17.306v35.28a2.914 2.914 0 0 1-2.914 2.914"
                fill="#fff"
              />
              <path
                d="M47.064 33.552A5.885 5.885 0 0 0 36 30.755a5.885 5.885 0 0 0-11.064 2.797c0 1.398.49 2.68 1.304 3.69l-.002.002L36 49.342l9.762-12.098l-.003-.002a5.86 5.86 0 0 0 1.305-3.69"
                fill="#ea5a47"
              />
              <g fill="none" stroke="#000" strokeMiterlimit="10" strokeWidth="2">
                <path
                  d="M65.086 55.5H6.878A2.877 2.877 0 0 1 4 52.623V17.248A2.25 2.25 0 0 1 6.248 15h59.446A2.306 2.306 0 0 1 68 17.306v35.28a2.914 2.914 0 0 1-2.914 2.914"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="m5 16l15 16m47-16L52 32" strokeLinecap="round" />
                <path
                  d="M47.064 33.552A5.885 5.885 0 0 0 36 30.755a5.885 5.885 0 0 0-11.064 2.797c0 1.398.49 2.68 1.304 3.69l-.002.002L36 49.342l9.762-12.098l-.003-.002a5.86 5.86 0 0 0 1.305-3.69z"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
            Leave a Message For Me
          </div>
        </div>
      </div>
    </div>
  );
}
