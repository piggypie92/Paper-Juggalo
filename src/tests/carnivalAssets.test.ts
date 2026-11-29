import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CARNIVAL_ASSETS } from '../data/carnivalAssetManifest';

test('every CARNIVAL_ASSETS path exists under public/ and excludes style_refs', () => {
  const urls: string[] = [];
  const walk = (node: unknown) => {
    if (typeof node === 'string') urls.push(node);
    else if (node && typeof node === 'object') Object.values(node).forEach(walk);
  };
  walk(CARNIVAL_ASSETS);
  assert.ok(urls.length >= 60, `Expected >= 60 runtime asset URLs, got ${urls.length}`);
  for (const url of urls) {
    assert.ok(url.startsWith('/assets/carnival/'), `Bad prefix: ${url}`);
    assert.ok(!url.includes('style_refs'), `Forbidden ref path: ${url}`);
    const decoded = decodeURIComponent(url).replace(/^\//, '');
    const disk = path.join(process.cwd(), 'public', decoded);
    assert.ok(fs.existsSync(disk), `Missing on disk: ${disk}`);
  }
});
