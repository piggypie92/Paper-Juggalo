export interface JugglePoint {
  x: number;
  y: number;
}

export interface JuggleLeg {
  from: JugglePoint;
  to: JugglePoint;
  arcHeight: number;
  /** True when the fireball crosses between Jake (left) and Jack (right). */
  isCrossPass: boolean;
}

export interface FireballPose {
  x: number;
  y: number;
  /** Velocity direction in degrees so the flame tail trails realistically behind flight. */
  angleDeg: number;
  scaleX: number;
  scaleY: number;
  /** 'jake' = yellow core / red flame; 'jack' = red core / yellow flame */
  variant: 'jake' | 'jack';
  /** True during the brief catch-and-launch scoop inside a brother's hand. */
  inHand: boolean;
  /** True while crossing from one brother to the other. */
  isCrossPass: boolean;
}

/** Shared tandem coordinate space spanning Jake [0..120] and Jack [128..248] with 34px overhead pass clearance. */
export const JECKEL_TANDEM_VIEWBOX = {
  width: 248,
  height: 174,
} as const;

export const JECKEL_HAND_ANCHORS = {
  jakeOuter: { x: 18, y: 115 },
  jakeInner: { x: 100, y: 107 },
  jackInner: { x: 148, y: 107 },
  jackOuter: { x: 230, y: 116 },
} as const;

/**
 * 4-leg continuous passing loop between Jake (left) and Jack (right):
 *   Leg 0: Jake Outer -> Jack Inner  (high cross-brother lob soaring above both flaming crowns into Jack's inner hand)
 *   Leg 1: Jack Inner -> Jack Outer  (high crown-clearing toss over Jack's flaming hair)
 *   Leg 2: Jack Outer -> Jake Inner  (high cross-brother lob soaring back into Jake's inner hand)
 *   Leg 3: Jake Inner -> Jake Outer  (high crown-clearing toss over Jake's flaming hair)
 */
export const JECKEL_PASSING_LEGS: readonly JuggleLeg[] = [
  {
    from: JECKEL_HAND_ANCHORS.jakeOuter,
    to: JECKEL_HAND_ANCHORS.jackInner,
    arcHeight: 104,
    isCrossPass: true,
  },
  {
    from: JECKEL_HAND_ANCHORS.jackInner,
    to: JECKEL_HAND_ANCHORS.jackOuter,
    arcHeight: 62,
    isCrossPass: false,
  },
  {
    from: JECKEL_HAND_ANCHORS.jackOuter,
    to: JECKEL_HAND_ANCHORS.jakeInner,
    arcHeight: 104,
    isCrossPass: true,
  },
  {
    from: JECKEL_HAND_ANCHORS.jakeInner,
    to: JECKEL_HAND_ANCHORS.jakeOuter,
    arcHeight: 62,
    isCrossPass: false,
  },
];

export const JECKEL_JUGGLE_CYCLE_MS = 4400;
export const JECKEL_TANDEM_BALL_COUNT = 5;

const HAND_DWELL_FRACTION = 0.14;

function wrap01(v: number): number {
  const m = v % 1;
  return m < 0 ? m + 1 : m;
}

/**
 * Computes the exact position, squash/stretch, and velocity-aligned tail angle
 * for a single fireball at elapsed time `timeMs`.
 */
export function evaluateTandemFireball(
  timeMs: number,
  ballIndex: number,
  totalBalls: number = JECKEL_TANDEM_BALL_COUNT,
  cycleMs: number = JECKEL_JUGGLE_CYCLE_MS
): FireballPose {
  const safeCount = Math.max(1, totalBalls);
  const safeCycle = Math.max(100, cycleMs);
  const phase = wrap01(timeMs / safeCycle + ballIndex / safeCount);

  const legCount = JECKEL_PASSING_LEGS.length;
  const scaled = phase * legCount;
  const legIdx = Math.min(legCount - 1, Math.floor(scaled));
  const localU = scaled - legIdx;
  const leg = JECKEL_PASSING_LEGS[legIdx];

  const variant: 'jake' | 'jack' = ballIndex % 2 === 0 ? 'jake' : 'jack';

  if (localU < HAND_DWELL_FRACTION) {
    // Brief catch-and-scoop dwell inside the throwing hand
    const dwellT = localU / HAND_DWELL_FRACTION;
    const scoopDip = Math.sin(Math.PI * dwellT) * 5.2;
    // Aim upward along initial launch tangent as hand launches
    const launchVx = leg.to.x - leg.from.x;
    const launchVy = leg.to.y - leg.from.y - 4 * leg.arcHeight;
    const angleDeg = (Math.atan2(launchVy, launchVx) * 180) / Math.PI;

    return {
      x: leg.from.x,
      y: leg.from.y + scoopDip,
      angleDeg,
      scaleX: 1 + 0.12 * Math.sin(Math.PI * dwellT),
      scaleY: 1 - 0.1 * Math.sin(Math.PI * dwellT),
      variant,
      inHand: true,
      isCrossPass: leg.isCrossPass,
    };
  }

  // Smooth parabolic flight under gravity
  const t = (localU - HAND_DWELL_FRACTION) / (1 - HAND_DWELL_FRACTION);
  const x = leg.from.x + (leg.to.x - leg.from.x) * t;
  const y = leg.from.y + (leg.to.y - leg.from.y) * t - 4 * leg.arcHeight * t * (1 - t);

  // Analytical tangent vector (dx/dt, dy/dt)
  const vx = leg.to.x - leg.from.x;
  const vy = leg.to.y - leg.from.y - 4 * leg.arcHeight * (1 - 2 * t);
  const angleDeg = (Math.atan2(vy, vx) * 180) / Math.PI;

  // Subtle Paper Mario motion stretch faster at launch/catch, rounder at apex
  const speedNorm = Math.min(1, Math.hypot(vx, vy) / 260);
  const scaleX = 1 + 0.11 * speedNorm;
  const scaleY = 1 - 0.07 * speedNorm;

  return {
    x,
    y,
    angleDeg,
    scaleX,
    scaleY,
    variant,
    inHand: false,
    isCrossPass: leg.isCrossPass,
  };
}

/** Evaluates all fireballs in the tandem passing fountain at `timeMs`. */
export function evaluateTandemFireballs(
  timeMs: number,
  totalBalls: number = JECKEL_TANDEM_BALL_COUNT,
  cycleMs: number = JECKEL_JUGGLE_CYCLE_MS
): FireballPose[] {
  const poses: FireballPose[] = [];
  for (let i = 0; i < totalBalls; i++) {
    poses.push(evaluateTandemFireball(timeMs, i, totalBalls, cycleMs));
  }
  return poses;
}
