import * as THREE from 'three'

/**
 * A "shot" is one directed camera setup. The rig samples and blends these
 * with scroll progress, so scrolling feels like a cut sequence, not a slider.
 */
export interface CameraShot {
  at: number
  position: [number, number, number]
  target: [number, number, number]
  fov: number
}

export const ACT_SHOTS: CameraShot[] = [
  // I. The threshold — a wide, reverent approach.
  { at: 0, position: [0.15, 1.75, 9.8], target: [0, 2.45, 0], fov: 42 },
  // II. The world before the word — slow push-in from the right.
  { at: 0.36, position: [2.95, 2.05, 7.05], target: [0.3, 2.55, -0.7], fov: 38 },
  // III. The monoliths — low, wide dolly to the left.
  { at: 0.68, position: [-3.15, 1.4, 6.4], target: [-0.5, 1.95, -1.3], fov: 35 },
  // IV. The invitation — a slow pull back into the light.
  { at: 1, position: [0.1, 2.15, 11.6], target: [0, 3.05, -0.4], fov: 44 },
]

const smoothstep = (t: number) => t * t * (3 - 2 * t)

export interface SampledShot {
  position: THREE.Vector3
  target: THREE.Vector3
  fov: number
}

const scratch: SampledShot = {
  position: new THREE.Vector3(),
  target: new THREE.Vector3(),
  fov: 42,
}

/** Blend the shot list at a normalised progress value. */
export function sampleShots(progress: number, out: SampledShot = scratch): SampledShot {
  const p = THREE.MathUtils.clamp(progress, 0, 1)
  let index = 0
  while (index < ACT_SHOTS.length - 2 && p > ACT_SHOTS[index + 1].at) index += 1

  const from = ACT_SHOTS[index]
  const to = ACT_SHOTS[index + 1]
  const span = Math.max(to.at - from.at, 0.0001)
  const t = smoothstep(THREE.MathUtils.clamp((p - from.at) / span, 0, 1))

  out.position.set(
    THREE.MathUtils.lerp(from.position[0], to.position[0], t),
    THREE.MathUtils.lerp(from.position[1], to.position[1], t),
    THREE.MathUtils.lerp(from.position[2], to.position[2], t),
  )
  out.target.set(
    THREE.MathUtils.lerp(from.target[0], to.target[0], t),
    THREE.MathUtils.lerp(from.target[1], to.target[1], t),
    THREE.MathUtils.lerp(from.target[2], to.target[2], t),
  )
  out.fov = THREE.MathUtils.lerp(from.fov, to.fov, t)
  return out
}
