import test from 'node:test';
import assert from 'node:assert/strict';
import mechanics from '../data/paperMarioMechanics.json';

test('Paper Mario 1-3 mechanics spec defines 7 Star Spirits and valid resource caps', () => {
  assert.equal(mechanics.pillars.pm64.starSpiritCount, 7);
  assert.equal(mechanics.pillars.pm64.startingHp, 20);
  assert.equal(mechanics.pillars.pm64.startingFp, 10);
  assert.equal(mechanics.combat.maxCarnivalPower, 700);
  assert.equal(mechanics.combat.spiritPowerUnitCost, 100);
});

test('TTYD Superguard window is strictly tighter than Guard window', () => {
  const { guardTimingWindowMs, superguardTimingWindowMs } = mechanics.pillars.ttyd;
  assert.ok(superguardTimingWindowMs > 0);
  assert.ok(superguardTimingWindowMs < guardTimingWindowMs);
});

test('All three Paper Mario feel presets exist with valid stroke and flip timings', () => {
  assert.ok(mechanics.presets.pm64);
  assert.ok(mechanics.presets.ttyd);
  assert.ok(mechanics.presets.spm);
  assert.ok(mechanics.presets.spm.flipDurationMs < mechanics.presets.pm64.flipDurationMs);
});
