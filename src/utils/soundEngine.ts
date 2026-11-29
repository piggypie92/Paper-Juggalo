// Hybrid OGG sample + Procedural Web Audio API sound engine for Paper Carnival.
// Lazy-loads staged Kenney CC0 OGG audio clips from /assets/carnival/audio/ and
// falls back seamlessly to procedural Web Audio synth whenever a sample is still
// loading, unavailable, or running in a headless/offline environment.

export type SoundSampleKey =
  | 'jump'
  | 'paperFlip'
  | 'actionNice'
  | 'hit'
  | 'spiritSummon'
  | 'doorTransition'
  | 'partnerSwap'
  | 'uiClick'
  | 'guardBlock'
  | 'footstepA'
  | 'footstepB';

export const AUDIO_SAMPLE_MANIFEST: Record<SoundSampleKey, string> = {
  jump: '/assets/carnival/audio/cardPlace1.ogg',
  paperFlip: '/assets/carnival/audio/bookFlip1.ogg',
  actionNice: '/assets/carnival/audio/handleCoins.ogg',
  hit: '/assets/carnival/audio/knifeSlice.ogg',
  spiritSummon: '/assets/carnival/audio/cardFan1.ogg',
  doorTransition: '/assets/carnival/audio/doorOpen_1.ogg',
  partnerSwap: '/assets/carnival/audio/cardShuffle.ogg',
  uiClick: '/assets/carnival/audio/click1.ogg',
  guardBlock: '/assets/carnival/audio/metalClick.ogg',
  footstepA: '/assets/carnival/audio/footstep00.ogg',
  footstepB: '/assets/carnival/audio/footstep01.ogg',
};

export function computePitchJitter(range = 0.06): number {
  const safeRange = Math.max(0, Math.min(0.25, range));
  return 1 - safeRange + Math.random() * (safeRange * 2);
}

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private volume = 0.35;
  private decodedCache = new Map<SoundSampleKey, AudioBuffer>();
  private loadingKeys = new Set<SoundSampleKey>();
  private failedKeys = new Set<SoundSampleKey>();
  private footstepToggle = false;

  public configure(enabled: boolean, volume: number): void {
    this.enabled = enabled;
    this.volume = Math.max(0, Math.min(1, volume));
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private preloadSample(ctx: AudioContext, key: SoundSampleKey): void {
    if (
      this.decodedCache.has(key) ||
      this.loadingKeys.has(key) ||
      this.failedKeys.has(key) ||
      typeof fetch === 'undefined'
    ) {
      return;
    }

    const url = AUDIO_SAMPLE_MANIFEST[key];
    if (!url) return;

    this.loadingKeys.add(key);
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((buf) => ctx.decodeAudioData(buf))
      .then((audioBuf) => {
        this.decodedCache.set(key, audioBuf);
      })
      .catch(() => {
        this.failedKeys.add(key);
      })
      .finally(() => {
        this.loadingKeys.delete(key);
      });
  }

  private playBuffer(
    ctx: AudioContext,
    buffer: AudioBuffer,
    gainScale: number,
    jitterRange = 0.06
  ): void {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    if (src.playbackRate) {
      src.playbackRate.value = computePitchJitter(jitterRange);
    }
    const gain = ctx.createGain();
    gain.gain.value = Math.max(0, Math.min(1, gainScale * this.volume));
    src.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  private playHybrid(
    key: SoundSampleKey,
    gainScale: number,
    synthFallback: (ctx: AudioContext) => void,
    layerSynthOnSample = false
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const cached = this.decodedCache.get(key);
    if (cached) {
      this.playBuffer(ctx, cached, gainScale);
      if (layerSynthOnSample) {
        synthFallback(ctx);
      }
      return;
    }

    // Trigger background fetch/decode for subsequent plays and play synth immediately
    this.preloadSample(ctx, key);
    synthFallback(ctx);
  }

  /**
   * Deterministic test seam for verifying OGG sample playback vs. synth fallback and mute gating.
   */
  public playHybridSampleForTest(
    ctx: AudioContext,
    _key: SoundSampleKey,
    cachedBuffer: AudioBuffer | null,
    synthFallback: () => void
  ): void {
    if (!this.enabled) return;
    if (cachedBuffer) {
      this.playBuffer(ctx, cachedBuffer, 0.85);
      return;
    }
    synthFallback();
  }

  public playJump(): void {
    this.playHybrid('jump', 0.55, (ctx) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const jitter = computePitchJitter(0.06);
      osc.frequency.setValueAtTime(220 * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(540 * jitter, now + 0.14);
      gain.gain.setValueAtTime(0.28 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    });
  }

  public playPaperFlip(): void {
    this.playHybrid('paperFlip', 0.72, (ctx) => {
      const duration = 0.065;
      const sampleCount = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        const env = Math.sin((i / sampleCount) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1850;
      filter.Q.value = 1.6;

      const gain = ctx.createGain();
      gain.gain.value = 0.22 * this.volume;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    });
  }

  public playPartnerSwap(): void {
    this.playHybrid('partnerSwap', 0.8, (ctx) => {
      const now = ctx.currentTime;
      [330, 440, 587.33].forEach((freq, idx) => {
        const start = now + idx * 0.04;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.2 * this.volume, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.11);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.12);
      });
    });
  }

  public playUiClick(): void {
    this.playHybrid('uiClick', 0.6, (ctx) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(640 * computePitchJitter(0.04), now);
      gain.gain.setValueAtTime(0.14 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    });
  }

  public playGuardBlock(): void {
    this.playHybrid('guardBlock', 0.78, (ctx) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(760, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.08);
      gain.gain.setValueAtTime(0.22 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    });
  }

  public playFootstep(): void {
    const key: SoundSampleKey = this.footstepToggle ? 'footstepA' : 'footstepB';
    this.footstepToggle = !this.footstepToggle;
    this.playHybrid(key, 0.35, () => {
      // Quiet no-op fallback if footstep OGG is not decoded yet
    });
  }

  public playTextBlip(pitchHz = 480): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(pitchHz * computePitchJitter(0.04), now);
    gain.gain.setValueAtTime(0.08 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.036);
  }

  public playActionNice(): void {
    this.playHybrid(
      'actionNice',
      0.72,
      (ctx) => {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        const now = ctx.currentTime;
        notes.forEach((freq, idx) => {
          const start = now + idx * 0.055;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.24 * this.volume, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.17);
        });
      },
      true
    );
  }

  public playHit(): void {
    this.playHybrid(
      'hit',
      0.85,
      (ctx) => {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(165, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.13);
        gain.gain.setValueAtTime(0.32 * this.volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.16);
      },
      true
    );
  }

  public playSpiritSummon(): void {
    this.playHybrid(
      'spiritSummon',
      0.82,
      (ctx) => {
        const freqs = [293.66, 349.23, 440.0, 554.37];
        const now = ctx.currentTime;
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 6.2;
        lfoGain.gain.value = 5.5;
        lfo.connect(lfoGain);
        lfo.start(now);
        lfo.stop(now + 0.72);

        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(freq, now);
          lfoGain.connect(osc.frequency);

          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.value = 1400;

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.12 * this.volume, now + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.7);
        });
      },
      true
    );
  }

  public playHatchetSwing(smashed = false): void {
    this.playHybrid(
      smashed ? 'hit' : 'paperFlip',
      smashed ? 0.92 : 0.78,
      (ctx) => {
        const now = ctx.currentTime;
        // Heavy steel whoosh / cleave crunch
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = smashed ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(smashed ? 235 : 320, now);
        osc.frequency.exponentialRampToValueAtTime(smashed ? 48 : 92, now + (smashed ? 0.17 : 0.13));
        gain.gain.setValueAtTime((smashed ? 0.36 : 0.24) * this.volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + (smashed ? 0.19 : 0.15));
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);

        if (smashed) {
          // Low punchy thud layer on heavy impact
          const sub = ctx.createOscillator();
          const subGain = ctx.createGain();
          sub.type = 'sine';
          sub.frequency.setValueAtTime(115, now);
          sub.frequency.exponentialRampToValueAtTime(36, now + 0.14);
          subGain.gain.setValueAtTime(0.32 * this.volume, now);
          subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          sub.connect(subGain);
          subGain.connect(ctx.destination);
          sub.start(now);
          sub.stop(now + 0.17);
        }
      },
      smashed
    );
  }

  public playFaygoPunt(hitSwitch = false): void {
    this.playHybrid(
      hitSwitch ? 'actionNice' : 'jump',
      hitSwitch ? 0.88 : 0.78,
      (ctx) => {
        const now = ctx.currentTime;
        if (hitSwitch) {
          // Bubbly splash + bright gong chime
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(587.33, now);
          osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.18);
          gain.gain.setValueAtTime(0.28 * this.volume, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.27);
        } else {
          // 1. Punchy boot-kick thump (rubber boot punting a 2-liter bottle)
          const thump = ctx.createOscillator();
          const thumpGain = ctx.createGain();
          thump.type = 'sine';
          thump.frequency.setValueAtTime(145, now);
          thump.frequency.exponentialRampToValueAtTime(44, now + 0.11);
          thumpGain.gain.setValueAtTime(0.34 * this.volume, now);
          thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
          thump.connect(thumpGain);
          thumpGain.connect(ctx.destination);
          thump.start(now);
          thump.stop(now + 0.14);

          // 2. Pressurized fizzy soda spray hiss (bandpass-filtered noise sweep)
          const durSec = 0.26;
          const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * durSec));
          const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = noiseBuffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
          }
          const noise = ctx.createBufferSource();
          noise.buffer = noiseBuffer;
          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(2200, now + 0.02);
          filter.frequency.exponentialRampToValueAtTime(4400, now + durSec);
          filter.Q.value = 1.6;
          const sprayGain = ctx.createGain();
          sprayGain.gain.setValueAtTime(0.001, now);
          sprayGain.gain.linearRampToValueAtTime(0.22 * this.volume, now + 0.03);
          sprayGain.gain.exponentialRampToValueAtTime(0.001, now + durSec);
          noise.connect(filter);
          filter.connect(sprayGain);
          sprayGain.connect(ctx.destination);
          noise.start(now);
          noise.stop(now + durSec + 0.02);
        }
      },
      hitSwitch
    );
  }

  public playDoorTransition(): void {
    this.playHybrid('doorTransition', 0.75, (ctx) => {
      const now = ctx.currentTime;
      const steps = [392.0, 311.13, 466.16, 587.33];
      steps.forEach((freq, idx) => {
        const start = now + idx * 0.065;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.2 * this.volume, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.15);
      });
    });
  }
}

export const soundEngine = new SoundEngine();
