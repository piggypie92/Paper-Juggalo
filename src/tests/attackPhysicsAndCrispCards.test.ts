import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import {
  createFaygoProjectile,
  createInitialGalleryFieldObjects,
  stepFaygoProjectile,
} from '../utils/partySystem';
import {
  computeEnemyKnockback,
  computeEnemyLunge,
  computeShaggyBattlePuntPose,
  computeViolentJBattleLunge,
  createBattleFaygoArc,
  stepBattleFaygoArc,
} from '../utils/attackPhysics';

test('Gallery Faygo Punt launches along a 2D parabolic arc, spins, and continuously sprays fizzy droplets', () => {
  const proj = createFaygoProjectile(1, 200, 0, 'right', 420);
  assert.ok(proj.vy < -200, 'Punted bottle must launch upward off Shaggy boot');
  assert.ok(proj.gravity > 400, 'Punted bottle must experience real downward gravity');
  assert.ok(proj.sprayDrops.length >= 5, 'Boot kick must burst initial soda spray droplets');

  let minY = proj.y;
  let maxDropCount = proj.sprayDrops.length;
  const initialRot = proj.rotationDeg;

  for (let i = 0; i < 30; i++) {
    stepFaygoProjectile(proj, 1 / 60, []);
    if (proj.y < minY) minY = proj.y;
    if (proj.sprayDrops.length > maxDropCount) maxDropCount = proj.sprayDrops.length;
  }

  assert.ok(minY < -45, `Bottle must arc high into the air (reached minY=${minY.toFixed(1)})`);
  assert.ok(
    Math.abs(proj.rotationDeg - initialRot) > 250,
    'Open bottle must tumble/spin rapidly through the air'
  );
  assert.ok(
    maxDropCount > 12,
    `Spinning open bottle must emit continuous soda spray trail (max drops=${maxDropCount})`
  );

  // Confirm gong switch activation contract still holds on parabolic arc
  const objects = createInitialGalleryFieldObjects();
  const gong = objects.find((o) => o.kind === 'switch');
  assert.ok(gong, 'Expected High Midway Gong switch');
  const gongProj = createFaygoProjectile(2, gong.x - 180, gong.z, 'right', 380);
  let hitSwitch = false;
  for (let i = 0; i < 40; i++) {
    const res = stepFaygoProjectile(gongProj, 1 / 60, objects);
    if (res.outcome === 'activated-switch') {
      hitSwitch = true;
      break;
    }
  }
  assert.equal(hitSwitch, true, 'Parabolic punted Faygo bottle must ring High Midway Gong');
});

test('Battle Stage Violent J lunge reaches enemy distance, hits cleave beat, and returns cleanly', () => {
  const start = computeViolentJBattleLunge(0, 320);
  const midCleave = computeViolentJBattleLunge(0.5, 320);
  const end = computeViolentJBattleLunge(1, 320);

  assert.equal(start.offsetX, 0);
  assert.ok(midCleave.offsetX > 300, `Violent J must reach enemy melee range (got ${midCleave.offsetX})`);
  assert.equal(midCleave.isImpactBeat, true, 'Cleave apex must flag impact beat');
  assert.ok(Math.abs(end.offsetX) < 1, 'Violent J must return to formation slot');
});

test('Battle Stage Shaggy punt pose & parabolic open-bottle arc clear high apex and strike target', () => {
  const kickBeat = computeShaggyBattlePuntPose(0.3);
  const endPose = computeShaggyBattlePuntPose(1);
  assert.equal(kickBeat.isImpactBeat, true, 'Shaggy punt pose must trigger boot-contact beat');
  assert.ok(kickBeat.offsetX > 30, 'Shaggy must step forward into the punt');
  assert.ok(Math.abs(endPose.offsetX) < 1, 'Shaggy must return cleanly to formation');

  const arc = createBattleFaygoArc(7, 260, 240, 760, 210, 0.42, 132);
  let minY = arc.y;
  let sawImpact = false;
  let peakDrops = arc.sprayDrops.length;

  for (let i = 0; i < 60; i++) {
    const res = stepBattleFaygoArc(arc, 1 / 60);
    if (arc.y < minY) minY = arc.y;
    if (arc.sprayDrops.length > peakDrops) peakDrops = arc.sprayDrops.length;
    if (res.impactedNow) sawImpact = true;
  }

  assert.equal(sawImpact, true, 'Battle Faygo arc must impact the targeted enemy');
  assert.ok(minY < 130, `Battle Faygo punt must arc high across stage (minY=${minY.toFixed(1)})`);
  assert.ok(peakDrops >= 15, `Battle Faygo arc must spray dense droplets (peak=${peakDrops})`);
  assert.equal(arc.x, 760);
  assert.equal(arc.y, 210);
});

test('Enemy knockback and attack lunge displace and settle back to rest', () => {
  const kbMid = computeEnemyKnockback(0.12, 0.4, 1);
  const kbEnd = computeEnemyKnockback(0.4, 0.4, 1);
  assert.ok(kbMid.offsetX > 8, 'Struck enemy must recoil backward');
  assert.equal(kbEnd.offsetX, 0);

  const lungeMid = computeEnemyLunge(0.5, 92);
  const lungeEnd = computeEnemyLunge(1, 92);
  assert.ok(lungeMid.offsetX < -60, 'Attacking enemy must lunge left toward party');
  assert.ok(Math.abs(lungeEnd.offsetX) < 1);
});

test('Joker Cards render as crisp native vectors without 3D CSS bitmap warping or SVG filter rasterization', () => {
  const rigSrc = readFileSync(resolve(process.cwd(), 'src/components/PaperDollRig.tsx'), 'utf8');
  const cssSrc = readFileSync(resolve(process.cwd(), 'src/styles/paperAnimations.css'), 'utf8');

  assert.ok(
    rigSrc.includes('shapeRendering="geometricPrecision"'),
    'PaperDollRig must render SVGs with geometricPrecision'
  );
  assert.ok(
    rigSrc.includes('filter={useSvgFilter ? `url(#${filterId})` : undefined}'),
    'PaperDollRig must skip SVG <filter> on zero-outline rigs so Chromium does not rasterize them to low-res bitmaps'
  );

  // Extract the .paper-cardstock-spirit and @keyframes pm-cardstock-tilt CSS block
  const spiritBlockStart = cssSrc.indexOf('.paper-cardstock-spirit {');
  const spiritBlockEnd = cssSrc.indexOf('@keyframes pm-cardstock-bob');
  assert.ok(spiritBlockStart !== -1 && spiritBlockEnd > spiritBlockStart);
  const spiritBlock = cssSrc.slice(spiritBlockStart, spiritBlockEnd);

  assert.ok(
    !spiritBlock.includes('perspective:'),
    'Joker Card CSS must not apply 3D perspective to SVG wrappers (causes pixelation)'
  );
  assert.ok(
    !spiritBlock.includes('rotateY('),
    'pm-cardstock-tilt must use crisp 2D transforms instead of 3D rotateY'
  );
  assert.ok(
    !spiritBlock.includes('preserve-3d'),
    'Joker Card SVGs must not use transform-style: preserve-3d'
  );

  // Confirm Shaggy attack actually punts with his right leg
  assert.ok(
    cssSrc.includes('pm-shaggy-punt-leg-r') &&
      cssSrc.includes("[data-rig-id='partner-shaggy-2-dope'] .rig-anim-attack .rig-part-rightLeg"),
    'Shaggy attack animation must kick rightLeg upward for an authentic Faygo Punt'
  );
});
