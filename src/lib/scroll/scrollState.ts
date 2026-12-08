/**
 * One mutable place for scroll data. GSAP, Lenis and the render loop share it
 * without causing React renders.
 */
export const scrollState = {
  /** 0 → 1 across the whole page */
  progress: 0,
  /** px per frame-ish, used for velocity-reactive effects */
  velocity: 0,
}
