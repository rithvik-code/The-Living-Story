import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { makeNoise } from '../../creation/shared/noise'
import { Glow } from '../../creation/shared/Glow'

export interface Placement {
  p: [number, number, number]
  s?: number | [number, number, number]
  rot?: number
  color?: string
}

/**
 * One instanced mesh from a list of placements. Used for grass, rocks,
 * houses, bricks, scaffolding and the small figures of a crowd: one draw
 * call per kind, which is what keeps an integrated GPU happy.
 */
export function Instanced({
  geometry,
  material,
  placements,
  tint,
}: {
  geometry: THREE.BufferGeometry
  material: THREE.Material
  placements: Placement[]
  tint?: string
}) {
  const mesh = useRef<THREE.InstancedMesh>(null)

  useEffect(() => {
    if (!mesh.current) return
    const matrix = new THREE.Matrix4()
    const quaternion = new THREE.Quaternion()
    const position = new THREE.Vector3()
    const scale = new THREE.Vector3()
    const color = new THREE.Color()
    const base = tint ? new THREE.Color(tint) : null

    placements.forEach((item, index) => {
      position.set(...item.p)
      quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), item.rot ?? 0)
      if (typeof item.s === 'number' || item.s === undefined) scale.setScalar(item.s ?? 1)
      else scale.set(...item.s)
      matrix.compose(position, quaternion, scale)
      mesh.current!.setMatrixAt(index, matrix)
      if (base) {
        mesh.current!.setColorAt(index, color.set(item.color ?? '#ffffff').multiply(base))
      } else if (item.color) {
        mesh.current!.setColorAt(index, color.set(item.color))
      }
    })

    mesh.current.instanceMatrix.needsUpdate = true
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true
  }, [placements, tint])

  return (
    <instancedMesh ref={mesh} args={[geometry, material, Math.max(1, placements.length)]} frustumCulled={false} />
  )
}

/* ---------- grass and scrub ---------- */

export function DryGrass({
  heightAt,
  count = 700,
  spread = 260,
  seed = 41,
  color = '#8d8447',
  height = 0.9,
  avoid,
  center = [0, 0] as [number, number],
}: {
  heightAt: (x: number, z: number) => number
  count?: number
  spread?: number
  seed?: number
  color?: string
  height?: number
  avoid?: (x: number, z: number) => boolean
  center?: [number, number]
}) {
  const geometry = useMemo(() => {
    const plane = new THREE.PlaneGeometry(0.5, height)
    plane.translate(0, height / 2, 0)
    return plane
  }, [height])

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 1,
        side: THREE.DoubleSide,
        flatShading: true,
      }),
    [color],
  )

  const placements = useMemo(() => {
    const random = makeNoise(seed)
    const list: Placement[] = []
    for (let i = 0; i < count; i += 1) {
      const x = center[0] + (random(i * 0.31, 4.2) - 0.5) * spread
      const z = center[1] + (random(2.7, i * 0.19) - 0.5) * spread
      if (avoid && avoid(x, z)) continue
      const y = heightAt(x, z)
      list.push({
        p: [x, y, z],
        s: 0.55 + random(i * 0.7, 1.3) * 0.9,
        rot: random(i * 1.7, 6.2) * Math.PI * 2,
        color: random(i * 2.1, 3.1) > 0.55 ? '#a89a5c' : '#7f7a44',
      })
    }
    return list
  }, [count, spread, heightAt, seed, avoid, center])

  return <Instanced geometry={geometry} material={material} placements={placements} tint={color} />
}

/* ---------- rocks ---------- */

export function Rocks({
  heightAt,
  count = 34,
  spread = 180,
  seed = 77,
  scale = 1,
  color = '#77705c',
  center = [0, 0] as [number, number],
  avoid,
}: {
  heightAt: (x: number, z: number) => number
  count?: number
  spread?: number
  seed?: number
  scale?: number
  color?: string
  center?: [number, number]
  avoid?: (x: number, z: number) => boolean
}) {
  const geometry = useMemo(() => {
    const geo = new THREE.DodecahedronGeometry(1, 0)
    geo.scale(1.3, 0.8, 1.1)
    return geo
  }, [])
  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ color, roughness: 1, flatShading: true }),
    [color],
  )
  const placements = useMemo(() => {
    const random = makeNoise(seed)
    const list: Placement[] = []
    for (let i = 0; i < count; i += 1) {
      const x = center[0] + (random(i * 0.53, 7.1) - 0.5) * spread
      const z = center[1] + (random(3.9, i * 0.27) - 0.5) * spread
      if (avoid && avoid(x, z)) continue
      list.push({
        p: [x, heightAt(x, z) + 0.1, z],
        s: scale * (0.5 + random(i * 1.1, 2.3) * 1.6),
        rot: random(i * 0.9, 4.4) * Math.PI * 2,
      })
    }
    return list
  }, [count, spread, seed, scale, heightAt, center, avoid])

  return <Instanced geometry={geometry} material={material} placements={placements} />
}

/* ---------- a settlement of mud-brick houses ---------- */

export function Settlement({
  count = 9,
  center,
  heightAt,
  materials,
  radius = 16,
  seed = 5,
}: {
  count?: number
  center: [number, number]
  heightAt: (x: number, z: number) => number
  materials: { wall: THREE.Material; roof: THREE.Material }
  radius?: number
  seed?: number
}) {
  const walls = useMemo(() => {
    const geo = new THREE.BoxGeometry(1, 1, 1)
    geo.translate(0, 0.5, 0)
    return geo
  }, [])
  const roofs = useMemo(() => {
    const geo = new THREE.ConeGeometry(0.82, 0.5, 4)
    geo.rotateY(Math.PI / 4)
    geo.translate(0, 1.25, 0)
    return geo
  }, [])

  const placements = useMemo(() => {
    const random = makeNoise(seed)
    const list: Placement[] = []
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + random(i * 1.3, 2.2) * 0.6
      const r = radius * (0.5 + random(i * 0.7, 5.1) * 0.6)
      const x = center[0] + Math.cos(angle) * r
      const z = center[1] + Math.sin(angle) * r
      const w = 3 + random(i * 0.4, 8.2) * 2.6
      const h = 1.9 + random(i * 0.8, 3.3) * 1.5
      list.push({
        p: [x, heightAt(x, z), z],
        s: [w, h, w * (0.8 + random(i * 0.2, 1.4) * 0.4)],
        rot: angle + 0.2,
      })
    }
    return list
  }, [count, center, radius, heightAt, seed])

  return (
    <group>
      <Instanced geometry={walls} material={materials.wall} placements={placements} />
      <Instanced geometry={roofs} material={materials.roof} placements={placements} />
    </group>
  )
}

/* ---------- a small standing stone / monolith ---------- */

export function Monolith({
  position,
  height = 3.2,
  color = '#7f7764',
  glow,
  glowColor = '#ffe3b0',
  highlight = false,
}: {
  position: [number, number, number]
  height?: number
  color?: string
  glow?: boolean
  glowColor?: string
  highlight?: boolean
}) {
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <boxGeometry args={[0.9, height, 0.6]} />
        <meshStandardMaterial color={color} roughness={1} flatShading />
      </mesh>
      <mesh position={[0, height * 0.62, 0]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[1.02, height * 0.24, 0.7]} />
        <meshStandardMaterial color={highlight ? '#c9b78d' : color} roughness={1} flatShading />
      </mesh>
      {glow ? (
        <>
          <Glow position={[0, height + 0.8, 0]} scale={highlight ? 8 : 4} color={glowColor} opacity={highlight ? 0.6 : 0.35} />
          <pointLight
            position={[0, height + 0.6, 0]}
            color={glowColor}
            intensity={highlight ? 26 : 8}
            distance={highlight ? 22 : 10}
            decay={2}
          />
        </>
      ) : null}
    </group>
  )
}

/* ---------- a discovery ring in the earth ---------- */

export function Marker({
  position,
  onPick,
  onHover,
  color = '#ffe6b0',
}: {
  position: [number, number, number]
  onPick: () => void
  onHover?: (over: boolean) => void
  color?: string
}) {
  const ring = useRef<THREE.Mesh>(null)

  useEffect(() => {
    let frame = 0
    const start = performance.now()
    const tick = () => {
      if (ring.current) {
        const t = (performance.now() - start) / 1000
        ring.current.scale.setScalar(1 + Math.sin(t * 1.4) * 0.08)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <group
      position={position}
      onClick={(event) => {
        event.stopPropagation()
        onPick()
      }}
      onPointerOver={
        onHover
          ? (event) => {
              event.stopPropagation()
              onHover(true)
            }
          : undefined
      }
      onPointerOut={onHover ? () => onHover(false) : undefined}
    >
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.46, 0.54, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.72} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.12, 16]} />
        <meshBasicMaterial color="#fff6dd" transparent opacity={0.85} depthWrite={false} />
      </mesh>
      <Glow position={[0, 0.5, 0]} scale={2.2} color={color} opacity={0.42} />
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.8, 5]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </mesh>
    </group>
  )
}
