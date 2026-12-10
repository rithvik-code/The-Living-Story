import { useMemo } from 'react'
import * as THREE from 'three'
import { Figure } from '../../eden/world/Figures'
import { Glow } from '../../creation/shared/Glow'
import { makeNoise } from '../../creation/shared/noise'
import { setHover } from '../../../lib/jacob/jacobStore'
import type { JacobProfileId } from '../../../data/jacobPeople'
import { Marker, Instanced, type Placement } from '../../afterEden/world/common'

/**
 * The shared pieces of Genesis 25–36. Architecture, wells, fields and the
 * shell are the same objects used in Part 05; the people and the hotspots are
 * typed to this chapter's cast.
 */
export {
  WorldShell,
  Tent,
  Altar,
  Well,
  Town,
  Field,
  Palm,
  Camel,
  House,
  Column,
} from '../../abraham/world/parts'

export interface JacobWorldProps {
  mood: number
  interactive?: boolean
  onDiscover?: (id: string) => void
  onProfile?: (id: JacobProfileId) => void
  onHover?: (id: string | null) => void
}

/**
 * A well with a stone ring, timber frame, windlass and bucket. The shared
 * Part 05 well reads as an empty frame at a distance; this one carries enough
 * detail to stay legible from the walking eye line.
 */
export function JacobWell({
  position,
  accent = '#ffe6b0',
  rotation = 0,
}: {
  position: [number, number, number]
  accent?: string
  rotation?: number
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.32, 1.44, 0.84, 14]} />
        <meshStandardMaterial color="#8f8570" roughness={1} flatShading />
      </mesh>
      <mesh position={[0, 0.86, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.08, 18]} />
        <meshStandardMaterial color="#2b3a3e" roughness={0.35} metalness={0.15} />
      </mesh>
      {[-1, 1].map((x) => (
        <mesh key={x} position={[x * 1.52, 1.5, 0]} rotation={[0, 0, -x * 0.05]} castShadow>
          <cylinderGeometry args={[0.12, 0.16, 3, 6]} />
          <meshStandardMaterial color="#7d6446" roughness={1} flatShading />
        </mesh>
      ))}
      <mesh position={[0, 2.94, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 3.24, 6]} />
        <meshStandardMaterial color="#7d6446" roughness={1} flatShading />
      </mesh>
      <mesh position={[0, 2.56, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 1.0, 8]} />
        <meshStandardMaterial color="#6a563e" roughness={1} flatShading />
      </mesh>
      <mesh position={[0, 1.75, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 1.6, 4]} />
        <meshStandardMaterial color="#c9b48a" roughness={1} />
      </mesh>
      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.19, 0.15, 0.34, 8]} />
        <meshStandardMaterial color="#7a5f3e" roughness={1} flatShading />
      </mesh>
      <Glow position={[0, 1.35, 0]} scale={2.2} color={accent} opacity={0.18} />
    </group>
  )
}

/**
 * Pale dry grass. The shared Part 05 grass multiplies two olive tints into a
 * near-black card; here the instance colours are already straw-pale, so the
 * clumps read as stubble instead of dark rectangles.
 */
export function JacobGrass({
  heightAt,
  count = 500,
  spread = 290,
  seed = 41,
  height = 0.5,
  color = '#ffffff',
  night = false,
  avoid,
  center = [0, 0] as [number, number],
}: {
  heightAt: (x: number, z: number) => number
  count?: number
  spread?: number
  seed?: number
  height?: number
  color?: string
  night?: boolean
  avoid?: (x: number, z: number) => boolean
  center?: [number, number]
}) {
  const geometry = useMemo(() => {
    const plane = new THREE.PlaneGeometry(0.5, height)
    plane.translate(0, height / 2, 0)
    return plane
  }, [height])

  const material = useMemo(() => {
    const base = new THREE.Color(color)
    if (night) base.multiplyScalar(0.22)
    return new THREE.MeshBasicMaterial({
      color: base,
      side: THREE.DoubleSide,
    })
  }, [color, night])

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
        color: random(i * 2.1, 3.1) > 0.55 ? '#c9b87c' : '#a89a60',
      })
    }
    return list
  }, [count, spread, heightAt, seed, avoid, center])

  return <Instanced geometry={geometry} material={material} placements={placements} />
}

/** A person in the world: a symbolic figure, never a portrait. */
export function Person({
  position,
  profile,
  interactive,
  onProfile,
  onHover,
  skin = '#b98a63',
  cloth = '#cdb894',
  hair = '#2c2019',
  facing = 0,
  scale = 1,
  children,
}: {
  position: [number, number, number]
  profile: JacobProfileId
  interactive?: boolean
  onProfile?: (id: JacobProfileId) => void
  onHover?: (id: string | null) => void
  skin?: string
  cloth?: string
  hair?: string
  facing?: number
  scale?: number
  children?: React.ReactNode
}) {
  return (
    <group
      position={position}
      onClick={
        interactive
          ? (event) => {
              event.stopPropagation()
              onProfile?.(profile)
            }
          : undefined
      }
      onPointerOver={
        interactive
          ? (event) => {
              event.stopPropagation()
              setHover(profile)
              onHover?.(profile)
            }
          : undefined
      }
      onPointerOut={interactive ? () => setHover(null) : undefined}
    >
      <Figure position={[0, 0, 0]} skin={skin} cloth={cloth} hair={hair} facing={facing} scale={scale} />
      {children}
    </group>
  )
}

/** A discovery ring, wired to this chapter's store. */
export function Spot({
  position,
  id,
  onDiscover,
  onHover,
}: {
  position: [number, number, number]
  id: string
  onDiscover?: (id: string) => void
  onHover?: (id: string | null) => void
}) {
  return (
    <Marker
      position={position}
      onPick={() => onDiscover?.(id)}
      onHover={(over) => {
        const value = over ? id : null
        setHover(value)
        onHover?.(value)
      }}
    />
  )
}

/** A small flock: the household's wealth, read at a glance. */
export function Flock({
  center,
  heightAt,
  count = 10,
  spread = 8,
  seed = 71,
  color = '#e2dccb',
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  count?: number
  spread?: number
  seed?: number
  color?: string
}) {
  const sheep = useMemo(() => {
    const random = makeNoise(seed)
    return Array.from({ length: count }, (_, i) => {
      const angle = random(i * 1.1, 2.3) * Math.PI * 2
      const r = spread * (0.2 + random(i * 0.7, 5.4) * 0.8)
      const x = center[0] + Math.cos(angle) * r
      const z = center[1] + Math.sin(angle) * r
      return { p: [x, heightAt(x, z), z] as [number, number, number], rot: angle, s: 0.7 + random(i * 1.7, 3.1) * 0.3 }
    })
  }, [center, count, heightAt, seed, spread])

  return (
    <group>
      {sheep.map((item, i) => (
        <group key={i} position={item.p} rotation={[0, item.rot, 0]} scale={item.s}>
          <mesh position={[0, 0.5, 0]}>
            <capsuleGeometry args={[0.32, 0.46, 4, 8]} />
            <meshStandardMaterial color={color} roughness={1} flatShading />
          </mesh>
          <mesh position={[0.4, 0.6, 0]}>
            <sphereGeometry args={[0.15, 8, 6]} />
            <meshStandardMaterial color="#3a3227" roughness={1} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/** A heap of stones: a boundary, a witness, a memorial. */
export function StoneHeap({
  position,
  count = 14,
  radius = 1.6,
  height = 1.4,
  seed = 91,
  accent = '#ffe6b4',
  glow = false,
}: {
  position: [number, number, number]
  count?: number
  radius?: number
  height?: number
  seed?: number
  accent?: string
  glow?: boolean
}) {
  const stones = useMemo(() => {
    const random = makeNoise(seed)
    return Array.from({ length: count }, (_, i) => {
      const angle = random(i * 0.9, 1.7) * Math.PI * 2
      const r = radius * random(i * 1.3, 4.4)
      const y = (i / count) * height
      return {
        p: [Math.cos(angle) * r, y + 0.2, Math.sin(angle) * r] as [number, number, number],
        s: 0.28 + random(i * 0.6, 2.9) * 0.26,
        rot: random(i * 1.9, 6.2) * Math.PI,
      }
    })
  }, [count, height, radius, seed])

  return (
    <group position={position}>
      {stones.map((stone, i) => (
        <mesh key={i} position={stone.p} rotation={[stone.rot * 0.2, stone.rot, 0]} scale={stone.s} castShadow>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#8b8370" roughness={1} flatShading />
        </mesh>
      ))}
      {glow ? (
        <>
          <Glow position={[0, height + 1.2, 0]} scale={5} color={accent} opacity={0.32} />
          <pointLight position={[0, height + 0.8, 0]} color={accent} intensity={8} distance={12} decay={2} />
        </>
      ) : null}
    </group>
  )
}

/** A standing stone, anointed: the memorial at Bethel. */
export function StandingStone({
  position,
  height = 2.4,
  accent = '#ffe6b4',
  glow = true,
}: {
  position: [number, number, number]
  height?: number
  accent?: string
  glow?: boolean
}) {
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.52, height, 6]} />
        <meshStandardMaterial color="#9a917c" roughness={1} flatShading />
      </mesh>
      <mesh position={[0, height + 0.08, 0]} rotation={[0.1, 0.4, 0.06]}>
        <dodecahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial color="#a89e88" roughness={1} flatShading />
      </mesh>
      {glow ? (
        <>
          <Glow position={[0, height + 0.6, 0]} scale={4} color={accent} opacity={0.28} />
          <pointLight position={[0, height + 0.4, 0]} color={accent} intensity={6} distance={10} decay={2} />
        </>
      ) : null}
    </group>
  )
}

/** A tent camp: several tents, a fire and a few animals. */
export function Camp({
  center,
  heightAt,
  tents = 3,
  spread = 9,
  seed = 113,
  cloth = '#8a7a5e',
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  tents?: number
  spread?: number
  seed?: number
  cloth?: string
}) {
  const spots = useMemo(() => {
    const random = makeNoise(seed)
    return Array.from({ length: tents }, (_, i) => {
      const angle = (i / tents) * Math.PI * 2 + random(i * 1.4, 2.6) * 0.6
      const r = spread * (0.4 + random(i * 0.8, 4.1) * 0.6)
      const x = center[0] + Math.cos(angle) * r
      const z = center[1] + Math.sin(angle) * r
      return { p: [x, heightAt(x, z), z] as [number, number, number], rot: angle, s: 0.8 + random(i * 1.2, 5.7) * 0.3 }
    })
  }, [center, heightAt, seed, spread, tents])

  return (
    <group>
      {spots.map((spot, i) => (
        <group key={i} position={spot.p} rotation={[0, spot.rot, 0]} scale={spot.s}>
          <mesh position={[0, 1.5, 0]} rotation={[0, 0.2, 0]}>
            <coneGeometry args={[2.6, 2.6, 4]} />
            <meshStandardMaterial color={cloth} roughness={1} flatShading side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.72, 1.02]} rotation={[0.22, 0, 0]}>
            <planeGeometry args={[1.05, 1.5]} />
            <meshStandardMaterial color="#4a3f30" roughness={1} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
