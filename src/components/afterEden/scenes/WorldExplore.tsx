import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import {
  worldState,
  walkInput,
  openDiscovery,
  openPanel,
  setHover,
} from '../../../lib/afterEden/afterEdenStore'
import { worldAudio } from '../../../lib/audio/worldAudio'
import type { WorldKey } from '../../../data/afterEden'
import { CainScene, LineageScene, NoahScene, BabelScene, InteriorScene, type SceneProps } from './worlds'
import { cainHeight, lineageHeight, noahHeight, babelHeight, CAIN_LEVEL, LINEAGE_LEVEL, NOAH_WATER } from '../world/terrain'

const EYE = 1.7
const WALK = 5.4
const RUN = 9.4

const CONFIG: Record<
  WorldKey,
  {
    heightAt: (x: number, z: number) => number
    start: [number, number]
    water: number
    bounds: { x: number; zMin: number; zMax: number }
  }
> = {
  cain: { heightAt: cainHeight, start: [0, 16], water: CAIN_LEVEL, bounds: { x: 128, zMin: -110, zMax: 70 } },
  lineage: { heightAt: lineageHeight, start: [0, 14], water: LINEAGE_LEVEL, bounds: { x: 150, zMin: -190, zMax: 60 } },
  noah: { heightAt: noahHeight, start: [0, 30], water: NOAH_WATER[3], bounds: { x: 150, zMin: -120, zMax: 60 } },
  babel: { heightAt: babelHeight, start: [0, 46], water: -30, bounds: { x: 130, zMin: -150, zMax: 70 } },
}

/**
 * First-person exploration of the active world. Drag to look, WASD or the
 * on-screen pad to walk. The camera stays on dry, walkable ground.
 */
export function WorldExplore() {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera
  const gl = useThree((state) => state.gl)
  const world = worldState.exploreWorld
  const interior = world === 'noah' && worldState.exploreInterior
  const config = interior
    ? { heightAt: () => 0, start: [0, 12] as [number, number], water: -99, bounds: { x: 7.5, zMin: -18, zMax: 18 } }
    : CONFIG[world] ?? CONFIG.cain
  const eye = interior ? 3.2 : EYE

  const start = useMemo(() => {
    const x = config.start[0]
    const z = config.start[1]
    return new THREE.Vector3(x, config.heightAt(x, z) + (worldState.exploreInterior ? 3.2 : EYE), z)
  }, [config])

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
  }, [camera, gl, start, eye])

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
      const nextY = config.heightAt(nextX, nextZ)
      const inside = Math.abs(nextX) < config.bounds.x && nextZ > config.bounds.zMin && nextZ < config.bounds.zMax
      const dry = nextY > config.water + 0.4
      if (inside && dry) {
        position.current.x = nextX
        position.current.z = nextZ
      }
    }

    const ground = config.heightAt(position.current.x, position.current.z)
    position.current.y = THREE.MathUtils.damp(position.current.y, ground + eye, 9, step)

    camera.position.copy(position.current)
    camera.rotation.set(pitch.current, yaw.current, 0)

    if (Math.abs(camera.fov - 64) > 0.1) {
      camera.fov = 64
      camera.updateProjectionMatrix()
    }
  })

  const shared: SceneProps = {
    mood: world === 'noah' ? 3 : 1,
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

  return (
    <>
      {world === 'cain' ? <CainScene {...shared} /> : null}
      {world === 'lineage' ? <LineageScene {...shared} /> : null}
      {world === 'noah' && !interior ? <NoahScene {...shared} /> : null}
      {interior ? <InteriorScene /> : null}
      {world === 'babel' ? <BabelScene {...shared} /> : null}
    </>
  )
}
