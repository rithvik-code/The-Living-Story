import * as THREE from 'three'

export interface Shot {
  at: number
  position: [number, number, number]
  target: [number, number, number]
  fov: number
}

export interface SampleResult {
  position: THREE.Vector3
  target: THREE.Vector3
  fov: number
}

const smoothstep = (t: number) => t * t * (3 - 2 * t)

/** Blend a list of directed camera shots at a normalised progress. */
export function sampleShots(shots: Shot[], progress: number, out: SampleResult): SampleResult {
  const p = THREE.MathUtils.clamp(progress, 0, 1)
  let index = 0
  while (index < shots.length - 2 && p > shots[index + 1].at) index += 1

  const from = shots[index]
  const to = shots[index + 1] ?? from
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
