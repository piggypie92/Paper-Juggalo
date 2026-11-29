export type GameFeelTier = 'small' | 'medium' | 'large';

export interface GameFeelTierSpec {
  trauma: number;
  hitStopSec: number;
  slowScale: number;
}

export const GAME_FEEL_TIERS: Record<GameFeelTier, GameFeelTierSpec> = {
  small: { trauma: 0.28, hitStopSec: 0.035, slowScale: 0.08 },
  medium: { trauma: 0.55, hitStopSec: 0.06, slowScale: 0.04 },
  large: { trauma: 0.85, hitStopSec: 0.09, slowScale: 0.02 },
};

export interface TraumaShakeState {
  trauma: number;
  clockSec: number;
}

export interface TraumaShakeOptions {
  strength?: number; // 0..1 comfort slider
  maxOffsetPx?: number;
  maxRotationDeg?: number;
  decayRate?: number; // trauma units/sec
}

export interface TraumaShakeOutput {
  offsetX: number;
  offsetY: number;
  rotationDeg: number;
}

export function createTraumaState(): TraumaShakeState {
  return { trauma: 0, clockSec: 0 };
}

export function addTrauma(state: TraumaShakeState, amount: number): void {
  state.trauma = Math.max(0, Math.min(1, state.trauma + Math.max(0, amount)));
}

/**
 * Smooth summed-sine trauma^2 screen shake (never random static), scaled by comfort strength.
 */
export function stepTrauma(
  state: TraumaShakeState,
  realDtSec: number,
  options: TraumaShakeOptions = {}
): TraumaShakeOutput {
  const dt = Math.max(0, Math.min(realDtSec, 0.05));
  const strength = Math.max(0, Math.min(1, options.strength ?? 1));
  const maxOffsetPx = options.maxOffsetPx ?? 14;
  const maxRotationDeg = options.maxRotationDeg ?? 1.8;
  const decayRate = options.decayRate ?? 1.8;

  state.clockSec += dt;

  if (state.trauma <= 0) {
    return { offsetX: 0, offsetY: 0, rotationDeg: 0 };
  }

  // Quadratic trauma curve feels punchy at peak and settles smoothly
  const shake = state.trauma * state.trauma * strength;
  const t = state.clockSec;

  // Smooth summed sine waves with irrational-ratio frequencies (zero jerky static)
  const waveX = Math.sin(t * 53.7) * 0.62 + Math.sin(t * 89.3 + 1.1) * 0.38;
  const waveY = Math.sin(t * 61.1 + 2.4) * 0.62 + Math.sin(t * 97.9 + 0.5) * 0.38;
  const waveRot = Math.sin(t * 47.3 + 1.7) * 0.7 + Math.sin(t * 73.1) * 0.3;

  state.trauma = Math.max(0, state.trauma - decayRate * dt);
  if (state.trauma < 0.001) {
    state.trauma = 0;
  }

  if (shake === 0) {
    return { offsetX: 0, offsetY: 0, rotationDeg: 0 };
  }

  return {
    offsetX: Number((waveX * maxOffsetPx * shake).toFixed(2)),
    offsetY: Number((waveY * maxOffsetPx * shake).toFixed(2)),
    rotationDeg: Number((waveRot * maxRotationDeg * shake).toFixed(3)),
  };
}

export interface HitStopState {
  timeScale: number;
  remainingSec: number;
  token: number;
}

export function createHitStopState(): HitStopState {
  return { timeScale: 1, remainingSec: 0, token: 0 };
}

/**
 * Starts or refreshes a hit-stop window. Overlapping triggers increment the token so
 * only the newest hit-stop owns restoring timeScale back to 1.0.
 */
export function triggerHitStop(
  state: HitStopState,
  durationSec: number,
  slowScale = 0.04
): number {
  state.token += 1;
  state.remainingSec = Math.max(state.remainingSec, Math.max(0, durationSec));
  state.timeScale = Math.max(0, Math.min(1, slowScale));
  return state.token;
}

export function stepHitStop(state: HitStopState, realDtSec: number): number {
  const dt = Math.max(0, Math.min(realDtSec, 0.05));
  if (state.remainingSec <= 0) {
    state.timeScale = 1;
    return 1;
  }
  state.remainingSec = Math.max(0, state.remainingSec - dt);
  if (state.remainingSec === 0) {
    state.timeScale = 1;
  }
  return state.timeScale;
}

export interface FlashLimiterState {
  timestampsMs: number[];
}

export function createFlashLimiterState(): FlashLimiterState {
  return { timestampsMs: [] };
}

/**
 * Enforces WCAG 2.3.1 (<= 3 flashes per rolling 1000ms window) and honors reduceFlashing toggle.
 */
export function canTriggerFlash(
  state: FlashLimiterState,
  nowMs: number,
  reduceFlashing: boolean
): 'flash' | 'tint' | 'blocked' {
  if (reduceFlashing) {
    return 'tint';
  }
  state.timestampsMs = state.timestampsMs.filter((t) => nowMs - t < 1000);
  if (state.timestampsMs.length >= 3) {
    return 'blocked';
  }
  state.timestampsMs.push(nowMs);
  return 'flash';
}
