import type { CSSProperties } from "react";

interface DecorationsProps {
  visible: boolean;
}

const STARS = [
  { className: "star1", delay: "0s" },
  { className: "star2", delay: "0.12s" },
  { className: "star3", delay: "0.24s" },
  { className: "star4", delay: "0.36s" },
  { className: "star5", delay: "0.48s" },
] as const;

const FLOWERS = [
  { className: "decorate_flower--one", delay: "0.1s" },
  { className: "decorate_flower--two", delay: "0.25s" },
  { className: "decorate_flower--three", delay: "0.4s" },
] as const;

export function Decorations({ visible }: DecorationsProps) {
  const activeClass = visible ? "timeline-stage-active" : "timeline-stage-hidden";

  return (
    <>
      {STARS.map((star) => (
        <div
          key={star.className}
          className={`decorate_star ${star.className} ${activeClass}`}
          style={{ "--t": star.delay } as CSSProperties}
        />
      ))}

      {FLOWERS.map((flower) => (
        <div
          key={flower.className}
          className={`${flower.className} ${activeClass}`}
          style={{ "--t": flower.delay } as CSSProperties}
        >
          <img alt="" src="/images/flower.png" width={20} />
        </div>
      ))}

      <div className={`decorate_bottom ${activeClass}`}>
        <img alt="" src="/images/decorate-bottom.png" width={100} />
      </div>
      <div className={`smiley__icon ${activeClass}`}>
        <img alt="" src="/images/smiley.png" width={100} />
      </div>
    </>
  );
}
