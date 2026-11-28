import test from 'node:test';
import assert from 'node:assert/strict';
import jokerCardsData from '../data/jokerCards.json';
import type { JokerCardSpirit } from '../types/game';
import { findNearestGalleryTarget } from '../utils/galleryProximity';

const cards = jokerCardsData as JokerCardSpirit[];

test('detects nearest Joker Card pedestal when within interaction radius', () => {
  const res = findNearestGalleryTarget(1615, cards, 2490, 118);
  assert.equal(res.nearestCard?.id, 'jeckel-brothers');
  assert.equal(res.distanceToCard, 15);
  assert.equal(res.nearArchway, false);
});

test('returns null card when player stands out of range between pedestals', () => {
  const res = findNearestGalleryTarget(480, cards, 2490, 100);
  assert.equal(res.nearestCard, null);
  assert.equal(res.nearArchway, false);
});

test('detects Midway Stage archway at far right of gallery', () => {
  const res = findNearestGalleryTarget(2470, cards, 2490, 118);
  assert.equal(res.nearArchway, true);
  assert.equal(res.distanceToArchway, 20);
});
