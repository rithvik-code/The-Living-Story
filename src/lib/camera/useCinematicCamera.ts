import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sampleShots, type Shot, type SampleResult } from './sample'
import { worldState } from '../creation/uiStore'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface Options {
  parallax?: number
  /** Gentle idle float, in world units. */
  drift?: number
  /** Override the progress source. */
  progress?: () => number
  /** Skip the damped settle on the first frame. */
  snap?: boolean
}

/**
 * Cinematic camera utility shared by every Creation scene.
 *
 * The scene supplies directed shots; this hook blends them with the day's
 * scroll progress, adds a slow drift, and reacts to the cursor with a damped
 * parallax. Reduced motion holds a calm, fixed frame.
 */
export function useCinematicCamera(shots: Shot[], options: Options = {}) {
  const { parallax = 0.4, drift = 0.06, progress, snap = true } = options
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera
  const reduced = useReducedMotion()
  const look = useMemo(() => new THREE.Vector3(0, 0, 0), [])
  const sampled = useMemo<SampleResult>(
    () => ({ position: new THREE.Vector3(), target: new THREE.Vector3(), fov: 50 }),
    [],
  )
  const desired = useMemo(() => new THREE.Vector3(), [])
  const target = useMemo(() => new THREE.Vector3(), [])
  const first = useRef(true)

  const read = useMemo(() => progress ?? (() => worldState.local), [progress])

  // Place the camera on mount so the very first rendered frame is correctly
  // framed, even before the loop runs.
  useEffect(() => {
    const p = reduced ? 0.42 : THREE.MathUtils.clamp(read(), 0, 1)
    sampleShots(shots, p, sampled)
    camera.position.copy(sampled.position)
    camera.fov = sampled.fov
    camera.updateProjectionMatrix()
    camera.lookAt(sampled.target)
    look.copy(sampled.target)
    first.current = true
  }, [camera, look, read, reduced, sampled, shots])

  useEffect(() => {
    first.current = true
  }, [shots])

  useFrame((state, delta) => {
    const p = reduced ? 0.42 : THREE.MathUtils.clamp(read(), 0, 1)
    sampleShots(shots, p, sampled)

    desired.copy(sampled.position)
    target.copy(sampled.target)

    if (!reduced) {
      const time = state.clock.elapsedTime
      desired.x += Math.sin(time * 0.19) * drift + state.pointer.x * parallax
      desired.y += Math.cos(time * 0.15) * drift * 0.6 + state.pointer.y * parallax * 0.5
      target.x += state.pointer.x * parallax * 0.6
      target.y += state.pointer.y * parallax * 0.35
    }

    if (first.current && snap) {
      camera.position.copy(desired)
      look.copy(target)
      camera.fov = sampled.fov
      camera.updateProjectionMatrix()
      first.current = false
    }

    const step = Math.min(delta, 0.05)
    const lambda = 2.6
    camera.position.x = THREE.MathUtils.damp(camera.position.x, desired.x, lambda, step)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desired.y, lambda, step)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desired.z, lambda, step)

    look.x = THREE.MathUtils.damp(look.x, target.x, lambda, step)
    look.y = THREE.MathUtils.damp(look.y, target.y, lambda, step)
    look.z = THREE.MathUtils.damp(look.z, target.z, lambda, step)

    camera.lookAt(look)

    if (Math.abs(camera.fov - sampled.fov) > 0.02) {
      camera.fov = THREE.MathUtils.damp(camera.fov, sampled.fov, lambda, step)
      camera.updateProjectionMatrix()
    }
  })
}
