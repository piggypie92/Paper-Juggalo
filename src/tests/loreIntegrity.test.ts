import test from 'node:test';
import assert from 'node:assert/strict';
import jokerCards from '../data/jokerCards.json';
import enemiesFile from '../data/enemies.json';
import dialogue from '../data/dialogue.json';

test('jokerCards.json contains all 7 First Deck cards with dual Jeckel Brothers and split Wraiths', () => {
  assert.equal(jokerCards.length, 7);

  const jeckel = jokerCards.find((c) => c.id === 'jeckel-brothers');
  assert.ok(jeckel);
  assert.equal(jeckel.isDualSpirit, true);
  assert.deepEqual(jeckel.spiritRigIds, ['spirit-jeckel-jake', 'spirit-jeckel-jack']);

  assert.ok(jokerCards.some((c) => c.id === 'wraith-shangri-la'));
  assert.ok(jokerCards.some((c) => c.id === 'wraith-hells-pit'));
});

test('dialogue.json has 100% coverage for all 7 cards and all 3 Midway Stage enemies', () => {
  const dialogueIds = new Set(dialogue.map((d) => d.id));
  assert.ok(dialogueIds.has('intro-gallery'));

  for (const card of jokerCards) {
    assert.ok(dialogueIds.has(`greet-${card.id}`), `Missing greet-${card.id}`);
    assert.ok(dialogueIds.has(`tattle-${card.id}`), `Missing tattle-${card.id}`);
  }

  // Verify Jeckel Brothers greeting alternates Jake and Jack portraits
  const jeckelGreet = dialogue.find((d) => d.id === 'greet-jeckel-brothers');
  assert.ok(jeckelGreet);
  assert.equal(jeckelGreet.lines[0].portraitRigId, 'spirit-jeckel-jake');
  assert.equal(jeckelGreet.lines[1].portraitRigId, 'spirit-jeckel-jack');

  for (const enemy of enemiesFile.enemies) {
    assert.ok(dialogueIds.has(enemy.tattleDialogueId), `Missing ${enemy.tattleDialogueId}`);
  }
});
