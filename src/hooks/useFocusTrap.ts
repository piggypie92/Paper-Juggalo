import { useEffect, type RefObject } from 'react';
import { FOCUSABLE_SELECTOR, getNextFocusIndex } from '../utils/focusTrap';

/**
 * Accessible modal focus trap:
 * - Captures previously focused element on open
 * - Moves focus into the modal container
 * - Traps Tab / Shift+Tab cycling within visible focusable children
 * - Restores focus back to the trigger element on close/unmount
 */
export function useFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  active: boolean
): void {
  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    if (!container) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const getFocusable = (): HTMLElement[] =>
      Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null || el.getClientRects().length > 0
      );

    // Focus first focusable element inside modal on open
    const focusablesOnOpen = getFocusable();
    if (focusablesOnOpen.length > 0) {
      focusablesOnOpen[0].focus();
    } else if (container.tabIndex >= 0) {
      container.focus();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const focusables = getFocusable();
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }

      const activeEl = document.activeElement as HTMLElement | null;
      const currentIdx = activeEl ? focusables.indexOf(activeEl) : -1;
      const nextIdx = getNextFocusIndex(currentIdx, focusables.length, e.shiftKey);
      if (nextIdx >= 0 && focusables[nextIdx]) {
        e.preventDefault();
        focusables[nextIdx].focus();
      }
    };

    container.addEventListener('keydown', onKeyDown);

    return () => {
      container.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [containerRef, active]);
}
