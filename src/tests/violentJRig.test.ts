import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { VIOLENT_J_MILENKO_RIG } from '../assets/rigs/partyRigs';
import { VIOLENT_J_SIDE_SVG, VIOLENT_J_BACK_SVG } from '../assets/rigs/violentJTurnaround';

test('Violent J enforces zero white sticker outlines while leaving Joker Cards untouched', () => {
  assert.equal(VIOLENT_J_MILENKO_RIG.stickerBorderWidth, 0, 'Violent J stickerBorderWidth must be 0');
  const rigSrc = readFileSync('src/components/PaperDollRig.tsx', 'utf8');
  assert.ok(rigSrc.includes('stickerBorder <= 0'), 'PaperDollRig.tsx must bypass white halo when stickerBorder <= 0');
});

test('Violent J uses TTYD parented split-layer grip so he physically holds the rusty hatchet with mesh/boot craft', () => {
  assert.equal(existsSync('public/assets/rigs/hatchetman-emblem-red.png'), true, 'Missing cropped 600DPI Hatchetman emblem PNG');
  const byId = new Map(VIOLENT_J_MILENKO_RIG.parts.map((p) => [p.id, p]));
  for (const requiredId of ['backHair', 'frontHair', 'head', 'faceNeutral', 'faceTalk', 'faceAttack', 'faceHurt', 'torso', 'leftArm', 'rightArm', 'frontProp', 'rightHandFront']) {
    assert.ok(byId.has(requiredId as any), `Missing Violent J part: ${requiredId}`);
  }

  const rightArm = byId.get('rightArm')!;
  const frontProp = byId.get('frontProp')!;
  const rightHandFront = byId.get('rightHandFront')!;
  assert.equal(frontProp.parentId, 'rightArm', 'Rusty hatchet (frontProp) must be parented to rightArm bone');
  assert.equal(rightHandFront.parentId, 'rightArm', 'Gripping fingers (rightHandFront) must be parented to rightArm bone');
  assert.ok(frontProp.zIndex < rightHandFront.zIndex, 'Gripping fingers must render ABOVE hatchet shaft so hand wraps around handle');
  assert.ok(rightArm.svgPaths.includes('data-part="grip-palm-back"'), 'rightArm must include back palm behind handle');
  assert.ok(frontProp.svgPaths.includes('data-part="rusty-hatchet"'), 'Missing rusty hatchet');
  assert.ok(rightHandFront.svgPaths.includes('data-part="grip-fingers-front"'), 'rightHandFront must include curled fingers over handle');
  assert.ok(!/transform="translate\(/i.test(frontProp.svgPaths), 'Hatchet must use baked coordinates inside rightArm space');

  const neutral = byId.get('faceNeutral')?.svgPaths ?? '';
  assert.ok(neutral.includes('data-part="vj-option1-paint"'), 'Missing Option 1 face paint');
  assert.ok(neutral.includes('data-part="vj-option5-eyes"'), 'Missing Option 5 yellow/red eyes');
  assert.ok(neutral.includes('data-part="vj-option3-smile-teeth"'), 'Missing Option 3 smile with individual cartoon teeth');
  assert.ok(!/transform="rotate\(/i.test(neutral), 'Under-eye paint must use baked polygons, not SVG transform');

  const backProp = byId.get('backProp')?.svgPaths ?? '';
  const torso = byId.get('torso')?.svgPaths ?? '';
  const leftLeg = byId.get('leftLeg')?.svgPaths ?? '';
  assert.ok(backProp.includes('id="rig-vj-mesh"') && torso.includes('url(#rig-vj-mesh)'), 'Missing football jersey mesh pattern');
  assert.ok(backProp.includes('id="rig-vj-boot"') && leftLeg.includes('url(#rig-vj-boot)'), 'Missing work boot gradient');
  assert.ok(backProp.includes('id="rig-vj-emblem-clip"') && torso.includes('clip-path="url(#rig-vj-emblem-clip)"'), 'Missing scoped emblem clipPath');
  assert.ok(torso.includes('data-part="hatchetman-football-jersey"') && torso.includes('hatchetman-emblem-red.png') && torso.includes('#dc2626'), 'Missing red-trim Hatchetman jersey');
  assert.ok(leftLeg.includes('data-part="denim-jorts"') && leftLeg.includes('stroke-dasharray'), 'Missing blue cargo denim shorts with stitching');
});

test('Violent J turnaround views match mesh/boot craft, gripped hatchet, and red VIOLENT J #17 with white outline', () => {
  assert.ok(VIOLENT_J_SIDE_SVG.includes('id="vj-side-mesh"') && VIOLENT_J_SIDE_SVG.includes('stroke-dasharray'), 'Side view missing mesh or denim stitching');
  assert.ok(VIOLENT_J_BACK_SVG.includes('id="vj-back-mesh"') && VIOLENT_J_BACK_SVG.includes('stroke-dasharray'), 'Back view missing mesh or denim stitching');
  assert.ok(
    VIOLENT_J_BACK_SVG.includes('fill="#dc2626"') &&
    VIOLENT_J_BACK_SVG.includes('stroke="#ffffff"') &&
    VIOLENT_J_BACK_SVG.includes('paint-order="stroke"') &&
    VIOLENT_J_BACK_SVG.includes('VIOLENT J') &&
    VIOLENT_J_BACK_SVG.includes('>17<'),
    'Back view must render red VIOLENT J #17 text with white paint-order outline'
  );
});
