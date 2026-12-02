/**
 * Shared transition tokens and GPU-safe helpers (transform & opacity only).
 * Respects prefers-reduced-motion cleanly across all components.
 */

export const EASE_OUT = [0, 0, 0.2, 1];
export const EASE_CINEMA = [0.22, 1, 0.36, 1];

export const ORDINARY_TRANSITION = {
  duration: 0.2,
  ease: EASE_OUT,
};

export const INSTANT_TRANSITION = {
  duration: 0,
};

export function getOrdinaryEntryProps(prefersReducedMotion, delay = 0) {
  if (prefersReducedMotion) {
    return {
      initial: false,
      animate: { opacity: 1, y: 0 },
      transition: INSTANT_TRANSITION,
    };
  }
  return {
    initial: { opacity: 0, y: 4 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.2, ease: EASE_OUT, delay },
  };
}

export function getViewportRevealProps(prefersReducedMotion, delay = 0) {
  if (prefersReducedMotion) {
    return {
      initial: false,
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.12 },
      transition: INSTANT_TRANSITION,
    };
  }
  return {
    initial: { opacity: 0, y: 4 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.22, ease: EASE_OUT, delay },
  };
}
