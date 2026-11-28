import test from 'node:test';
import assert from 'node:assert/strict';
import defaultConfig from '../data/customizationConfig.json';
import { buildProtagonistRig } from '../assets/rigs/partyRigs';
import { getRigRegistry } from '../assets/rigs/rigRegistry';
import type { CustomizationConfig } from '../types/game';

const cfg = defaultConfig as CustomizationConfig;

test('rig registry contains all 13 required modular paper-doll rigs', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const expectedIds = [
    'protagonist-juggalo',
    'partner-violent-j',
    'spirit-carnival-of-carnage',
    'spirit-ringmaster',
    'spirit-riddle-box',
    'spirit-great-milenko',
    'spirit-jeckel-jake',
    'spirit-jeckel-jack',
    'spirit-wraith-shangri-la',
    'spirit-wraith-hells-pit',
    'enemy-chicken',
    'enemy-richie',
    'enemy-piggie',
  ];

  assert.equal(Object.keys(registry).length, 13);
  for (const id of expectedIds) {
    const rig = registry[id];
    assert.ok(rig, `Missing rig: ${id}`);
    const partIds = new Set(rig.parts.map((p) => p.id));
    assert.ok(partIds.has('head'), `${id} missing head`);
    assert.ok(partIds.has('torso'), `${id} missing torso`);
    assert.ok(partIds.has('faceNeutral'), `${id} missing faceNeutral`);
    assert.ok(partIds.has('faceTalk'), `${id} missing faceTalk`);
  }
});

test('buildProtagonistRig updates facepaint and hoodie colors dynamically', () => {
  const rigA = buildProtagonistRig({
    ...cfg.protagonist,
    facepaintPreset: 'classic-triangles',
    hoodieColor: '#18181b',
  });
  const rigB = buildProtagonistRig({
    ...cfg.protagonist,
    facepaintPreset: 'milenko-diamond',
    hoodieColor: '#2e1065',
  });

  const faceA = rigA.parts.find((p) => p.id === 'faceNeutral')?.svgPaths;
  const faceB = rigB.parts.find((p) => p.id === 'faceNeutral')?.svgPaths;
  const torsoA = rigA.parts.find((p) => p.id === 'torso')?.svgPaths;
  const torsoB = rigB.parts.find((p) => p.id === 'torso')?.svgPaths;

  assert.notEqual(faceA, faceB);
  assert.notEqual(torsoA, torsoB);
});

test('spirit-carnival-of-carnage uses authentic split magenta/cyan raw vector layers', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const coc = registry['spirit-carnival-of-carnage'];
  assert.ok(coc);
  assert.equal(coc.auraColor, '#f0027f');

  const torso = coc.parts.find((p) => p.id === 'torso')?.svgPaths ?? '';
  const head = coc.parts.find((p) => p.id === 'head')?.svgPaths ?? '';
  const faceNeutral = coc.parts.find((p) => p.id === 'faceNeutral')?.svgPaths ?? '';
  const faceTalk = coc.parts.find((p) => p.id === 'faceTalk')?.svgPaths ?? '';

  assert.ok(torso.includes('#00a0c6') && torso.includes('#f0027f'));
  assert.ok(head.includes('#f0027f') && head.includes('#00a0c6'));
  assert.ok(faceNeutral.includes('#000000') && faceNeutral.includes('#00a0c6'));
  assert.notEqual(faceNeutral, faceTalk);
});

test('spirit-ringmaster uses authentic antique-gold and black silhouette vector layers', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const rm = registry['spirit-ringmaster'];
  assert.ok(rm);
  assert.equal(rm.auraColor, '#a4874d');

  const torso = rm.parts.find((p) => p.id === 'torso')?.svgPaths ?? '';
  const leftArm = rm.parts.find((p) => p.id === 'leftArm')?.svgPaths ?? '';
  const rightArm = rm.parts.find((p) => p.id === 'rightArm')?.svgPaths ?? '';
  const head = rm.parts.find((p) => p.id === 'head')?.svgPaths ?? '';
  const faceNeutral = rm.parts.find((p) => p.id === 'faceNeutral')?.svgPaths ?? '';
  const faceTalk = rm.parts.find((p) => p.id === 'faceTalk')?.svgPaths ?? '';

  assert.ok(torso.includes('#000000'));
  assert.ok(leftArm.includes('#a4874d') && leftArm.includes('#000000'));
  assert.ok(rightArm.includes('#a4874d') && rightArm.includes('#000000'));
  assert.ok(head.includes('#a4874d') && head.includes('#000000'));
  assert.ok(faceNeutral.includes('#a4874d') && faceNeutral.includes('#000000'));
  assert.notEqual(faceNeutral, faceTalk);
});

test('spirit-riddle-box uses authentic neon-green and magenta-purple raw vector layers', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const rb = registry['spirit-riddle-box'];
  assert.ok(rb);
  assert.equal(rb.auraColor, '#8cd024');

  const torso = rb.parts.find((p) => p.id === 'torso')?.svgPaths ?? '';
  const head = rb.parts.find((p) => p.id === 'head')?.svgPaths ?? '';
  const faceNeutral = rb.parts.find((p) => p.id === 'faceNeutral')?.svgPaths ?? '';
  const faceTalk = rb.parts.find((p) => p.id === 'faceTalk')?.svgPaths ?? '';

  assert.ok(torso.includes('#a31f95') && torso.includes('#8cd024') && torso.includes('#000000'));
  assert.ok(head.includes('#8cd024') && head.includes('#a31f95') && head.includes('#000000'));
  assert.ok(faceNeutral.includes('#a31f95') && faceNeutral.includes('#8cd024'));
  assert.notEqual(faceNeutral, faceTalk);
});

test('spirit-great-milenko uses holographic color-shifting classes and detached floating hands', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const milenko = registry['spirit-great-milenko'];
  assert.ok(milenko);

  const leftArm = milenko.parts.find((p) => p.id === 'leftArm')?.svgPaths ?? '';
  const rightArm = milenko.parts.find((p) => p.id === 'rightArm')?.svgPaths ?? '';
  const head = milenko.parts.find((p) => p.id === 'head')?.svgPaths ?? '';
  const faceNeutral = milenko.parts.find((p) => p.id === 'faceNeutral')?.svgPaths ?? '';
  const faceTalk = milenko.parts.find((p) => p.id === 'faceTalk')?.svgPaths ?? '';

  assert.ok(leftArm.includes('milenko-holo-accent') && leftArm.includes('milenko-holo-silver'));
  assert.ok(rightArm.includes('milenko-holo-accent') && rightArm.includes('milenko-holo-silver'));
  assert.ok(head.includes('milenko-holo-accent') && head.includes('milenko-holo-silver'));
  assert.ok(faceNeutral.includes('milenko-holo-accent'));
  assert.notEqual(faceNeutral, faceTalk);
});

test('getRigRegistry merges live Sprite Viewer customRigOverrides cleanly', () => {
  const base = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const editedMilenko = {
    ...base['spirit-great-milenko'],
    auraColor: '#90ff36',
    strokeWidth: 4.5,
  };
  const updated = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides, {
    'spirit-great-milenko': editedMilenko,
  });

  assert.equal(updated['spirit-great-milenko'].auraColor, '#90ff36');
  assert.equal(updated['spirit-great-milenko'].strokeWidth, 4.5);
  assert.equal(updated['spirit-riddle-box'].auraColor, base['spirit-riddle-box'].auraColor);
});

test('CARNIVAL_STYLE_OPTIONS provides 5 distinct TTYD-stylized Carnival of Carnage rigs with unique SVG gradient IDs', async () => {
  const { CARNIVAL_STYLE_OPTIONS } = await import('../assets/rigs/carnivalStyleOptions');
  assert.equal(CARNIVAL_STYLE_OPTIONS.length, 5);

  const ids = new Set<string>();
  const labels = new Set<string>();
  const allGradientIds = new Set<string>();

  for (let i = 0; i < CARNIVAL_STYLE_OPTIONS.length; i++) {
    const opt = CARNIVAL_STYLE_OPTIONS[i];
    assert.equal(opt.optionNumber, i + 1);
    assert.equal(opt.rig.id, 'spirit-carnival-of-carnage');
    assert.ok(!ids.has(opt.id), `Duplicate option id: ${opt.id}`);
    assert.ok(!labels.has(opt.rig.label), `Duplicate rig label: ${opt.rig.label}`);
    ids.add(opt.id);
    labels.add(opt.rig.label);

    const partIds = new Set(opt.rig.parts.map((p) => p.id));
    assert.ok(partIds.has('torso'), `${opt.id} missing torso`);
    assert.ok(partIds.has('head'), `${opt.id} missing head`);
    assert.ok(partIds.has('faceNeutral'), `${opt.id} missing faceNeutral`);
    assert.ok(partIds.has('faceTalk'), `${opt.id} missing faceTalk`);

    const faceNeutral = opt.rig.parts.find((p) => p.id === 'faceNeutral')?.svgPaths ?? '';
    const faceTalk = opt.rig.parts.find((p) => p.id === 'faceTalk')?.svgPaths ?? '';
    assert.notEqual(faceNeutral, faceTalk, `${opt.id} should have distinct talking face`);

    const combinedSvg = opt.rig.parts.map((p) => p.svgPaths).join('\n');
    const gradMatches = [...combinedSvg.matchAll(/id="(coc\d+-[^"]+)"/g)];
    assert.ok(gradMatches.length >= 2, `${opt.id} should define TTYD shading gradients`);
    for (const match of gradMatches) {
      const gradId = match[1];
      assert.ok(
        gradId.startsWith(`coc${opt.optionNumber}-`),
        `${opt.id} gradient ${gradId} should use coc${opt.optionNumber}- prefix`
      );
      assert.ok(!allGradientIds.has(gradId), `Duplicate SVG gradient ID across options: ${gradId}`);
      allGradientIds.add(gradId);
    }
  }
});

