import type { JokerCardSpirit } from '../types/game';

export interface GalleryProximityResult {
  nearestCard: JokerCardSpirit | null;
  distanceToCard: number;
  nearArchway: boolean;
  distanceToArchway: number;
}

/**
 * Finds the nearest Joker's Card pedestal within interactRadiusPx and checks
 * whether the player is standing near the Midway Stage archway.
 */
export function findNearestGalleryTarget(
  playerX: number,
  cards: JokerCardSpirit[],
  archwayX: number,
  interactRadiusPx = 118
): GalleryProximityResult {
  let nearestCard: JokerCardSpirit | null = null;
  let minDistance = Number.POSITIVE_INFINITY;

  for (const card of cards) {
    const dist = Math.abs(playerX - card.pedestalX);
    if (dist <= interactRadiusPx && dist < minDistance) {
      minDistance = dist;
      nearestCard = card;
    }
  }

  const distanceToArchway = Math.abs(playerX - archwayX);
  const nearArchway = distanceToArchway <= interactRadiusPx + 20;

  return {
    nearestCard,
    distanceToCard: nearestCard ? minDistance : Number.POSITIVE_INFINITY,
    nearArchway,
    distanceToArchway,
  };
}
