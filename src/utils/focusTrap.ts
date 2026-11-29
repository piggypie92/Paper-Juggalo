export const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Computes the next focusable element index when cycling via Tab or Shift+Tab inside a modal.
 */
export function getNextFocusIndex(
  currentIndex: number,
  totalCount: number,
  shiftKey: boolean
): number {
  if (totalCount <= 0) return -1;
  if (currentIndex < 0 || currentIndex >= totalCount) {
    return shiftKey ? totalCount - 1 : 0;
  }
  if (shiftKey) {
    return currentIndex === 0 ? totalCount - 1 : currentIndex - 1;
  }
  return currentIndex === totalCount - 1 ? 0 : currentIndex + 1;
}
