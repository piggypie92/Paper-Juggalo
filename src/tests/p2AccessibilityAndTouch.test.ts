import test from 'node:test';
import assert from 'node:assert/strict';
import { FOCUSABLE_SELECTOR, getNextFocusIndex } from '../utils/focusTrap';
import {
  createTouchInputState,
  getTouchMovementVector,
  pressTouchControl,
  releaseAllTouchControls,
  releaseTouchControl,
} from '../utils/touchControls';

test('P2-9a: Focus trap Tab / Shift+Tab index cycling wraps deterministically within modal bounds', () => {
  assert.ok(FOCUSABLE_SELECTOR.includes('button'));
  assert.ok(FOCUSABLE_SELECTOR.includes('[tabindex]'));

  // Forward Tab wraps last -> first
  assert.equal(getNextFocusIndex(0, 4, false), 1);
  assert.equal(getNextFocusIndex(3, 4, false), 0);

  // Reverse Shift+Tab wraps first -> last
  assert.equal(getNextFocusIndex(0, 4, true), 3);
  assert.equal(getNextFocusIndex(2, 4, true), 1);

  // Focus outside list (-1) snaps to first on Tab and last on Shift+Tab
  assert.equal(getNextFocusIndex(-1, 3, false), 0);
  assert.equal(getNextFocusIndex(-1, 3, true), 2);

  // Empty list returns -1
  assert.equal(getNextFocusIndex(0, 0, false), -1);
});

test('P2-9b: Touch input controller maps multi-direction presses cleanly and clears on cancel/blur', () => {
  let state = createTouchInputState();
  assert.deepEqual(getTouchMovementVector(state), { moveX: 0, moveZ: 0 });

  state = pressTouchControl(state, 'right');
  assert.deepEqual(getTouchMovementVector(state), { moveX: 1, moveZ: 0 });

  state = pressTouchControl(state, 'up');
  assert.deepEqual(getTouchMovementVector(state), { moveX: 1, moveZ: -1 });

  // Opposing directions cancel cleanly
  state = pressTouchControl(state, 'left');
  assert.deepEqual(getTouchMovementVector(state), { moveX: 0, moveZ: -1 });

  state = releaseTouchControl(state, 'right');
  assert.deepEqual(getTouchMovementVector(state), { moveX: -1, moveZ: -1 });

  // Global release prevents sticky touch keys on pointercancel/modal open
  state = releaseAllTouchControls();
  assert.deepEqual(getTouchMovementVector(state), { moveX: 0, moveZ: 0 });
});
