"use client";

import { useState, type CSSProperties } from "react";

interface EnvelopeLetterProps {
  content: string;
  author: string;
  visible: boolean;
}

export function EnvelopeLetter({ content, author, visible }: EnvelopeLetterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const toggleOpen = () => {
    if (isOpen) {
      close();
      return;
    }
    setIsClosing(false);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setIsClosing(true);
    setTimeout(() => setIsClosing(false), 600);
  };

  const classes = [
    "small-rajib-letter",
    visible ? "timeline-stage-active" : "timeline-stage-hidden",
    isOpen ? "small-rajib-letter--open" : "",
    isClosing ? "small-rajib-letter--close" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const paragraphs = content.split(/\n\s*\n/).filter((p) => p.trim().length > 0);

  return (
    <section
      className="smallLetter absolute md:-bottom-26 -bottom-40 md:left-[45%] left-[50%] -translate-x-1/2"
      style={{ "--t": "0.35s" } as CSSProperties}
    >
      <div className={classes} id="smallLetter">
        <div
          className="small-rajib-envelope"
          id="smallEnvelope"
          onClick={toggleOpen}
          style={{
            opacity: isOpen ? 0 : 1,
            pointerEvents: isOpen ? "none" : "auto",
            transition: "opacity 0.4s ease",
          }}
        >
          <div className="small-rajib-envelope-flap" />
          <div className="small-rajib-envelope-paper" />
          <div className="small-rajib-envelope-detail" />
        </div>

        <div className="small-rajib-paper">
          <div className="small-rajib-paper-content">
            <div
              className="small-rajib-paper-close"
              id="smallPaperClose"
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
            >
              x
            </div>
            <div className="message-content">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx} style={{ whiteSpace: "pre-line" }}>
                  {paragraph}
                </p>
              ))}
              {author && <p style={{ fontStyle: "italic", marginTop: "8px" }}>— {author}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
