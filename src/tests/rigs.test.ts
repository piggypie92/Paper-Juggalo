import test from 'node:test';
import assert from 'node:assert/strict';
import defaultConfig from '../data/customizationConfig.json';
import { buildProtagonistRig, VIOLENT_J_MILENKO_RIG } from '../assets/rigs/partyRigs';
import { getRigRegistry } from '../assets/rigs/rigRegistry';
import type { CustomizationConfig } from '../types/game';

const cfg = defaultConfig as CustomizationConfig;

test('rig registry contains all 14 required modular paper-doll rigs', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const expectedIds = [
    'protagonist-juggalo',
    'partner-violent-j',
    'partner-shaggy-2-dope',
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

  assert.equal(Object.keys(registry).length, 14);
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

test('spirit-carnival-of-carnage uses TTYD airbrush faithful split magenta/cyan raw vector layers', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const coc = registry['spirit-carnival-of-carnage'];
  assert.ok(coc);
  assert.equal(coc.auraColor, '#f0027f');

  const torso = coc.parts.find((p) => p.id === 'torso')?.svgPaths ?? '';
  const head = coc.parts.find((p) => p.id === 'head')?.svgPaths ?? '';
  const faceNeutral = coc.parts.find((p) => p.id === 'faceNeutral')?.svgPaths ?? '';
  const faceTalk = coc.parts.find((p) => p.id === 'faceTalk')?.svgPaths ?? '';

  assert.ok(torso.includes('id="rig-coc-mag"') && torso.includes('#f0027f'));
  assert.ok(torso.includes('id="rig-coc-cyn"') && torso.includes('#00a0c6'));
  assert.ok(head.includes('url(#rig-coc-mag)') && head.includes('url(#rig-coc-cyn)'));
  assert.ok(head.includes('paint-order="stroke fill"') && head.includes('data-twinkle="true"'));
  assert.ok(faceNeutral.includes('#140d14') && faceNeutral.includes('url(#rig-coc-cyn)'));
  assert.notEqual(faceNeutral, faceTalk);
});

test('spirit-ringmaster uses TTYD airbrush faithful antique-gold and ink silhouette vector layers', () => {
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

  assert.ok(torso.includes('id="rig-rm-gold"') && torso.includes('#a4874d') && torso.includes('id="rig-rm-ink"'));
  assert.ok(leftArm.includes('url(#rig-rm-gold-arm)') && leftArm.includes('url(#rig-rm-ink)'));
  assert.ok(rightArm.includes('url(#rig-rm-gold-arm)') && rightArm.includes('url(#rig-rm-ink)'));
  assert.ok(head.includes('url(#rig-rm-gold)') && head.includes('paint-order="stroke fill"') && head.includes('data-twinkle="true"'));
  assert.ok(faceNeutral.includes('url(#rig-rm-gold)') && faceNeutral.includes('url(#rig-rm-ink)'));
  assert.notEqual(faceNeutral, faceTalk);
});

test('spirit-riddle-box uses TTYD airbrush faithful neon-green and magenta-purple raw vector layers', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const rb = registry['spirit-riddle-box'];
  assert.ok(rb);
  assert.equal(rb.auraColor, '#8cd024');

  const torso = rb.parts.find((p) => p.id === 'torso')?.svgPaths ?? '';
  const head = rb.parts.find((p) => p.id === 'head')?.svgPaths ?? '';
  const faceNeutral = rb.parts.find((p) => p.id === 'faceNeutral')?.svgPaths ?? '';
  const faceTalk = rb.parts.find((p) => p.id === 'faceTalk')?.svgPaths ?? '';

  assert.ok(torso.includes('id="rig-rb-green"') && torso.includes('#8cd024'));
  assert.ok(torso.includes('id="rig-rb-purple"') && torso.includes('#a31f95'));
  assert.ok(torso.includes('id="rig-rb-torso-clip"') && torso.includes('url(#rig-rb-torso-clip)'));
  assert.ok(head.includes('url(#rig-rb-green)') && head.includes('url(#rig-rb-purple)') && head.includes('paint-order="stroke fill"'));
  assert.ok(faceNeutral.includes('url(#rig-rb-purple)') && faceNeutral.includes('url(#rig-rb-green)'));
  assert.notEqual(faceNeutral, faceTalk);
});

test('spirit-great-milenko uses TTYD airbrush faithful finish with holographic color-shifting classes and detached floating hands', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const milenko = registry['spirit-great-milenko'];
  assert.ok(milenko);

  const torso = milenko.parts.find((p) => p.id === 'torso')?.svgPaths ?? '';
  const leftArm = milenko.parts.find((p) => p.id === 'leftArm')?.svgPaths ?? '';
  const rightArm = milenko.parts.find((p) => p.id === 'rightArm')?.svgPaths ?? '';
  const head = milenko.parts.find((p) => p.id === 'head')?.svgPaths ?? '';
  const faceNeutral = milenko.parts.find((p) => p.id === 'faceNeutral')?.svgPaths ?? '';
  const faceTalk = milenko.parts.find((p) => p.id === 'faceTalk')?.svgPaths ?? '';

  assert.ok(torso.includes('id="rig-milenko-ink"') && torso.includes('data-milenko-anchor="true"'));
  assert.ok(leftArm.includes('milenko-holo-accent') && leftArm.includes('milenko-holo-silver') && leftArm.includes('paint-order="stroke fill"'));
  assert.ok(rightArm.includes('milenko-holo-accent') && rightArm.includes('milenko-holo-silver') && rightArm.includes('data-twinkle="true"'));
  assert.ok(head.includes('milenko-holo-accent') && head.includes('milenko-holo-silver') && head.includes('paint-order="stroke fill"'));
  assert.ok(faceNeutral.includes('milenko-holo-accent'));
  assert.notEqual(faceNeutral, faceTalk);
});

test('spirit-jeckel-jake and spirit-jeckel-jack use TTYD airbrush faithful raw vector layers with animated solo fireballs', () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const jake = registry['spirit-jeckel-jake'];
  const jack = registry['spirit-jeckel-jack'];
  assert.ok(jake && jack);

  for (const [rig, prefix] of [
    [jake, 'rig-jake'],
    [jack, 'rig-jack'],
  ] as const) {
    const torso = rig.parts.find((p) => p.id === 'torso')?.svgPaths ?? '';
    const backProp = rig.parts.find((p) => p.id === 'backProp')?.svgPaths ?? '';
    const leftArm = rig.parts.find((p) => p.id === 'leftArm')?.svgPaths ?? '';
    const rightArm = rig.parts.find((p) => p.id === 'rightArm')?.svgPaths ?? '';
    const head = rig.parts.find((p) => p.id === 'head')?.svgPaths ?? '';
    const faceNeutral = rig.parts.find((p) => p.id === 'faceNeutral')?.svgPaths ?? '';
    const faceTalk = rig.parts.find((p) => p.id === 'faceTalk')?.svgPaths ?? '';

    assert.ok(torso.includes(`id="${prefix}-red"`) && torso.includes(`id="${prefix}-yellow"`));
    assert.ok(backProp.includes('jeckel-solo-ball-1') && backProp.includes('jeckel-solo-ball-2') && backProp.includes('jeckel-solo-ball-3'));
    assert.ok(leftArm.includes(`url(#${prefix}-red)`) && rightArm.includes(`url(#${prefix}-red)`));
    assert.ok(head.includes(`url(#${prefix}-red)`) && head.includes(`url(#${prefix}-yellow)`) && head.includes('paint-order="stroke fill"'));
    assert.ok(faceNeutral.includes(`url(#${prefix}-ink)`));
    assert.notEqual(faceNeutral, faceTalk);
  }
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

test('all 14 rigs define unique scoped SVG gradient/clip IDs and clean sticker-halo geometry', async () => {
  const registry = getRigRegistry(cfg.protagonist, cfg.rigVisualOverrides);
  const { CARNIVAL_STYLE_OPTIONS } = await import('../assets/rigs/carnivalStyleOptions');
  const rigPrefixMap: Record<string, string> = {
    'protagonist-juggalo': 'rig-protag-',
    'partner-violent-j': 'rig-vj-',
    'partner-shaggy-2-dope': 'rig-shaggy-',
    'enemy-chicken': 'rig-chicken-',
    'enemy-richie': 'rig-richie-',
    'enemy-piggie': 'rig-piggie-',
    'spirit-carnival-of-carnage': 'rig-coc-',
    'spirit-ringmaster': 'rig-rm-',
    'spirit-riddle-box': 'rig-rb-',
    'spirit-great-milenko': 'rig-milenko-',
    'spirit-jeckel-jake': 'rig-jake-',
    'spirit-jeckel-jack': 'rig-jack-',
    'spirit-wraith-shangri-la': 'rig-shangrila-',
    'spirit-wraith-hells-pit': 'rig-hellspit-',
  };

  assert.equal(Object.keys(rigPrefixMap).length, Object.keys(registry).length);

  const globalDefIds = new Set<string>();
  for (const [rigId, rig] of Object.entries(registry)) {
    const combinedSvg = rig.parts.map((p) => p.svgPaths).join('\n');
    const idMatches = [...combinedSvg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    const prefix = rigPrefixMap[rigId];

    assert.ok(prefix, `Missing scoped prefix mapping for ${rigId}`);
    assert.ok(idMatches.length >= 2, `${rigId} should define TTYD shading defs with prefix ${prefix}`);
    for (const id of idMatches) {
      assert.ok(
        id.startsWith(prefix),
        `${rigId} SVG def id "${id}" must start with scoped prefix "${prefix}"`
      );
      assert.ok(!globalDefIds.has(id), `Duplicate SVG def ID "${id}" detected in ${rigId}`);
      globalDefIds.add(id);
    }
  }

  for (const opt of CARNIVAL_STYLE_OPTIONS) {
    const combinedSvg = opt.rig.parts.map((p) => p.svgPaths).join('\n');
    const idMatches = [...combinedSvg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    for (const id of idMatches) {
      assert.ok(!globalDefIds.has(id), `Style option ${opt.id} collides with rig SVG def ID "${id}"`);
      globalDefIds.add(id);
    }
  }

  for (const spiritId of [
    'spirit-carnival-of-carnage',
    'spirit-ringmaster',
    'spirit-riddle-box',
    'spirit-great-milenko',
    'spirit-jeckel-jake',
    'spirit-jeckel-jack',
    'spirit-wraith-shangri-la',
    'spirit-wraith-hells-pit',
  ]) {
    const combined = registry[spiritId].parts.map((p) => p.svgPaths).join('\n');
    assert.ok(
      combined.includes('data-twinkle="true"'),
      `${spiritId} should include data-twinkle="true" animated accents`
    );
  }

  for (const wraithId of ['spirit-wraith-shangri-la', 'spirit-wraith-hells-pit']) {
    const backProp = registry[wraithId].parts.find((p) => p.id === 'backProp')?.svgPaths ?? '';
    assert.ok(
      !/<circle[^>]*opacity=/i.test(backProp),
      `${wraithId} backProp must not contain translucent <circle> blobs that dilate into white sticker halos`
    );
  }
});

test('Protagonist and Violent J rigs include sculpted TTYD hand mittens, boots, and layered backProp silhouettes', () => {
  const hero = buildProtagonistRig(cfg.protagonist);
  const heroParts = Object.fromEntries(hero.parts.map((p) => [p.id, p.svgPaths]));
  const vjParts = Object.fromEntries(VIOLENT_J_MILENKO_RIG.parts.map((p) => [p.id, p.svgPaths]));
  assert.ok(
    !/<circle[^>]*r="6(\.[0-9]+)?"/i.test(heroParts.leftArm),
    'Protagonist leftArm should use sculpted TTYD mitten paths, not plain circle hands'
  );
  assert.ok(
    !/<circle[^>]*r="6(\.[0-9]+)?"/i.test(heroParts.rightArm),
    'Protagonist rightArm should use sculpted TTYD mitten paths, not plain circle hands'
  );
  assert.ok(
    !/<circle[^>]*r="6(\.[0-9]+)?"/i.test(vjParts.leftArm),
    'Violent J leftArm should use sculpted TTYD mitten paths, not plain circle hands'
  );
  assert.ok(
    !/<circle[^>]*r="6(\.[0-9]+)?"/i.test(vjParts.rightArm),
    'Violent J rightArm should use sculpted TTYD mitten paths, not plain circle hands'
  );
  assert.ok(heroParts.backProp.includes('rig-protag-'), 'Protagonist backProp should use scoped rig-protag-* shading');
  assert.ok(vjParts.backProp.includes('rig-vj-'), 'Violent J backProp should use scoped rig-vj-* velvet coat-tail shading');
  assert.ok(vjParts.torso.includes('hatchetman-football-jersey') && vjParts.frontProp.includes('rusty-hatchet'), 'Violent J should wear Hatchetman football jersey and wield rusty hatchet');
});


