import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import {
  PMTTYD_MODEL_MANIFEST,
  filterPmttydModels,
  getPaperCarnivalReferenceCounts,
  isPaperCarnivalPick,
} from '../data/pmttydModelReferences';

const PUBLIC_ROOT = path.resolve('public');
const PUBLIC_MANIFEST_PATH = path.resolve(
  'public/assets/references/pmttyd-models/manifest.json'
);
const CATALOG_MD_PATH = path.resolve('docs/references/pmttyd-models-catalog.md');
const PLAN_MD_PATH = path.resolve('docs/plans/pmttyd-model-references-plan.md');

function hasValidImageMagicBytes(buf: Buffer): boolean {
  if (buf.length < 32) return false;
  // PNG
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return true;
  // JPEG
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return true;
  // GIF
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) return true;
  // WebP
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return true;
  return false;
}

describe('PMTTYD Model Reference Library', () => {
  it('documents the plan, catalog markdown, and synced public manifest', () => {
    assert.ok(fs.existsSync(PLAN_MD_PATH), 'Execution plan markdown must exist');
    assert.ok(fs.existsSync(CATALOG_MD_PATH), 'Catalog markdown must exist');
    assert.ok(fs.existsSync(PUBLIC_MANIFEST_PATH), 'Public manifest.json must exist');

    const publicManifest = JSON.parse(fs.readFileSync(PUBLIC_MANIFEST_PATH, 'utf8'));
    assert.equal(publicManifest.totalModels, PMTTYD_MODEL_MANIFEST.totalModels);
    assert.equal(publicManifest.models.length, PMTTYD_MODEL_MANIFEST.models.length);
  });

  it('indexes all 254 PMTTYD models across 9 categories with complete provenance', () => {
    assert.equal(
      PMTTYD_MODEL_MANIFEST.sourceUrl,
      'https://models.spriters-resource.com/gamecube/pmttyd/'
    );
    assert.equal(PMTTYD_MODEL_MANIFEST.waybackTimestamp, '20261025032917');
    assert.equal(PMTTYD_MODEL_MANIFEST.totalModels, 254);
    assert.equal(PMTTYD_MODEL_MANIFEST.models.length, 254);
    assert.equal(PMTTYD_MODEL_MANIFEST.categories.length, 9);

    const categorySum = PMTTYD_MODEL_MANIFEST.categories.reduce((acc, c) => acc + c.count, 0);
    assert.equal(categorySum, 254);
    for (const cat of PMTTYD_MODEL_MANIFEST.categories) {
      assert.equal(cat.count, cat.declaredCount, `Category "${cat.name}" count mismatch`);
    }

    const seenIds = new Set<string>();
    for (const model of PMTTYD_MODEL_MANIFEST.models) {
      assert.ok(model.id.length > 0, 'Model id must be non-empty');
      assert.ok(!seenIds.has(model.id), `Duplicate model id: ${model.id}`);
      seenIds.add(model.id);
      assert.ok(model.name.length > 0, `Model ${model.id} missing name`);
      assert.ok(
        model.pageUrl.startsWith('https://models.spriters-resource.com/gamecube/pmttyd/asset/'),
        `Invalid canonical pageUrl for ${model.id}`
      );
      assert.ok(
        model.waybackPageUrl.startsWith('https://web.archive.org/web/'),
        `Invalid waybackPageUrl for ${model.id}`
      );
    }
  });

  it('verifies game icon and every cached local thumbnail exists with valid image magic bytes', () => {
    assert.equal(PMTTYD_MODEL_MANIFEST.gameIcon.status, 'downloaded');
    assert.ok(PMTTYD_MODEL_MANIFEST.gameIcon.localPath);
    const gameIconFullPath = path.join(
      PUBLIC_ROOT,
      PMTTYD_MODEL_MANIFEST.gameIcon.localPath.replace(/^\//, '')
    );
    assert.ok(fs.existsSync(gameIconFullPath), 'game-icon.png must exist on disk');
    assert.ok(
      hasValidImageMagicBytes(fs.readFileSync(gameIconFullPath)),
      'game-icon.png must have valid image magic bytes'
    );

    const downloadedModels = PMTTYD_MODEL_MANIFEST.models.filter(
      (m) => m.thumbnailStatus === 'downloaded'
    );
    assert.equal(downloadedModels.length, PMTTYD_MODEL_MANIFEST.downloadedThumbnails);
    assert.ok(
      downloadedModels.length >= 240,
      `Expected >=240 cached thumbnails, got ${downloadedModels.length}`
    );

    for (const model of downloadedModels) {
      assert.ok(model.localThumbnailPath, `Model ${model.id} missing localThumbnailPath`);
      const fullPath = path.join(PUBLIC_ROOT, model.localThumbnailPath.replace(/^\//, ''));
      assert.ok(fs.existsSync(fullPath), `Missing local thumbnail file: ${fullPath}`);
      const buf = fs.readFileSync(fullPath);
      assert.ok(
        hasValidImageMagicBytes(buf),
        `Invalid image header for ${model.id} (${fullPath})`
      );
    }
  });

  it('filters models cleanly by category, search query, 3D preview flag, and Paper Carnival picks', () => {
    const playableCat = PMTTYD_MODEL_MANIFEST.categories.find(
      (c) => c.name === 'Playable Characters'
    );
    assert.ok(playableCat, 'Playable Characters category must exist');
    const playable = filterPmttydModels(PMTTYD_MODEL_MANIFEST.models, {
      categoryId: playableCat.id,
    });
    assert.equal(playable.length, 8);
    assert.ok(playable.some((m) => m.name === 'Mario'));
    assert.ok(playable.some((m) => m.name === 'Vivian'));

    const bobberySearch = filterPmttydModels(PMTTYD_MODEL_MANIFEST.models, {
      query: 'bobbery',
    });
    assert.ok(bobberySearch.length >= 1);
    assert.ok(bobberySearch.some((m) => m.name === 'Bobbery'));

    const picks = filterPmttydModels(PMTTYD_MODEL_MANIFEST.models, {
      onlyPaperCarnivalPicks: true,
    });
    assert.ok(picks.length > 20);
    assert.ok(picks.every((m) => isPaperCarnivalPick(m)));

    const counts = getPaperCarnivalReferenceCounts(PMTTYD_MODEL_MANIFEST.models);
    assert.equal(counts.total, 254);
    assert.equal(counts.paperCarnivalPicks, picks.length);
  });
});
