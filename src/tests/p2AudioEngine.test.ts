import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  AUDIO_SAMPLE_MANIFEST,
  SoundEngine,
  computePitchJitter,
} from '../utils/soundEngine';

test('P2-10a: AUDIO_SAMPLE_MANIFEST maps SFX keys to real staged Kenney OGG files on disk', () => {
  const keys = Object.keys(AUDIO_SAMPLE_MANIFEST);
  assert.ok(keys.length >= 9, `Expected >= 9 mapped SFX keys, got ${keys.length}`);

  for (const [key, url] of Object.entries(AUDIO_SAMPLE_MANIFEST)) {
    assert.ok(url.startsWith('/assets/carnival/audio/'), `${key} URL should be in /assets/carnival/audio/`);
    assert.ok(url.endsWith('.ogg'), `${key} URL should be .ogg`);
    const diskPath = path.resolve(process.cwd(), 'public', url.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing staged OGG asset on disk for ${key}: ${diskPath}`);
  }
});

test('P2-10b: SoundEngine uses OGG sample when buffer is decoded and transparently falls back to synth when unavailable', () => {
  const engine = new SoundEngine();
  engine.configure(true, 0.5);

  // Pitch jitter stays within natural subtle range
  for (let i = 0; i < 20; i++) {
    const j = computePitchJitter(0.06);
    assert.ok(j >= 0.94 && j <= 1.06, `Jitter ${j} out of bounds`);
  }

  // Headless / Node environment (no window) must never throw on any playback method
  assert.doesNotThrow(() => {
    engine.playJump();
    engine.playPaperFlip();
    engine.playTextBlip(420);
    engine.playActionNice();
    engine.playHit();
    engine.playSpiritSummon();
    engine.playDoorTransition();
    engine.playPartnerSwap();
    engine.playUiClick();
  });

  // Verify explicit fallback telemetry: when no AudioContext/buffer exists, synth fallback hook runs
  let samplePlayed = 0;
  let synthPlayed = 0;
  const mockBuffer = { duration: 0.2 } as unknown as AudioBuffer;
  const fakeCtx = {
    state: 'running',
    currentTime: 0,
    destination: {},
    createBufferSource: () => ({
      buffer: null as AudioBuffer | null,
      playbackRate: { value: 1 },
      connect: () => {},
      start: () => {
        samplePlayed++;
      },
    }),
    createGain: () => ({
      gain: { value: 1, setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} },
      connect: () => {},
    }),
  } as unknown as AudioContext;

  // 1. Without cached buffer -> runs synth fallback
  engine.playHybridSampleForTest(fakeCtx, 'paperFlip', null, () => {
    synthPlayed++;
  });
  assert.equal(synthPlayed, 1);
  assert.equal(samplePlayed, 0);

  // 2. With cached decoded OGG buffer -> plays sample instead of synth
  engine.playHybridSampleForTest(fakeCtx, 'paperFlip', mockBuffer, () => {
    synthPlayed++;
  });
  assert.equal(samplePlayed, 1);
  assert.equal(synthPlayed, 1);

  // 3. When muted -> plays neither
  engine.configure(false, 0.5);
  engine.playHybridSampleForTest(fakeCtx, 'paperFlip', mockBuffer, () => {
    synthPlayed++;
  });
  assert.equal(samplePlayed, 1);
  assert.equal(synthPlayed, 1);
});
