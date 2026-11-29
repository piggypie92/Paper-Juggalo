import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import defaultConfig from '../data/customizationConfig.json';
import { getRigRegistry } from '../assets/rigs/rigRegistry';
import { SPIRIT_RIGS } from '../assets/rigs/spiritRigs';
import { RIG_TURNAROUNDS, getRigTurnarounds } from '../assets/rigs/turnaroundRegistry';
import {
  PLAYABLE_PARTNERS,
  getPartnerSpec,
  getNextPartnerId,
} from '../data/partners';
import type { CustomizationConfig } from '../types/game';

const cfg = defaultConfig as CustomizationConfig;

test('P1-3: Carnival of Carnage uses the restored original authentic 1992 raw-vector TTYD Airbrush Faithful style', () => {
  const coc = SPIRIT_RIGS.find((r) => r.id === 'spirit-carnival-of-carnage')!;
  const byId = new Map(coc.parts.map((p) => [p.id, p]));

  assert.equal(coc.stickerBorderWidth, 0, 'TTYD flat-cel CoC Star Spirit uses bold ink with zero white sticker halo');
  assert.deepEqual(
    coc.parts.map((p) => p.id),
    ['torso', 'head', 'faceNeutral', 'faceTalk'],
    'Original CoC must have exactly its 4 authentic raw-vector layers'
  );

  const torso = byId.get('torso')!.svgPaths;
  const head = byId.get('head')!.svgPaths;
  const faceNeutral = byId.get('faceNeutral')!.svgPaths;
  const faceTalk = byId.get('faceTalk')!.svgPaths;

  // Authentic 1992 raw vector geometry & TTYD airbrush gradients
  assert.ok(head.includes('translate(-5.48 -18.28) scale(0.8)'), 'CoC head must use authentic 1992 raw-vector geometry');
  assert.ok(torso.includes('translate(-5.48 -18.28) scale(0.8)'), 'CoC torso must use authentic 1992 chains and ICP plaque');
  assert.ok(torso.includes('id="rig-coc-mag"') && torso.includes('id="rig-coc-cyn"') && torso.includes('id="rig-coc-spark"'));
  assert.ok(head.includes('paint-order="stroke fill"') && head.includes('data-twinkle="true"'));
  assert.ok(!torso.includes('coc-jester-collar') && !torso.includes('coc-icp-crest'), 'Rejected bespoke collar/crest must be removed');
  assert.notEqual(faceNeutral, faceTalk, 'CoC must retain distinct neutral and talking grins');
});

test('P1-4: paperAnimations.css uses floating 50% 50% pivots for CoC, zero dead limb selectors, and compositor-only hurt recoil', () => {
  const css = readFileSync('src/styles/paperAnimations.css', 'utf8');

  // Extract CoC block from its section comment to the prefers-reduced-motion block
  const cocStart = css.indexOf("[data-rig-id='spirit-carnival-of-carnage']");
  const reducedStart = css.lastIndexOf('@media (prefers-reduced-motion: reduce)');
  assert.ok(cocStart !== -1 && reducedStart > cocStart, 'CoC CSS block missing');
  const cocBlock = css.slice(cocStart, reducedStart);

  assert.ok(cocBlock.includes('transform-origin: 50% 50%'), 'Floating CoC Star Spirit must use 50% 50% floating pivot');
  assert.ok(!cocBlock.includes('transform-origin: 50% 100%'), 'Floating CoC Star Spirit must NOT use grounded 50% 100% pivot');
  assert.ok(!cocBlock.includes('.rig-part-leftLeg') && !cocBlock.includes('.rig-part-rightLeg'), 'CoC must NOT animate non-existent leg selectors');
  assert.ok(!cocBlock.includes('.rig-part-leftArm') && !cocBlock.includes('.rig-part-rightArm'), 'Original CoC must NOT animate non-existent arm selectors');

  // Compositor-only hurt recoil: no expensive CSS filter animations
  const hurtMatch = css.match(/@keyframes\s+pm-vj-hurt-recoil\s*\{[\s\S]*?\n\}/);
  assert.ok(hurtMatch, 'Missing @keyframes pm-vj-hurt-recoil');
  assert.ok(!/filter\s*:/i.test(hurtMatch[0]), 'pm-vj-hurt-recoil must not animate CSS filter (use transform/opacity only)');
});

test('P1-5: Shaggy 2 Dope partner spec and turnaround registry are wired for playable swap and viewer tabs', () => {
  assert.equal(PLAYABLE_PARTNERS.length, 2);
  const vj = getPartnerSpec('partner-violent-j');
  const shaggy = getPartnerSpec('partner-shaggy-2-dope');

  assert.equal(vj.rigId, 'partner-violent-j');
  assert.equal(shaggy.rigId, 'partner-shaggy-2-dope');
  assert.notEqual(vj.battleMove.name, shaggy.battleMove.name);
  assert.ok(shaggy.battleMove.fpCost >= 0 && shaggy.battleMove.baseDamage > 0);
  assert.ok(Object.keys(shaggy.tattleLines).length >= 3, 'Shaggy must have Tattle lines for all 3 Midway enemies');

  assert.equal(getNextPartnerId('partner-violent-j'), 'partner-shaggy-2-dope');
  assert.equal(getNextPartnerId('partner-shaggy-2-dope'), 'partner-violent-j');

  // Turnaround registry covers all 14 remade rigs (Playable Party, Midway Enemies, and Joker's Card Spirits)
  assert.equal(Object.keys(RIG_TURNAROUNDS).length, 14);
  for (const rigId of Object.keys(RIG_TURNAROUNDS)) {
    const t = getRigTurnarounds(rigId);
    assert.ok(t, `Missing turnaround entry for ${rigId}`);
    assert.ok(t.sideSvg.includes('viewBox="0 0 120 140"'), `${rigId} sideSvg missing viewBox`);
    assert.ok(t.backSvg.includes('viewBox="0 0 120 140"'), `${rigId} backSvg missing viewBox`);
  }
});

test('P1-6: All 14 rigs are self-contained inline SVGs with zero relative external <image href="/..."> links', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  for (const [rigId, rig] of Object.entries(registry)) {
    const combined = rig.parts.map((p) => p.svgPaths).join('\n');
    const externalImg = combined.match(/<image[^>]+href="\/[^"]+"/i);
    assert.equal(
      externalImg,
      null,
      `Rig "${rigId}" contains external relative <image href>: ${externalImg?.[0] ?? ''}`
    );
  }
});
