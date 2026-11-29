export type TouchDirection = 'left' | 'right' | 'up' | 'down';

export interface TouchInputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
}

export function createTouchInputState(): TouchInputState {
  return { left: false, right: false, up: false, down: false };
}

export function pressTouchControl(
  state: TouchInputState,
  dir: TouchDirection
): TouchInputState {
  return { ...state, [dir]: true };
}

export function releaseTouchControl(
  state: TouchInputState,
  dir: TouchDirection
): TouchInputState {
  return { ...state, [dir]: false };
}

export function releaseAllTouchControls(): TouchInputState {
  return createTouchInputState();
}

export function getTouchMovementVector(state: TouchInputState): {
  moveX: number;
  moveZ: number;
} {
  let moveX = 0;
  let moveZ = 0;
  if (state.left) moveX -= 1;
  if (state.right) moveX += 1;
  if (state.up) moveZ -= 1;
  if (state.down) moveZ += 1;
  return { moveX, moveZ };
}
