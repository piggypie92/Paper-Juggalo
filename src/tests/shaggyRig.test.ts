import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { SHAGGY_2_DOPE_RIG } from '../assets/rigs/shaggyRig';
import { SHAGGY_SIDE_SVG, SHAGGY_BACK_SVG } from '../assets/rigs/shaggyTurnaround';

test('Shaggy 2 Dope uses TTYD parented split-layer grip holding a Faygo bottle, chunky dreads, and crimson/black outfit', () => {
  assert.equal(SHAGGY_2_DOPE_RIG.id, 'partner-shaggy-2-dope');
  assert.equal(SHAGGY_2_DOPE_RIG.stickerBorderWidth, 0, 'Shaggy stickerBorderWidth must be 0');
  assert.equal(existsSync('public/assets/rigs/hatchetman-emblem-white.png'), true, 'Missing cropped white Hatchetman emblem PNG');

  const byId = new Map(SHAGGY_2_DOPE_RIG.parts.map((p) => [p.id, p]));
  for (const requiredId of ['backHair', 'frontHair', 'head', 'faceNeutral', 'faceTalk', 'faceAttack', 'faceHurt', 'torso', 'leftArm', 'rightArm', 'frontProp', 'rightHandFront']) {
    assert.ok(byId.has(requiredId as any), `Missing Shaggy part: ${requiredId}`);
  }

  const rightArm = byId.get('rightArm')!;
  const frontProp = byId.get('frontProp')!;
  const rightHandFront = byId.get('rightHandFront')!;
  assert.equal(frontProp.parentId, 'rightArm', 'Faygo bottle (frontProp) must be parented to rightArm bone');
  assert.equal(rightHandFront.parentId, 'rightArm', 'Gripping fingers (rightHandFront) must be parented to rightArm bone');
  assert.ok(frontProp.zIndex < rightHandFront.zIndex, 'Gripping fingers must render ABOVE Faygo bottle');
  assert.ok(rightArm.svgPaths.includes('data-part="grip-palm-back"'), 'rightArm must include back palm behind bottle');
  assert.ok(frontProp.svgPaths.includes('data-part="faygo-bottle"'), 'Missing Faygo bottle');
  assert.ok(frontProp.svgPaths.includes('data-part="faygo-soda-spray"'), 'Missing Faygo soda spray layer');
  assert.ok(rightHandFront.svgPaths.includes('data-part="grip-fingers-front"'), 'Missing curled fingers over Faygo bottle');
  assert.ok(!/transform="translate\(/i.test(frontProp.svgPaths), 'Faygo bottle must use baked coordinates');

  const neutral = byId.get('faceNeutral')?.svgPaths ?? '';
  assert.ok(neutral.includes('data-part="shaggy-t-paint"'), 'Missing Shaggy T-stripe face paint');
  assert.ok(neutral.includes('data-part="shaggy-wicked-eyes"'), 'Missing Shaggy wicked eyes');
  assert.ok(neutral.includes('data-part="shaggy-smile-teeth"'), 'Missing Shaggy toothed grin');

  const torso = byId.get('torso')?.svgPaths ?? '';
  const leftLeg = byId.get('leftLeg')?.svgPaths ?? '';
  assert.ok(torso.includes('data-part="shaggy-crimson-jersey"') && torso.includes('hatchetman-emblem-white.png'), 'Missing distinct crimson jersey with white Hatchetman emblem');
  assert.ok(leftLeg.includes('data-part="charcoal-cargos"') && leftLeg.includes('stroke-dasharray'), 'Missing charcoal cargo shorts with stitching');
});

test('Shaggy 2 Dope turnaround views and 8-state movement CSS are wired cleanly', () => {
  assert.ok(SHAGGY_SIDE_SVG.includes('id="shaggy-side-mesh"') && SHAGGY_SIDE_SVG.includes('stroke-dasharray'), 'Side view missing mesh or cargo stitching');
  assert.ok(
    SHAGGY_BACK_SVG.includes('id="shaggy-back-mesh"') &&
    SHAGGY_BACK_SVG.includes('paint-order="stroke"') &&
    SHAGGY_BACK_SVG.includes('>SHAGGY<') &&
    SHAGGY_BACK_SVG.includes('>2<'),
    'Back view missing SHAGGY #2 lettering with white outline'
  );
  const css = readFileSync('src/styles/paperAnimations.css', 'utf8');
  for (const state of ['idle', 'walk', 'jump', 'talk', 'attack', 'guard', 'hurt', 'celebrate']) {
    assert.ok(css.includes(`[data-rig-id='partner-shaggy-2-dope'] .rig-anim-${state}`), `Missing Shaggy CSS rule for state: ${state}`);
  }
  assert.ok(css.includes('@keyframes pm-shaggy-faygo-throw') && css.includes('@keyframes pm-shaggy-soda-spray'), 'Missing Faygo throw & soda spray keyframes');
  if (false) {
  }
});
