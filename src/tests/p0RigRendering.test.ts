import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveEffectiveStickerBorder,
  resolveFilterRenderMode,
  scopeRigPartsSvgIds,
} from '../utils/rigRenderUtils';
import { VIOLENT_J_MILENKO_RIG } from '../assets/rigs/partyRigs';
import { SHAGGY_2_DOPE_RIG } from '../assets/rigs/shaggyRig';
import { SPIRIT_RIGS } from '../assets/rigs/spiritRigs';

test('P0-1: resolveEffectiveStickerBorder preserves explicit rig stickerBorderWidth === 0 even under global overrides', () => {
  assert.equal(resolveEffectiveStickerBorder(0, 3.0), 0);
  assert.equal(resolveEffectiveStickerBorder(0, 2.8), 0);
  assert.equal(resolveEffectiveStickerBorder(0, undefined), 0);
  // Bordered rigs still respect global overrides
  assert.equal(resolveEffectiveStickerBorder(2.5, 4.0), 4.0);
  assert.equal(resolveEffectiveStickerBorder(2.5, undefined), 2.5);
  assert.equal(resolveEffectiveStickerBorder(2.5, 0), 0);
});

test('P0-2: resolveFilterRenderMode puts zero-outline before cardstock so zero-outline spirits never get cream rims', () => {
  assert.equal(resolveFilterRenderMode('cardstock', 0), 'zero-outline');
  assert.equal(resolveFilterRenderMode('standard', 0), 'zero-outline');
  assert.equal(resolveFilterRenderMode('cardstock', 2.4), 'cardstock');
  assert.equal(resolveFilterRenderMode('standard', 2.4), 'standard-sticker');
});

test('P0-3: scopeRigPartsSvgIds prefixes all defs IDs and url(#...) references uniquely per rig instance', () => {
  const coc = SPIRIT_RIGS.find((r) => r.id === 'spirit-carnival-of-carnage')!;
  const rigsToCheck = [VIOLENT_J_MILENKO_RIG, SHAGGY_2_DOPE_RIG, coc];

  for (const rig of rigsToCheck) {
    const instanceA = scopeRigPartsSvgIds(rig.parts, 'instA');
    const instanceB = scopeRigPartsSvgIds(rig.parts, 'instB');

    const extractIds = (parts: typeof rig.parts) => {
      const ids: string[] = [];
      for (const p of parts) {
        for (const m of p.svgPaths.matchAll(/\bid="([^"]+)"/g)) {
          ids.push(m[1]);
        }
      }
      return ids;
    };

    const idsA = extractIds(instanceA);
    const idsB = extractIds(instanceB);
    assert.ok(idsA.length > 0, `${rig.id} should define at least one SVG def ID`);
    assert.equal(idsA.length, idsB.length);

    // Zero overlap between simultaneous mounted instances
    const setA = new Set(idsA);
    for (const idB of idsB) {
      assert.ok(!setA.has(idB), `Duplicate DOM ID "${idB}" leaked across simultaneous instances of ${rig.id}`);
    }

    // Every url(#...) reference inside instanceA resolves to an ID actually defined in instanceA
    for (const p of instanceA) {
      for (const m of p.svgPaths.matchAll(/url\(#([^)]+)\)/g)) {
        assert.ok(
          setA.has(m[1]),
          `Unresolved url(#${m[1]}) in ${rig.id} part "${p.id}" after scoping`
        );
      }
    }
  }
});
