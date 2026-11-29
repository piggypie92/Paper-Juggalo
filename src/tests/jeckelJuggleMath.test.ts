import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateTandemFireball,
  evaluateTandemFireballs,
  JECKEL_HAND_ANCHORS,
  JECKEL_JUGGLE_CYCLE_MS,
  JECKEL_PASSING_LEGS,
  JECKEL_TANDEM_BALL_COUNT,
  JECKEL_TANDEM_VIEWBOX,
} from '../utils/jeckelJuggleMath';

test('evaluateTandemFireballs returns 5 distinct phase-spaced fireballs alternating Jake and Jack variants', () => {
  const poses = evaluateTandemFireballs(0);
  assert.equal(poses.length, JECKEL_TANDEM_BALL_COUNT);
  assert.equal(JECKEL_TANDEM_BALL_COUNT, 5);

  const variants = poses.map((p) => p.variant);
  assert.deepEqual(variants, ['jake', 'jack', 'jake', 'jack', 'jake']);

  // Every ball should occupy a distinct coordinate at t=0
  for (let i = 0; i < poses.length; i++) {
    for (let j = i + 1; j < poses.length; j++) {
      const dist = Math.hypot(poses[i].x - poses[j].x, poses[i].y - poses[j].y);
      assert.ok(dist > 10, `Balls ${i} and ${j} should not start overlapping (dist=${dist})`);
    }
  }
});

test('every fireball actively crosses between Jake (left) and Jack (right) in both directions during a full cycle', () => {
  const midlineX = JECKEL_TANDEM_VIEWBOX.width / 2;
  const steps = 180;

  for (let ballIdx = 0; ballIdx < JECKEL_TANDEM_BALL_COUNT; ballIdx++) {
    let crossedLeftToRight = false;
    let crossedRightToLeft = false;
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let prevX = evaluateTandemFireball(0, ballIdx).x;

    for (let step = 1; step <= steps; step++) {
      const t = (step / steps) * JECKEL_JUGGLE_CYCLE_MS;
      const pose = evaluateTandemFireball(t, ballIdx);
      assert.ok(Number.isFinite(pose.x) && Number.isFinite(pose.y), 'Coordinates must be finite');
      assert.ok(Number.isFinite(pose.angleDeg), 'Velocity angle must be finite');

      if (prevX < midlineX && pose.x >= midlineX) {
        crossedLeftToRight = true;
        assert.ok(
          Math.abs(pose.angleDeg) < 90,
          `Left-to-right midline pass should orient flame rightward (angle=${pose.angleDeg})`
        );
      }
      if (prevX > midlineX && pose.x <= midlineX) {
        crossedRightToLeft = true;
        assert.ok(
          Math.abs(pose.angleDeg) > 90,
          `Right-to-left midline pass should orient flame leftward (angle=${pose.angleDeg})`
        );
      }

      minX = Math.min(minX, pose.x);
      maxX = Math.max(maxX, pose.x);
      minY = Math.min(minY, pose.y);
      prevX = pose.x;
    }

    assert.ok(crossedLeftToRight, `Ball ${ballIdx} never crossed from Jake to Jack`);
    assert.ok(crossedRightToLeft, `Ball ${ballIdx} never crossed from Jack to Jake`);
    assert.ok(
      minX <= JECKEL_HAND_ANCHORS.jakeOuter.x + 2,
      `Ball ${ballIdx} never reached Jake's outer hand (minX=${minX})`
    );
    assert.ok(
      maxX >= JECKEL_HAND_ANCHORS.jackOuter.x - 2,
      `Ball ${ballIdx} never reached Jack's outer hand (maxX=${maxX})`
    );
    assert.ok(minY < 24, `Ball ${ballIdx} should arc cleanly above the brothers' flaming crowns (minY=${minY})`);
  }
});

test('tandem fireball trajectories clear both Jake and Jack faces throughout the entire cycle', () => {
  const steps = 200;
  for (let ballIdx = 0; ballIdx < JECKEL_TANDEM_BALL_COUNT; ballIdx++) {
    for (let step = 0; step < steps; step++) {
      const t = (step / steps) * JECKEL_JUGGLE_CYCLE_MS;
      const p = evaluateTandemFireball(t, ballIdx);
      const hitsJakeFace = p.x > 44 && p.x < 74 && p.y > 72 && p.y < 114;
      const hitsJackFace = p.x > 174 && p.x < 204 && p.y > 72 && p.y < 114;
      assert.equal(hitsJakeFace, false, `Ball ${ballIdx} overlapped Jake's face at (${p.x.toFixed(1)}, ${p.y.toFixed(1)})`);
      assert.equal(hitsJackFace, false, `Ball ${ballIdx} overlapped Jack's face at (${p.x.toFixed(1)}, ${p.y.toFixed(1)})`);
    }
  }
});

test('passing loop is continuous end-to-end with two cross-brother passes', () => {
  const crossPassCount = JECKEL_PASSING_LEGS.filter((l) => l.isCrossPass).length;
  assert.equal(crossPassCount, 2);

  for (let i = 0; i < JECKEL_PASSING_LEGS.length; i++) {
    const curr = JECKEL_PASSING_LEGS[i];
    const next = JECKEL_PASSING_LEGS[(i + 1) % JECKEL_PASSING_LEGS.length];
    assert.equal(curr.to.x, next.from.x, `Leg ${i} end X must connect to next leg start X`);
    assert.equal(curr.to.y, next.from.y, `Leg ${i} end Y must connect to next leg start Y`);
  }
});

test('negative and wrapped timestamps remain bounded and periodic', () => {
  const a = evaluateTandemFireball(750, 2);
  const b = evaluateTandemFireball(750 + JECKEL_JUGGLE_CYCLE_MS, 2);
  const c = evaluateTandemFireball(750 - JECKEL_JUGGLE_CYCLE_MS, 2);

  assert.ok(Math.abs(a.x - b.x) < 1e-6 && Math.abs(a.y - b.y) < 1e-6);
  assert.ok(Math.abs(a.x - c.x) < 1e-6 && Math.abs(a.y - c.y) < 1e-6);
});
