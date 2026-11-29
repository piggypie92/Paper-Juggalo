import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { AUDIENCE_MOOD_CONFIG, type AudienceMood } from '../components/MacabreAudienceRow';

test('CarnivalStageBackdrop consumes CARNIVAL_ASSETS backdrops/overlays and stays pointer-events-none', () => {
  const backdropTsx = fs.readFileSync(
    path.join(process.cwd(), 'src/components/CarnivalStageBackdrop.tsx'),
    'utf8'
  );
  assert.ok(
    backdropTsx.includes('CARNIVAL_ASSETS.backdrops'),
    'CarnivalStageBackdrop must consume CARNIVAL_ASSETS.backdrops'
  );
  assert.ok(
    backdropTsx.includes('CARNIVAL_ASSETS.overlays'),
    'CarnivalStageBackdrop must consume CARNIVAL_ASSETS.overlays'
  );
  assert.ok(
    backdropTsx.includes('pointer-events-none'),
    'CarnivalStageBackdrop decorative layers must be pointer-events-none'
  );
});

test('MacabreAudienceRow exports mood-to-animation mapping for idle, cheer, gasp, and hype', () => {
  const moods: AudienceMood[] = ['idle', 'cheer', 'gasp', 'hype'];
  for (const mood of moods) {
    const cfg = AUDIENCE_MOOD_CONFIG[mood];
    assert.ok(cfg, `Missing audience mood config for ${mood}`);
    assert.ok(cfg.animClass.startsWith('pm-audience-'), `Invalid animClass for ${mood}: ${cfg.animClass}`);
    assert.ok(cfg.label.length > 0, `Missing accessible label for ${mood}`);
  }
});

test('CutoutSpriteActor renders staged MP1 cutout sprites with Paper-Mario cardstock sticker outline', () => {
  const cutoutTsx = fs.readFileSync(
    path.join(process.cwd(), 'src/components/CutoutSpriteActor.tsx'),
    'utf8'
  );
  assert.ok(cutoutTsx.includes('drop-shadow'), 'CutoutSpriteActor should apply die-cut cardstock drop-shadow outline');
  assert.ok(cutoutTsx.includes('imageRendering'), 'CutoutSpriteActor should preserve crisp sprite rendering');
});
