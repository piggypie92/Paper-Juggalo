import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getVisibleFacePartId, buildRigPartTree } from '../components/PaperDollRig';
import type { RigPart } from '../types/game';

test('getVisibleFacePartId routes all 4 expressions and falls back safely for legacy rigs', () => {
  const full = new Set(['faceNeutral', 'faceTalk', 'faceAttack', 'faceHurt']);
  assert.equal(getVisibleFacePartId('idle', false, full), 'faceNeutral');
  assert.equal(getVisibleFacePartId('idle', true, full), 'faceTalk');
  assert.equal(getVisibleFacePartId('talk', false, full), 'faceTalk');
  assert.equal(getVisibleFacePartId('attack', false, full), 'faceAttack');
  assert.equal(getVisibleFacePartId('hurt', false, full), 'faceHurt');

  const legacy = new Set(['faceNeutral', 'faceTalk']);
  assert.equal(getVisibleFacePartId('attack', false, legacy), 'faceTalk');
  assert.equal(getVisibleFacePartId('hurt', false, legacy), 'faceNeutral');
});

test('buildRigPartTree nests child parts under their parent bone in zIndex order while keeping flat rigs untouched', () => {
  const sample: RigPart[] = [
    { id: 'rightHandFront', parentId: 'rightArm', zIndex: 9, pivotX: 95, pivotY: 89, svgPaths: '<path />' },
    { id: 'torso', zIndex: 5, pivotX: 60, pivotY: 86, svgPaths: '<rect />' },
    { id: 'frontProp', parentId: 'rightArm', zIndex: 8, pivotX: 95, pivotY: 89, svgPaths: '<path />' },
    { id: 'rightArm', zIndex: 7, pivotX: 80, pivotY: 73, svgPaths: '<path />' },
  ];
  const tree = buildRigPartTree(sample);
  assert.deepEqual(tree.map((n) => n.part.id), ['torso', 'rightArm']);
  const armNode = tree.find((n) => n.part.id === 'rightArm');
  assert.ok(armNode, 'Missing rightArm root node');
  assert.deepEqual(armNode.children.map((c) => c.id), ['frontProp', 'rightHandFront']);

  // Missing parent promotes child safely to root
  const orphanTree = buildRigPartTree([
    { id: 'torso', zIndex: 5, pivotX: 60, pivotY: 86, svgPaths: '<rect />' },
    { id: 'frontProp', parentId: 'rightArm', zIndex: 8, pivotX: 95, pivotY: 89, svgPaths: '<path />' },
  ]);
  assert.deepEqual(orphanTree.map((n) => n.part.id), ['torso', 'frontProp']);
});

test('paperAnimations.css implements full 8-state TTYD movement for Violent J with reduced-motion guard', () => {
  const css = readFileSync('src/styles/paperAnimations.css', 'utf8');
  for (const kf of [
    '@keyframes pm-vj-breathe-y',
    '@keyframes pm-vj-eye-blink',
    '@keyframes pm-vj-dread-lag',
    '@keyframes pm-vj-walk-leg-l',
    '@keyframes pm-vj-walk-leg-r',
    '@keyframes pm-vj-hatchet-swing',
    '@keyframes pm-vj-attack-body',
  ]) {
    assert.ok(css.includes(kf), `Missing Violent J movement keyframe: ${kf}`);
  }
  for (const state of ['idle', 'walk', 'jump', 'talk', 'attack', 'guard', 'hurt', 'celebrate']) {
    assert.ok(
      css.includes(`[data-rig-id='partner-violent-j'] .rig-anim-${state}`),
      `Missing scoped Violent J animation rule for state: ${state}`
    );
  }
  const reducedIdx = css.lastIndexOf('prefers-reduced-motion: reduce');
  assert.ok(reducedIdx !== -1 && css.slice(reducedIdx).includes("partner-violent-j"), 'Reduced-motion block must cover Violent J');
});
