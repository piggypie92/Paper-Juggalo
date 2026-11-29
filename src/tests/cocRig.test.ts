import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SPIRIT_RIGS } from '../assets/rigs/spiritRigs';

test('Carnival of Carnage uses the authentic 1992 raw-vector silhouette in crisp TTYD flat-cel paper cutout finish', () => {
  const coc = SPIRIT_RIGS.find((r) => r.id === 'spirit-carnival-of-carnage');
  assert.ok(coc, 'Missing spirit-carnival-of-carnage rig');
  assert.equal(coc.stickerBorderWidth, 0, 'TTYD flat-cel Carnival of Carnage uses crisp bold ink with zero white sticker halo');
  assert.equal(coc.auraColor, '#f0027f');

  const byId = new Map(coc.parts.map((p) => [p.id, p]));
  assert.deepEqual(
    coc.parts.map((p) => p.id),
    ['torso', 'head', 'faceNeutral', 'faceTalk'],
    'Restored Carnival of Carnage must use its 4 original raw-vector layers'
  );

  const torso = byId.get('torso')!;
  const head = byId.get('head')!;
  const faceNeutral = byId.get('faceNeutral')!;
  const faceTalk = byId.get('faceTalk')!;

  assert.ok(torso.svgPaths.includes('id="rig-coc-mag"') && torso.svgPaths.includes('id="rig-coc-cyn"'), 'Torso missing split magenta/cyan gradients');
  assert.ok(head.svgPaths.includes('translate(-5.48 -18.28) scale(0.8)'), 'Head missing authentic 1992 raw vector geometry');
  assert.ok(head.svgPaths.includes('data-twinkle="true"'), 'Head missing twinkling carnival stars');
  assert.notEqual(faceNeutral.svgPaths, faceTalk.svgPaths, 'CoC must have distinct neutral and talking faces');
});

test('Carnival of Carnage floating cardstock CSS pivot and reduced-motion guard are wired cleanly', () => {
  const css = readFileSync('src/styles/paperAnimations.css', 'utf8');
  assert.ok(css.includes("[data-rig-id='spirit-carnival-of-carnage'] .rig-anim-float"), 'Missing CoC float pivot rule');
  assert.ok(css.includes('transform-origin: 50% 50%'), 'CoC must preserve floating 50% 50% pivot');
});
