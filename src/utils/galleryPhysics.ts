export const FIXED_DT = 1 / 60;
export const MAX_FRAME_DT = 0.05;
export const MAX_SUBSTEPS = 5;

export interface TrailSample {
  t: number;
  x: number;
  z: number;
  facing: 'left' | 'right';
}

export interface GalleryPhysicsState {
  x: number;
  z: number;
  y: number;
  vy: number;
  facing: 'left' | 'right';
  partnerX: number;
  partnerZ: number;
  partnerFacing: 'left' | 'right';
  cameraX: number;
  accumulator: number;
  simTime: number;
  trail: TrailSample[];
}

export interface GalleryStepInput {
  moveX: number;
  moveZ: number;
  jumpPressed: boolean;
  speedMultiplier: number;
}

export interface GalleryMovementBounds {
  walkSpeedPxPerSec: number;
  depthMinZ: number;
  depthMaxZ: number;
  jumpVelocity: number;
  gravity: number;
  partnerFollowDelayFrames: number;
  galleryWidthPx: number;
}

export interface GalleryStepEvents {
  flippedFacing: boolean;
  jumped: boolean;
  partnerFlippedFacing: boolean;
  isMoving: boolean;
  partnerWalking: boolean;
  substepsExecuted: number;
}

export function createInitialGalleryPhysicsState(): GalleryPhysicsState {
  return {
    x: 210,
    z: 18,
    y: 0,
    vy: 0,
    facing: 'right',
    partnerX: 126,
    partnerZ: 12,
    partnerFacing: 'right',
    cameraX: 0,
    accumulator: 0,
    simTime: 0,
    trail: [{ t: 0, x: 210, z: 18, facing: 'right' }],
  };
}

export function resetGalleryAccumulator(state: GalleryPhysicsState): void {
  state.accumulator = 0;
}

function sampleTrailAtTime(trail: TrailSample[], targetTime: number): TrailSample | null {
  if (trail.length === 0) return null;
  if (targetTime <= trail[0].t) return trail[0];
  for (let i = trail.length - 1; i >= 0; i--) {
    if (trail[i].t <= targetTime) {
      return trail[i];
    }
  }
  return trail[0];
}

export function stepGallerySimulation(
  state: GalleryPhysicsState,
  rawFrameDtSec: number,
  input: GalleryStepInput,
  bounds: GalleryMovementBounds
): GalleryStepEvents {
  const clampedDt = Math.max(0, Math.min(rawFrameDtSec, MAX_FRAME_DT));
  state.accumulator += clampedDt;

  let flippedFacing = false;
  let jumped = false;
  let partnerFlippedFacing = false;
  let isMoving = Math.abs(input.moveX) > 0.01 || Math.abs(input.moveZ) > 0.01;
  let partnerWalking = false;
  let jumpAvailable = input.jumpPressed;
  let substeps = 0;

  const partnerDelaySec = Math.max(0.05, bounds.partnerFollowDelayFrames * FIXED_DT);
  const partnerLerpFactor = 1 - Math.exp(-6.5 * FIXED_DT);
  const STEP_EPSILON = 1e-9;

  while (state.accumulator + STEP_EPSILON >= FIXED_DT && substeps < MAX_SUBSTEPS) {
    state.accumulator = Math.max(0, state.accumulator - FIXED_DT);
    state.simTime += FIXED_DT;
    substeps++;

    const speed = bounds.walkSpeedPxPerSec * input.speedMultiplier;
    isMoving = Math.abs(input.moveX) > 0.01 || Math.abs(input.moveZ) > 0.01;

    if (isMoving) {
      const mag = Math.hypot(input.moveX, input.moveZ) || 1;
      state.x += (input.moveX / mag) * speed * FIXED_DT;
      state.z += (input.moveZ / mag) * (speed * 0.56) * FIXED_DT;
    }

    // Clamp hallway bounds
    state.x = Math.max(84, Math.min(bounds.galleryWidthPx - 90, state.x));
    state.z = Math.max(bounds.depthMinZ, Math.min(bounds.depthMaxZ, state.z));

    // Facing flip
    if (input.moveX < 0 && state.facing !== 'left') {
      state.facing = 'left';
      flippedFacing = true;
    } else if (input.moveX > 0 && state.facing !== 'right') {
      state.facing = 'right';
      flippedFacing = true;
    }

    // Edge-triggered jump consumed inside fixed step so 144Hz never drops presses
    if (jumpAvailable && state.y <= 0.1) {
      state.vy = bounds.jumpVelocity;
      jumpAvailable = false;
      jumped = true;
    } else if (jumpAvailable) {
      jumpAvailable = false;
    }

    if (state.y > 0 || state.vy > 0) {
      state.y += state.vy * FIXED_DT;
      state.vy -= bounds.gravity * FIXED_DT;
      if (state.y <= 0) {
        state.y = 0;
        state.vy = 0;
      }
    }

    // Time-indexed partner breadcrumb trail (invariant across refresh rates)
    if (isMoving) {
      state.trail.push({
        t: state.simTime,
        x: state.x,
        z: state.z,
        facing: state.facing,
      });
      const cutoff = state.simTime - (partnerDelaySec + 0.35);
      while (state.trail.length > 2 && state.trail[1].t < cutoff) {
        state.trail.shift();
      }
    }

    const delayed =
      state.simTime >= partnerDelaySec
        ? sampleTrailAtTime(state.trail, state.simTime - partnerDelaySec)
        : null;

    const desiredPartnerX = delayed
      ? delayed.x + (state.facing === 'right' ? -72 : 72)
      : state.x + (state.facing === 'right' ? -84 : 84);
    const desiredPartnerZ = delayed ? delayed.z - 6 : state.z - 6;

    const dxPartner = desiredPartnerX - state.partnerX;
    const dzPartner = desiredPartnerZ - state.partnerZ;
    state.partnerX += dxPartner * partnerLerpFactor;
    state.partnerZ += dzPartner * partnerLerpFactor;

    partnerWalking = Math.hypot(dxPartner, dzPartner) > 6;
    const nextPartnerFacing =
      Math.abs(dxPartner) > 4 ? (dxPartner >= 0 ? 'right' : 'left') : state.facing;
    if (nextPartnerFacing !== state.partnerFacing) {
      state.partnerFacing = nextPartnerFacing;
      partnerFlippedFacing = true;
    }
  }

  return {
    flippedFacing,
    jumped,
    partnerFlippedFacing,
    isMoving,
    partnerWalking,
    substepsExecuted: substeps,
  };
}
