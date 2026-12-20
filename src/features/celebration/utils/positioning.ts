import type { Position } from "@/shared/types/domain";

const MAX_PLACEMENT_ATTEMPTS = 50;
const CARD_PADDING_PX = 30;

/**
 * Finds a random percentage coordinate (10%–90%) inside the container
 * that does not visually overlap any obstacle elements (e.g. memory cards).
 */
export function findNonOverlappingPosition(
  container: HTMLElement | null,
  obstacles: Array<HTMLElement | null>
): Position {
  if (!container) {
    return { x: Math.random() * 80 + 10, y: Math.random() * 80 + 10 };
  }

  const containerRect = container.getBoundingClientRect();
  let x = 10;
  let y = 10;

  for (let attempt = 0; attempt < MAX_PLACEMENT_ATTEMPTS; attempt++) {
    x = Math.random() * 80 + 10;
    y = Math.random() * 80 + 10;

    const pxX = (x / 100) * containerRect.width;
    const pxY = (y / 100) * containerRect.height;

    const overlaps = obstacles.some((el) => {
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      const relX = rect.left - containerRect.left;
      const relY = rect.top - containerRect.top;
      return (
        pxX > relX - CARD_PADDING_PX &&
        pxX < relX + rect.width + CARD_PADDING_PX &&
        pxY > relY - CARD_PADDING_PX &&
        pxY < relY + rect.height + CARD_PADDING_PX
      );
    });

    if (!overlaps) break;
  }

  return { x, y };
}
