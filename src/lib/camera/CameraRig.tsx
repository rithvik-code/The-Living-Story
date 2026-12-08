import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { sampleShots, type SampledShot } from './shots'
import { scrollState } from '../scroll/scrollState'

interface CameraRigProps {
  reduced: boolean
  /** Pointer parallax strength, 0 disables mouse reaction. */
  parallax?: number
}

const OPENING = new THREE.Vector3(0, 1.5, 17.5)

/**
 * The cinematic camera rig.
 *
 * Layers, in order:
 *  1. Directed keyframes blended by scroll (pans, dollies, zooms).
 *  2. A slow opening dolly on first paint.
 *  3. Mouse-reactive parallax (damped, never snappy).
 *
 * All motion is damped so a cut between shots reads as a camera move.
 */
export function CameraRig({ reduced, parallax = 0.72 }: CameraRigProps) {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera
  const intro = useRef(reduced ? 1 : 0)
  const lookAt = useMemo(() => new THREE.Vector3(0, 2.45, 0), [])
  const sampled = useMemo<SampledShot>(
    () => ({ position: new THREE.Vector3(), target: new THREE.Vector3(), fov: 42 }),
    [],
  )
  const desired = useMemo(() => new THREE.Vector3(), [])
  const desiredTarget = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    if (reduced) {
      intro.current = 1
      return
    }
    const tween = gsap.to(intro, { current: 1, duration: 3.4, ease: 'power2.inOut', delay: 0.25 })
    return () => {
      tween.kill()
    }
  }, [reduced])

  useFrame((state, delta) => {
    const progress = reduced ? 0 : scrollState.progress
    sampleShots(progress, sampled)

    const easedIntro = 1 - Math.pow(1 - intro.current, 3)
    desired.copy(OPENING).lerp(sampled.position, easedIntro)

    if (!reduced) {
      const strength = parallax * (1 - progress * 0.35)
      desired.x += state.pointer.x * strength
      desired.y += state.pointer.y * strength * 0.5
      desiredTarget.copy(sampled.target)
      desiredTarget.x += state.pointer.x * 0.35
      desiredTarget.y += state.pointer.y * 0.22
    } else {
      desiredTarget.copy(sampled.target)
    }

    const lambda = 3.2
    const step = Math.min(delta, 0.05)

    camera.position.x = THREE.MathUtils.damp(camera.position.x, desired.x, lambda, step)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desired.y, lambda, step)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desired.z, lambda, step)

    lookAt.x = THREE.MathUtils.damp(lookAt.x, desiredTarget.x, lambda, step)
    lookAt.y = THREE.MathUtils.damp(lookAt.y, desiredTarget.y, lambda, step)
    lookAt.z = THREE.MathUtils.damp(lookAt.z, desiredTarget.z, lambda, step)
    camera.lookAt(lookAt)

    const nextFov = sampled.fov + (reduced ? 0 : Math.abs(state.pointer.x) * 0.4)
    if (Math.abs(camera.fov - nextFov) > 0.01) {
      camera.fov = THREE.MathUtils.damp(camera.fov, nextFov, lambda, step)
      camera.updateProjectionMatrix()
    }
  })

  return null
}
