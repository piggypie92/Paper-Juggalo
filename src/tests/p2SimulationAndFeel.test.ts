import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FIXED_DT,
  MAX_FRAME_DT,
  createInitialGalleryPhysicsState,
  resetGalleryAccumulator,
  stepGallerySimulation,
} from '../utils/galleryPhysics';
import { PausableScheduler } from '../utils/pausableScheduler';
import {
  GAME_FEEL_TIERS,
  addTrauma,
  canTriggerFlash,
  createFlashLimiterState,
  createHitStopState,
  createTraumaState,
  stepHitStop,
  stepTrauma,
  triggerHitStop,
} from '../utils/gameFeel';

const TEST_MOVEMENT = {
  walkSpeedPxPerSec: 320,
  depthMinZ: -38,
  depthMaxZ: 74,
  jumpVelocity: 540,
  gravity: 1650,
  partnerFollowDelayFrames: 18,
  galleryWidthPx: 2740,
};

function runGalleryAtFps(fps: number, durationSec: number) {
  const state = createInitialGalleryPhysicsState();
  const dt = 1 / fps;
  const steps = Math.round(durationSec * fps);
  for (let i = 0; i < steps; i++) {
    stepGallerySimulation(
      state,
      dt,
      {
        moveX: 1,
        moveZ: 0,
        jumpPressed: i === 10,
        speedMultiplier: 1,
      },
      TEST_MOVEMENT
    );
  }
  return state;
}

test('P2-7a: Fixed-timestep Gallery simulation yields identical player & partner positions across 30Hz, 60Hz, and 144Hz', () => {
  assert.equal(FIXED_DT, 1 / 60);
  assert.equal(MAX_FRAME_DT, 0.05);

  const s30 = runGalleryAtFps(30, 2.0);
  const s60 = runGalleryAtFps(60, 2.0);
  const s144 = runGalleryAtFps(144, 2.0);

  // Player X and Partner X must match within 1px regardless of monitor refresh rate
  assert.ok(
    Math.abs(s30.x - s60.x) <= 1.0,
    `30Hz x=${s30.x} drifted from 60Hz x=${s60.x}`
  );
  assert.ok(
    Math.abs(s144.x - s60.x) <= 1.0,
    `144Hz x=${s144.x} drifted from 60Hz x=${s60.x}`
  );
  assert.ok(
    Math.abs(s30.partnerX - s60.partnerX) <= 2.5,
    `30Hz partnerX=${s30.partnerX} drifted from 60Hz partnerX=${s60.partnerX}`
  );
  assert.ok(
    Math.abs(s144.partnerX - s60.partnerX) <= 2.5,
    `144Hz partnerX=${s144.partnerX} drifted from 60Hz partnerX=${s60.partnerX}`
  );

  // Huge tab-switch delta (e.g., 5 seconds) must be clamped to MAX_FRAME_DT and never tunnel past bounds
  const spikeState = createInitialGalleryPhysicsState();
  stepGallerySimulation(
    spikeState,
    5.0,
    { moveX: 1, moveZ: 0, jumpPressed: false, speedMultiplier: 1 },
    TEST_MOVEMENT
  );
  assert.ok(spikeState.x < 240, `Expected clamped tab-switch step (<240), got ${spikeState.x}`);

  // Reset accumulator clears leftover fractional time cleanly
  spikeState.accumulator = 0.012;
  resetGalleryAccumulator(spikeState);
  assert.equal(spikeState.accumulator, 0);
});

test('P2-7b: PausableScheduler freezes all combat callbacks while paused and resumes accurately on unpause', () => {
  const scheduler = new PausableScheduler();
  const fired: string[] = [];
  const record = (ev: string) => {
    fired.push(ev);
  };

  scheduler.schedule(() => record('hit-resolved'), 500);
  scheduler.schedule(() => record('enemy-turn'), 1000);
  assert.equal(scheduler.pendingCount, 2);

  // Advance 300ms while running -> nothing fired yet
  for (let i = 0; i < 10; i++) scheduler.advance(30, false);
  assert.equal(fired.length, 0);

  // Pause for 5 full seconds -> zero callbacks may fire!
  for (let i = 0; i < 100; i++) scheduler.advance(50, true);
  assert.equal(fired.length, 0);
  assert.equal(scheduler.pendingCount, 2);

  // Resume for 250ms -> first callback fires at 500ms total active time
  for (let i = 0; i < 5; i++) scheduler.advance(50, false);
  assert.deepEqual(fired, ['hit-resolved']);
  assert.equal(scheduler.pendingCount, 1);

  // Resume for 500ms more -> second callback fires
  for (let i = 0; i < 10; i++) scheduler.advance(50, false);
  assert.deepEqual(fired, ['hit-resolved', 'enemy-turn']);
  assert.equal(scheduler.pendingCount, 0);

  // Clear cancels any remaining timers
  scheduler.schedule(() => record('should-cancel'), 100);
  scheduler.clear();
  for (let i = 0; i < 5; i++) scheduler.advance(50, false);
  assert.deepEqual(fired, ['hit-resolved', 'enemy-turn']);
});

test('P2-8a: Trauma screen shake uses trauma^2 curve, respects strength scaling, and decays cleanly to zero', () => {
  const trauma = createTraumaState();
  addTrauma(trauma, GAME_FEEL_TIERS.large.trauma);
  assert.ok(trauma.trauma > 0.5 && trauma.trauma <= 1.0);

  // Strength = 0 comfort toggle yields zero offset
  const zeroOut = stepTrauma(trauma, 0.016, { strength: 0, maxOffsetPx: 14, decayRate: 1.8 });
  assert.equal(zeroOut.offsetX, 0);
  assert.equal(zeroOut.offsetY, 0);
  assert.equal(zeroOut.rotationDeg, 0);

  // Re-add full trauma and confirm trauma^2 scales down smoothly to exact 0
  const fresh = createTraumaState();
  addTrauma(fresh, 1.0);
  const peak = stepTrauma(fresh, 0.016, { strength: 1, maxOffsetPx: 14, decayRate: 1.5 });
  assert.ok(Math.abs(peak.offsetX) > 0 || Math.abs(peak.offsetY) > 0);

  // Step 1.0s at decayRate 1.5 -> must be exact 0
  let settled = peak;
  for (let i = 0; i < 65; i++) {
    settled = stepTrauma(fresh, 1 / 60, { strength: 1, maxOffsetPx: 14, decayRate: 1.5 });
  }
  assert.equal(fresh.trauma, 0);
  assert.equal(settled.offsetX, 0);
  assert.equal(settled.offsetY, 0);
  assert.equal(settled.rotationDeg, 0);
});

test('P2-8b: Overlapping hit-stop only restores timeScale when the newest hit-stop completes', () => {
  const hs = createHitStopState();
  assert.equal(hs.timeScale, 1);

  triggerHitStop(hs, 0.05, 0.05);
  assert.equal(hs.timeScale, 0.05);

  // Advance 0.03s -> still frozen
  stepHitStop(hs, 0.03);
  assert.equal(hs.timeScale, 0.05);

  // Trigger a newer, longer overlapping hit-stop before the first expires
  triggerHitStop(hs, 0.08, 0.02);
  assert.equal(hs.timeScale, 0.02);

  // Advance 0.04s (past original 0.05s end, before new 0.08s end) -> must stay slowed!
  stepHitStop(hs, 0.04);
  assert.equal(hs.timeScale, 0.02);

  // Advance another 0.05s -> restores cleanly to 1.0
  stepHitStop(hs, 0.05);
  assert.equal(hs.timeScale, 1);
  assert.equal(hs.remainingSec, 0);
});

test('P2-8c: Flash limiter enforces WCAG 2.3.1 <= 3 flashes/sec and reduceFlashing tint mode', () => {
  const limiter = createFlashLimiterState();

  assert.equal(canTriggerFlash(limiter, 0, false), 'flash');
  assert.equal(canTriggerFlash(limiter, 200, false), 'flash');
  assert.equal(canTriggerFlash(limiter, 400, false), 'flash');
  // 4th flash within 1000ms must be downgraded/blocked
  assert.equal(canTriggerFlash(limiter, 600, false), 'blocked');

  // After > 1000ms passes from first flash, allowed again
  assert.equal(canTriggerFlash(limiter, 1050, false), 'flash');

  // With reduceFlashing enabled, always returns gentle 'tint' instead of full flash
  assert.equal(canTriggerFlash(limiter, 2500, true), 'tint');
});
