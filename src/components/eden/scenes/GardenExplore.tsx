import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { GardenWorld } from '../world/GardenWorld'
import { gardenHeight, WATER_LEVEL } from '../world/garden'
import { edenUI, exploreInput, openDiscovery, patchEden, setHover } from '../../../lib/eden/edenStore'
import { gardenAudio } from '../../../lib/audio/gardenAudio'

const START = new THREE.Vector3(0, gardenHeight(0, 20) + 1.7, 20)
const EYE = 1.7
const WALK = 5.2
const RUN = 9

/**
 * First-person exploration of the garden.
 * Drag to look, WASD (or the on-screen pad) to walk. The gate stays closed
 * at the water's edge, so nobody falls into the river by accident.
 */
export function GardenExplore() {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera
  const gl = useThree((state) => state.gl)

  const position = useRef(START.clone())
  const yaw = useRef(0)
  const pitch = useRef(-0.05)
  const keys = useRef<Set<string>>(new Set())
  const dragging = useRef(false)
  const last = useRef({ x: 0, y: 0 })
  const audioClock = useRef(0)

  const start = useMemo(() => START.clone(), [])

  useEffect(() => {
    camera.position.copy(start)
    camera.rotation.order = 'YXZ'
    camera.rotation.set(pitch.current, yaw.current, 0)
    camera.fov = 62
    camera.updateProjectionMatrix()

    const element = gl.domElement

    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      keys.current.add(key)
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        const state = edenUI.get()
        if (!state.reading && state.panel === 'none') event.preventDefault()
      }
    }
    const onKeyUp = (event: KeyboardEvent) => {
      keys.current.delete(event.key.toLowerCase())
    }
    const onBlur = () => keys.current.clear()

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return
      dragging.current = true
      last.current = { x: event.clientX, y: event.clientY }
      element.setPointerCapture?.(event.pointerId)
    }
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging.current) return
      const dx = event.clientX - last.current.x
      const dy = event.clientY - last.current.y
      last.current = { x: event.clientX, y: event.clientY }
      yaw.current -= dx * 0.0028
      pitch.current = THREE.MathUtils.clamp(pitch.current - dy * 0.0022, -1.1, 1.05)
    }
    const onPointerUp = (event: PointerEvent) => {
      dragging.current = false
      if (element.hasPointerCapture?.(event.pointerId)) element.releasePointerCapture(event.pointerId)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)
    element.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
      element.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
    }
  }, [camera, gl, start])

  useFrame((_state, delta) => {
    const step = Math.min(delta, 0.05)
    const ui = edenUI.get()
    const frozen = ui.panel !== 'none' || ui.reading || ui.tutorial

    const forwardInput =
      (keys.current.has('w') || keys.current.has('arrowup') ? 1 : 0) -
      (keys.current.has('s') || keys.current.has('arrowdown') ? 1 : 0) +
      (frozen ? 0 : exploreInput.forward)
    const sideInput =
      (keys.current.has('d') || keys.current.has('arrowright') ? 1 : 0) -
      (keys.current.has('a') || keys.current.has('arrowleft') ? 1 : 0) +
      (frozen ? 0 : exploreInput.right)

    const length = Math.hypot(forwardInput, sideInput)
    if (length > 0.01 && !frozen) {
      const speed = (keys.current.has('shift') || exploreInput.run ? RUN : WALK) * step
      const forward = forwardInput / Math.max(1, length)
      const side = sideInput / Math.max(1, length)
      const sin = Math.sin(yaw.current)
      const cos = Math.cos(yaw.current)

      const nextX = position.current.x + (-sin * forward + cos * side) * speed
      const nextZ = position.current.z + (-cos * forward - sin * side) * speed
      const nextY = gardenHeight(nextX, nextZ)

      const inside = Math.abs(nextX) < 96 && nextZ > -96 && nextZ < 58
      const dry = nextY > WATER_LEVEL + 0.35
      const climb = Math.abs(nextY - gardenHeight(position.current.x, position.current.z)) < 1.8

      if (inside && dry && climb) {
        position.current.x = nextX
        position.current.z = nextZ
      }
    }

    const ground = gardenHeight(position.current.x, position.current.z)
    position.current.y = THREE.MathUtils.damp(position.current.y, ground + EYE, 9, step)

    camera.position.copy(position.current)
    camera.rotation.set(pitch.current, yaw.current, 0)

    if (Math.abs(camera.fov - 62) > 0.1) {
      camera.fov = 62
      camera.updateProjectionMatrix()
    }

    audioClock.current += step
    if (audioClock.current > 0.35) {
      audioClock.current = 0
      gardenAudio.setListener(position.current.x, position.current.z)
    }
  })

  return (
    <GardenWorld
      mood={3}
      interactive
      onDiscover={(id) => {
        gardenAudio.cue('select')
        openDiscovery(id)
      }}
      onProfile={(who) => {
        gardenAudio.cue('select')
        patchEden({ panel: who })
      }}
      onHover={(id) => setHover(id)}
    />
  )
}
