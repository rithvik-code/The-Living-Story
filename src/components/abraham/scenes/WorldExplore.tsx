import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import {
  worldState,
  walkInput,
  openDiscovery,
  openPanel,
  setHover,
} from '../../../lib/abraham/abrahamStore'
import { worldAudio } from '../../../lib/audio/worldAudio'
import type { AbrahamWorld } from '../../../data/abraham'
import {
  MesopotamiaScene,
  CanaanScene,
  EgyptScene,
  WildernessScene,
  MamreScene,
  SalemScene,
  StarsScene,
  MoriahScene,
  type WorldProps,
} from './worlds'
import {
  WORLD_HEIGHT,
  WORLD_WATER,
  MESOPOTAMIA_MOODS,
  CANAAN_MOODS,
  EGYPT_MOODS,
  WILDERNESS_MOODS,
  MAMRE_MOODS,
  SALEM_MOODS,
  STARS_MOODS,
  MORIAH_MOODS,
} from '../world/terrain'

const EYE = 1.7
const WALK = 5.4
const RUN = 9.4

const CONFIG: Record<
  AbrahamWorld,
  {
    start: [number, number]
    liquid: number
    bounds: { x: number; zMin: number; zMax: number }
    mood: number
  }
> = {
  mesopotamia: { start: [0, 12], liquid: WORLD_WATER.mesopotamia, bounds: { x: 120, zMin: -120, zMax: 50 }, mood: 2 },
  canaan: { start: [0, 10], liquid: WORLD_WATER.canaan, bounds: { x: 120, zMin: -120, zMax: 50 }, mood: 0 },
  egypt: { start: [-6, 10], liquid: WORLD_WATER.egypt, bounds: { x: 120, zMin: -120, zMax: 50 }, mood: 1 },
  wilderness: { start: [0, 12], liquid: WORLD_WATER.wilderness, bounds: { x: 120, zMin: -120, zMax: 50 }, mood: 0 },
  mamre: { start: [0, 12], liquid: WORLD_WATER.mamre, bounds: { x: 120, zMin: -120, zMax: 50 }, mood: 2 },
  salem: { start: [0, 12], liquid: WORLD_WATER.salem, bounds: { x: 110, zMin: -110, zMax: 46 }, mood: 0 },
  stars: { start: [0, 12], liquid: WORLD_WATER.stars, bounds: { x: 110, zMin: -110, zMax: 46 }, mood: 0 },
  moriah: { start: [0, 12], liquid: WORLD_WATER.moriah, bounds: { x: 100, zMin: -100, zMax: 40 }, mood: 0 },
}

const MOODS = {
  mesopotamia: MESOPOTAMIA_MOODS,
  canaan: CANAAN_MOODS,
  egypt: EGYPT_MOODS,
  wilderness: WILDERNESS_MOODS,
  mamre: MAMRE_MOODS,
  salem: SALEM_MOODS,
  stars: STARS_MOODS,
  moriah: MORIAH_MOODS,
}

/**
 * First-person exploration of the active world. Drag to look, WASD or the
 * on-screen pad to walk. The camera stays on walkable ground.
 */
export function WorldExplore() {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera
  const gl = useThree((state) => state.gl)
  const world = worldState.exploreWorld
  const config = CONFIG[world] ?? CONFIG.mesopotamia
  const heightAt = WORLD_HEIGHT[world] ?? WORLD_HEIGHT.mesopotamia
  const liquid = WORLD_WATER[world] ?? -99

  const start = useMemo(() => {
    const x = config.start[0]
    const z = config.start[1]
    return new THREE.Vector3(x, heightAt(x, z) + EYE, z)
  }, [config, heightAt])

  const position = useRef(start.clone())
  const yaw = useRef(0)
  const pitch = useRef(-0.04)
  const keys = useRef<Set<string>>(new Set())
  const dragging = useRef(false)
  const last = useRef({ x: 0, y: 0 })

  useEffect(() => {
    camera.position.copy(start)
    camera.rotation.order = 'YXZ'
    camera.rotation.set(pitch.current, yaw.current, 0)
    camera.fov = 64
    camera.updateProjectionMatrix()

    const element = gl.domElement

    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      keys.current.add(key)
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        event.preventDefault()
      }
    }
    const onKeyUp = (event: KeyboardEvent) => keys.current.delete(event.key.toLowerCase())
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
    const forward =
      (keys.current.has('w') || keys.current.has('arrowup') ? 1 : 0) -
      (keys.current.has('s') || keys.current.has('arrowdown') ? 1 : 0) +
      walkInput.forward
    const side =
      (keys.current.has('d') || keys.current.has('arrowright') ? 1 : 0) -
      (keys.current.has('a') || keys.current.has('arrowleft') ? 1 : 0) +
      walkInput.right

    const length = Math.hypot(forward, side)
    if (length > 0.01) {
      const speed = (keys.current.has('shift') || walkInput.run ? RUN : WALK) * step
      const f = forward / Math.max(1, length)
      const s = side / Math.max(1, length)
      const sin = Math.sin(yaw.current)
      const cos = Math.cos(yaw.current)
      const nextX = position.current.x + (-sin * f + cos * s) * speed
      const nextZ = position.current.z + (-cos * f - sin * s) * speed
      const nextY = heightAt(nextX, nextZ)
      const inside = Math.abs(nextX) < config.bounds.x && nextZ > config.bounds.zMin && nextZ < config.bounds.zMax
      const dry = nextY > liquid + 0.4
      if (inside && dry) {
        position.current.x = nextX
        position.current.z = nextZ
      }
    }

    const ground = heightAt(position.current.x, position.current.z)
    position.current.y = THREE.MathUtils.damp(position.current.y, ground + EYE, 9, step)

    camera.position.copy(position.current)
    camera.rotation.set(pitch.current, yaw.current, 0)

    if (Math.abs(camera.fov - 64) > 0.1) {
      camera.fov = 64
      camera.updateProjectionMatrix()
    }
  })

  const shared: WorldProps = {
    mood: config.mood,
    interactive: true,
    onDiscover: (id) => {
      worldAudio.cue('select')
      openDiscovery(id)
    },
    onProfile: (id) => {
      worldAudio.cue('select')
      openPanel(id)
    },
    onHover: (id) => setHover(id),
  }

  /* Keep the palette in step with the chapter the visitor came from. */
  const mood = MOODS[world] ? Math.min(MOODS[world].length - 1, worldState.chapter) : config.mood

  return (
    <>
      {world === 'mesopotamia' ? <MesopotamiaScene {...shared} mood={Math.min(4, mood)} /> : null}
      {world === 'canaan' ? <CanaanScene {...shared} mood={Math.min(7, mood)} /> : null}
      {world === 'egypt' ? <EgyptScene {...shared} mood={Math.min(1, mood)} /> : null}
      {world === 'wilderness' ? <WildernessScene {...shared} mood={Math.min(2, mood)} /> : null}
      {world === 'mamre' ? <MamreScene {...shared} mood={Math.min(7, mood)} /> : null}
      {world === 'salem' ? <SalemScene {...shared} mood={Math.min(1, mood)} /> : null}
      {world === 'stars' ? <StarsScene {...shared} mood={Math.min(1, mood)} /> : null}
      {world === 'moriah' ? <MoriahScene {...shared} mood={Math.min(2, mood)} /> : null}
    </>
  )
}
