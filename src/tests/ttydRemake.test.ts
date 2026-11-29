import test from 'node:test';
import assert from 'node:assert/strict';
import defaultConfig from '../data/customizationConfig.json';
import { getRigRegistry } from '../assets/rigs/rigRegistry';
import { RIG_TURNAROUNDS, getRigTurnarounds } from '../assets/rigs/turnaroundRegistry';
import {
  RIG_PMTTYD_REFERENCE_MAP,
  getRigReferencePairing,
} from '../data/rigReferenceMap';
import { PMTTYD_MODEL_MANIFEST } from '../data/pmttydModelReferences';
import type { CustomizationConfig } from '../types/game';

const cfg = defaultConfig as CustomizationConfig;

test('All 14 remade rigs use authentic TTYD flat-cel paper cutout style (stickerBorderWidth === 0, bold ink)', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const rigIds = Object.keys(registry);
  assert.equal(rigIds.length, 14);

  for (const rigId of rigIds) {
    const rig = registry[rigId];
    assert.equal(
      rig.stickerBorderWidth,
      0,
      `Rig "${rigId}" must have stickerBorderWidth === 0 for authentic TTYD flat-cel finish`
    );
    assert.ok(
      rig.strokeWidth >= 3.0,
      `Rig "${rigId}" should use bold TTYD ink strokeWidth >= 3.0 (got ${rig.strokeWidth})`
    );
  }
});

test('Violent J benchmark rig anchors on Burly Glitz Pit Heavyweight PMTTYD models with split-layer hatchet & 4 expressions', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const vj = registry['partner-violent-j'];
  assert.ok(vj, 'Missing partner-violent-j');

  const pairing = getRigReferencePairing('partner-violent-j');
  assert.ok(pairing, 'Missing PMTTYD reference pairing for Violent J');
  assert.equal(pairing.finishStyle, 'ttyd-flat-cel');
  assert.deepEqual(pairing.referenceModelIds, ['340359', '337519', '340360']);

  const partIds = new Set(vj.parts.map((p) => p.id));
  for (const required of ['backProp', 'leftLeg', 'rightLeg', 'torso', 'leftArm', 'rightArm', 'head', 'faceNeutral', 'faceTalk', 'faceAttack', 'faceHurt', 'frontProp']) {
    assert.ok(partIds.has(required as never), `Violent J missing part "${required}"`);
  }

  const turnaround = getRigTurnarounds('partner-violent-j');
  assert.ok(turnaround, 'Missing Violent J turnaround SVGs');
  assert.ok(turnaround.backSvg.includes('VIOLENT J') && turnaround.backSvg.includes('17'), 'Violent J back view must show jersey nameplate & #17');
});

test('All 14 rigs have valid PMTTYD reference pairings pointing to real archived manifest models', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const manifestById = new Map(PMTTYD_MODEL_MANIFEST.models.map((m) => [m.id, m]));

  assert.equal(Object.keys(RIG_PMTTYD_REFERENCE_MAP).length, 14);

  for (const rigId of Object.keys(registry)) {
    const pairing = getRigReferencePairing(rigId);
    assert.ok(pairing, `Missing PMTTYD reference pairing for "${rigId}"`);
    assert.equal(pairing.finishStyle, 'ttyd-flat-cel');
    assert.ok(pairing.referenceModelIds.length >= 2, `"${rigId}" should anchor on at least 2 PMTTYD reference models`);
    for (const modelId of pairing.referenceModelIds) {
      const model = manifestById.get(modelId);
      assert.ok(model, `Rig "${rigId}" references unknown PMTTYD model ID "${modelId}"`);
    }
  }
});

test('All 14 rigs have complete Side and Back turnaround SVGs with valid viewBox and zero unresolved url(#...) refs', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);

  assert.equal(Object.keys(RIG_TURNAROUNDS).length, 14);

  for (const [rigId, rig] of Object.entries(registry)) {
    // 1. Check turnaround registry coverage
    const turnaround = getRigTurnarounds(rigId);
    assert.ok(turnaround, `Missing turnaround entry for "${rigId}"`);
    assert.ok(turnaround.sideSvg.includes('viewBox="0 0 120 140"'), `"${rigId}" sideSvg missing viewBox`);
    assert.ok(turnaround.backSvg.includes('viewBox="0 0 120 140"'), `"${rigId}" backSvg missing viewBox`);

    // 2. Check zero unresolved url(#...) references in front rig SVG parts
    const combinedFront = rig.parts.map((p) => p.svgPaths).join('\n');
    const definedIds = new Set([...combinedFront.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    const referencedIds = [...combinedFront.matchAll(/url\(#([^)]+)\)/g)].map((m) => m[1]);
    for (const refId of referencedIds) {
      assert.ok(
        definedIds.has(refId),
        `Rig "${rigId}" front SVG references undefined url(#${refId})`
      );
    }

    // 3. Check zero unresolved url(#...) references in side & back turnarounds
    for (const [angle, svg] of [
      ['side', turnaround.sideSvg],
      ['back', turnaround.backSvg],
    ] as const) {
      const tDefined = new Set([...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
      const tRefs = [...svg.matchAll(/url\(#([^)]+)\)/g)].map((m) => m[1]);
      for (const refId of tRefs) {
        assert.ok(
          tDefined.has(refId),
          `Rig "${rigId}" ${angle}Svg references undefined url(#${refId})`
        );
      }
    }
  }
});
