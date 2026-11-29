/**
 * Pure, deterministic attack choreography & ballistic physics helpers for
 * Violent J's heavy Hatchet Swing, Shaggy 2 Dope's open-bottle Faygo Punt,
 * impact splash/splinter bursts, and directional enemy knockback/lunges.
 */

import type { FaygoSprayParticle } from './partySystem';

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - clamp01(t), 3);

const easeInOutQuad = (t: number): number => {
  const u = clamp01(t);
  return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
};

export interface BattleActorPose {
  offsetX: number;
  offsetY: number;
  scaleX: number;
  scaleY: number;
  rotateDeg: number;
  phase: 'dash' | 'windup' | 'cleave' | 'step-in' | 'drop-kick' | 'follow-through' | 'return';
  isImpactBeat: boolean;
}

/**
 * Violent J heavy Paper Mario TTYD hammer/hatchet choreography:
 * 0.00 - 0.30 : Explosive hop-dash across the wooden stage to right in front of the target
 * 0.30 - 0.44 : Heavy anticipation squash-coil (weight shifts back, hatchet cocked high)
 * 0.44 - 0.62 : Cleave slam + brief impact follow-through (impact beat at 0.48)
 * 0.62 - 1.00 : Springy back-hop return to formation slot
 */
export function computeViolentJBattleLunge(
  progress01: number,
  distancePx: number
): BattleActorPose {
  const p = clamp01(progress01);

  if (p < 0.24) {
    const t = p / 0.24;
    const x = easeOutCubic(t) * distancePx;
    const hopY = -Math.sin(t * Math.PI) * 32;
    return {
      offsetX: x,
      offsetY: hopY,
      scaleX: 0.94 + 0.08 * Math.sin(t * Math.PI),
      scaleY: 1.06 - 0.06 * Math.sin(t * Math.PI),
      rotateDeg: 9 * Math.sin(t * Math.PI),
      phase: 'dash',
      isImpactBeat: false,
    };
  }

  if (p < 0.38) {
    const t = (p - 0.24) / 0.14;
    return {
      offsetX: distancePx - 14 * easeOutCubic(t),
      offsetY: 5 * t,
      scaleX: 1 + 0.12 * t,
      scaleY: 1 - 0.12 * t,
      rotateDeg: -12 * t,
      phase: 'windup',
      isImpactBeat: false,
    };
  }

  if (p < 0.62) {
    const t = (p - 0.38) / 0.24;
    const snap = easeOutCubic(Math.min(1, t * 2.4));
    return {
      offsetX: distancePx - 14 + 32 * snap,
      offsetY: 4 - 9 * Math.sin(snap * Math.PI),
      scaleX: 0.94 + 0.09 * snap,
      scaleY: 1.08 - 0.09 * snap,
      rotateDeg: -12 + 26 * snap,
      phase: 'cleave',
      isImpactBeat: p >= 0.41 && p <= 0.54,
    };
  }

  const t = (p - 0.62) / 0.38;
  const x = (distancePx + 18) * (1 - easeInOutQuad(t));
  const hopY = -Math.sin(t * Math.PI) * 38;
  return {
    offsetX: x,
    offsetY: hopY,
    scaleX: 0.96 + 0.04 * t,
    scaleY: 1.04 - 0.04 * t,
    rotateDeg: -6 * Math.sin(t * Math.PI),
    phase: 'return',
    isImpactBeat: false,
  };
}

/**
 * Shaggy 2 Dope punter footwork choreography:
 * 0.00 - 0.24 : Quick two-step approach forward while holding the open Faygo bottle out
 * 0.24 - 0.46 : Plants left boot, leans back, and boots the open bottle skyward (kick beat at 0.28)
 * 0.46 - 0.74 : High punter follow-through watching the bottle sail
 * 0.74 - 1.00 : Crisp hop back into formation
 */
export function computeShaggyBattlePuntPose(progress01: number): BattleActorPose {
  const p = clamp01(progress01);

  if (p < 0.24) {
    const t = p / 0.24;
    return {
      offsetX: easeOutCubic(t) * 42,
      offsetY: -Math.sin(t * Math.PI) * 10,
      scaleX: 1.04 * (1 - 0.04 * t) + 0.04,
      scaleY: 0.95,
      rotateDeg: 7 * t,
      phase: 'step-in',
      isImpactBeat: false,
    };
  }

  if (p < 0.46) {
    const t = (p - 0.24) / 0.22;
    const snap = easeOutCubic(t);
    return {
      offsetX: 42 + 12 * snap,
      offsetY: -6 * Math.sin(snap * Math.PI),
      scaleX: 0.94,
      scaleY: 1.07,
      rotateDeg: 7 - 20 * snap,
      phase: 'drop-kick',
      isImpactBeat: p >= 0.26 && p <= 0.34,
    };
  }

  if (p < 0.74) {
    const t = (p - 0.46) / 0.28;
    return {
      offsetX: 54 - 6 * t,
      offsetY: 0,
      scaleX: 0.98 + 0.02 * t,
      scaleY: 1.02 - 0.02 * t,
      rotateDeg: -13 * (1 - t * 0.5),
      phase: 'follow-through',
      isImpactBeat: false,
    };
  }

  const t = (p - 0.74) / 0.26;
  return {
    offsetX: 48 * (1 - easeInOutQuad(t)),
    offsetY: -Math.sin(t * Math.PI) * 14,
    scaleX: 1,
    scaleY: 1,
    rotateDeg: -6.5 * (1 - t),
    phase: 'return',
    isImpactBeat: false,
  };
}

export interface BattleFaygoArcState {
  id: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  rotationDeg: number;
  angularVelocityDeg: number;
  elapsedSec: number;
  durationSec: number;
  sprayTimerSec: number;
  nextSprayId: number;
  sprayDrops: FaygoSprayParticle[];
  impacted: boolean;
}

const BATTLE_SPRAY_PALETTE = ['#bef264', '#fef08a', '#86efac', '#ffffff'] as const;

/**
 * Solves exact 2D ballistic kinematics so Shaggy's punted open Faygo bottle
 * leaves his boot, clears a high comic parabolic apex (`apexHeightPx`), and slams
 * directly into `(targetX, targetY)` at `durationSec`, continuously spraying soda.
 */
export function createBattleFaygoArc(
  id: number,
  startX: number,
  startY: number,
  targetX: number,
  targetY: number,
  durationSec = 0.42,
  apexHeightPx = 132
): BattleFaygoArcState {
  const T = Math.max(0.18, durationSec);
  const dx = targetX - startX;
  const dy = targetY - startY;
  // Choose gravity so mid-flight height rises ~apexHeightPx above the chord
  // At t = T/2: y(T/2) = startY + dy/2 - (1/8) * g * T^2  =>  g = 8 * apex / T^2
  const gravity = (8 * Math.max(40, apexHeightPx)) / (T * T);
  const vx = dx / T;
  const vy = dy / T - 0.5 * gravity * T;
  const dir = dx >= 0 ? 1 : -1;

  const initialDrops: FaygoSprayParticle[] = [];
  for (let i = 0; i < 7; i++) {
    initialDrops.push({
      id: i + 1,
      x: startX,
      y: startY,
      vx: vx * 0.25 + dir * (65 + i * 24),
      vy: vy * 0.38 - 60 - (i % 3) * 45,
      radius: 3.4 + (i % 3) * 1.15,
      ageSec: 0,
      maxAgeSec: 0.38 + (i % 3) * 0.08,
      color: BATTLE_SPRAY_PALETTE[i % BATTLE_SPRAY_PALETTE.length],
    });
  }

  return {
    id,
    startX,
    startY,
    targetX,
    targetY,
    x: startX,
    y: startY,
    vx,
    vy,
    gravity,
    rotationDeg: dir * -32,
    angularVelocityDeg: dir * 940,
    elapsedSec: 0,
    durationSec: T,
    sprayTimerSec: 0,
    nextSprayId: initialDrops.length + 1,
    sprayDrops: initialDrops,
    impacted: false,
  };
}

export function stepBattleFaygoArc(
  arc: BattleFaygoArcState,
  dtSec: number
): { impactedNow: boolean; finished: boolean } {
  const dt = Math.max(0, Math.min(0.08, dtSec));
  const wasImpacted = arc.impacted;
  arc.elapsedSec += dt;

  if (!arc.impacted) {
    const t = Math.min(arc.elapsedSec, arc.durationSec);
    // Exact closed-form kinematics so bottle hits target regardless of frame rate
    arc.x = arc.startX + arc.vx * t;
    arc.y = arc.startY + arc.vy * t + 0.5 * arc.gravity * t * t;
    arc.rotationDeg += arc.angularVelocityDeg * dt;

    const currentVy = arc.vy + arc.gravity * t;
    arc.sprayTimerSec += dt;
    const emitInterval = 0.015;
    while (arc.sprayTimerSec >= emitInterval) {
      arc.sprayTimerSec -= emitInterval;
      const neckAngleRad = ((arc.rotationDeg - 90) * Math.PI) / 180;
      const tipX = arc.x + Math.cos(neckAngleRad) * 18;
      const tipY = arc.y + Math.sin(neckAngleRad) * 18;
      const jetSpeed = 135 + (arc.nextSprayId % 4) * 24;
      arc.sprayDrops.push({
        id: arc.nextSprayId++,
        x: tipX,
        y: tipY,
        vx: arc.vx * 0.24 + Math.cos(neckAngleRad) * jetSpeed,
        vy: currentVy * 0.2 + Math.sin(neckAngleRad) * jetSpeed - 30,
        radius: 2.8 + (arc.nextSprayId % 3) * 1.15,
        ageSec: 0,
        maxAgeSec: 0.34 + (arc.nextSprayId % 3) * 0.08,
        color: BATTLE_SPRAY_PALETTE[arc.nextSprayId % BATTLE_SPRAY_PALETTE.length],
      });
    }

    if (arc.elapsedSec >= arc.durationSec) {
      arc.impacted = true;
      arc.x = arc.targetX;
      arc.y = arc.targetY;
    }
  }

  // Step lingering soda droplets even shortly after bottle impact
  for (let i = arc.sprayDrops.length - 1; i >= 0; i--) {
    const d = arc.sprayDrops[i];
    d.ageSec += dt;
    if (d.ageSec >= d.maxAgeSec) {
      arc.sprayDrops.splice(i, 1);
      continue;
    }
    d.vy += 680 * dt;
    d.vx *= Math.max(0.75, 1 - 1.5 * dt);
    d.x += d.vx * dt;
    d.y += d.vy * dt;
  }

  if (arc.sprayDrops.length > 44) {
    arc.sprayDrops.splice(0, arc.sprayDrops.length - 44);
  }

  const impactedNow = !wasImpacted && arc.impacted;
  const finished = arc.impacted && arc.sprayDrops.length === 0;
  return { impactedNow, finished };
}

export interface EnemyKnockbackTransform {
  offsetX: number;
  offsetY: number;
  scaleX: number;
  scaleY: number;
  rotateDeg: number;
}

/**
 * Spring-damped Paper Mario directional knockback + squash recoil when struck.
 */
export function computeEnemyKnockback(
  elapsedSec: number,
  durationSec = 0.38,
  dir: 1 | -1 = 1
): EnemyKnockbackTransform {
  if (elapsedSec <= 0 || elapsedSec >= durationSec) {
    return { offsetX: 0, offsetY: 0, scaleX: 1, scaleY: 1, rotateDeg: 0 };
  }
  const t = clamp01(elapsedSec / durationSec);
  const decay = Math.exp(-5.5 * t);
  const punch = Math.sin(t * Math.PI);
  const offsetX = dir * 28 * punch * (0.45 + 0.55 * decay);
  const offsetY = -12 * Math.sin(t * Math.PI) * decay;
  const squash = Math.sin(t * Math.PI * 2) * decay;
  return {
    offsetX,
    offsetY,
    scaleX: 1 - 0.14 * squash,
    scaleY: 1 + 0.14 * squash,
    rotateDeg: dir * 13 * punch * decay,
  };
}

/**
 * Directional enemy attack lunge toward the party formation and smooth recoil.
 */
export function computeEnemyLunge(
  progress01: number,
  distancePx = 110
): { offsetX: number; offsetY: number; rotateDeg: number } {
  const p = clamp01(progress01);
  if (p < 0.25) {
    const t = p / 0.25;
    return {
      offsetX: 14 * easeOutCubic(t),
      offsetY: 2 * t,
      rotateDeg: 7 * t,
    };
  }
  if (p < 0.55) {
    const t = (p - 0.25) / 0.3;
    const snap = easeOutCubic(t);
    return {
      offsetX: 14 - (distancePx + 14) * snap,
      offsetY: -18 * Math.sin(snap * Math.PI),
      rotateDeg: 7 - 19 * snap,
    };
  }
  const t = (p - 0.55) / 0.45;
  return {
    offsetX: -distancePx * (1 - easeInOutQuad(t)),
    offsetY: -10 * Math.sin(t * Math.PI),
    rotateDeg: -12 * (1 - t),
  };
}
