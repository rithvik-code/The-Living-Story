import { useMemo } from 'react'
import * as THREE from 'three'
import { Figure } from '../../eden/world/Figures'
import { Glow } from '../../creation/shared/Glow'
import { makeNoise } from '../../creation/shared/noise'
import { setHover } from '../../../lib/joseph/josephStore'
import type { JosephProfileId } from '../../../data/josephPeople'
import { Marker, Instanced, type Placement } from '../../afterEden/world/common'

/**
 * The shared pieces of Genesis 37–50. Architecture, wells, fields and the
 * shell come from the earlier parts; the people and hotspots are typed to
 * this story's cast.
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

export {
  JacobGrass as JosephGrass,
  JacobWell as JosephWell,
  Flock,
  Camp,
  StoneHeap,
  StandingStone,
} from '../../jacob/world/parts'

export interface JosephWorldProps {
  mood: number
  interactive?: boolean
  onDiscover?: (id: string) => void
  onProfile?: (id: JosephProfileId) => void
  onHover?: (id: string | null) => void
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
  profile: JosephProfileId
  interactive?: boolean
  onProfile?: (id: JosephProfileId) => void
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

/** A discovery ring, wired to this story's store. */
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

/** The coat: a coloured mantle on a frame, a sign before it is an object. */
export function Coat({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const bands = ['#8a4a3c', '#c9a24e', '#4e6a72', '#7a4a66', '#b8843e', '#5c6a44']
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.5, 0]} rotation={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.62, 1.9, 6, 1, true]} />
        <meshStandardMaterial color="#a8763e" roughness={0.95} side={THREE.DoubleSide} flatShading />
      </mesh>
      {bands.map((color, i) => (
        <mesh key={color} position={[0, 0.72 + i * 0.28, 0.01]} rotation={[0, (i * Math.PI) / 7, 0]}>
          <cylinderGeometry args={[0.54 - i * 0.035, 0.6 - i * 0.035, 0.16, 6, 1, true]} />
          <meshStandardMaterial color={color} roughness={0.9} side={THREE.DoubleSide} flatShading />
        </mesh>
      ))}
      <mesh position={[0, 2.5, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 2.1, 5]} />
        <meshStandardMaterial color="#5a4630" roughness={1} />
      </mesh>
      <Glow position={[0, 1.9, 0]} scale={3.4} color="#ffe2a8" opacity={0.22} />
    </group>
  )
}

/** A standing sheaf, used in the dream of the sheaves. */
export function Sheaf({
  position,
  height = 2.2,
  lean = 0,
  glow = false,
}: {
  position: [number, number, number]
  height?: number
  lean?: number
  glow?: boolean
}) {
  return (
    <group position={position} rotation={[0, 0, lean]}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.34, height, 6]} />
        <meshStandardMaterial color="#c9a24e" roughness={1} flatShading />
      </mesh>
      {Array.from({ length: 9 }).map((_, i) => {
        const angle = (i / 9) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.28, height * 0.72 + (i % 3) * 0.14, Math.sin(angle) * 0.28]}
            rotation={[Math.sin(angle) * 0.3, angle, Math.cos(angle) * 0.3]}
          >
            <coneGeometry args={[0.09, 0.66, 4]} />
            <meshStandardMaterial color={i % 2 ? '#d8b25e' : '#b8923e'} roughness={1} flatShading />
          </mesh>
        )
      })}
      {glow ? <Glow position={[0, height + 0.6, 0]} scale={3} color="#ffe6b4" opacity={0.3} /> : null}
    </group>
  )
}

/** The pit at Dothan: a stone mouth and darkness below, never a grave. */
export function Pit({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.1, 20]} />
        <meshStandardMaterial color="#171a16" roughness={1} />
      </mesh>
      {Array.from({ length: 11 }).map((_, i) => {
        const angle = (i / 11) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 2.15, 0.28, Math.sin(angle) * 2.15]}
            rotation={[0.2, angle, 0.1]}
            scale={0.7 + (i % 3) * 0.12}
            castShadow
          >
            <dodecahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial color="#8a8270" roughness={1} flatShading />
          </mesh>
        )
      })}
      <mesh position={[0, -1.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.9, 18]} />
        <meshBasicMaterial color="#0a0c0c" />
      </mesh>
    </group>
  )
}

/** A grain silo: a domed clay store, the shape of Egypt's plenty. */
export function Granary({
  position,
  height = 5.4,
  width = 3.2,
  color = '#b09464',
  glow = false,
}: {
  position: [number, number, number]
  height?: number
  width?: number
  color?: string
  glow?: boolean
}) {
  return (
    <group position={position}>
      <mesh position={[0, height * 0.42, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[width * 0.42, width * 0.5, height * 0.84, 14]} />
        <meshStandardMaterial color={color} roughness={1} flatShading />
      </mesh>
      <mesh position={[0, height * 0.88, 0]} castShadow>
        <sphereGeometry args={[width * 0.42, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={color} roughness={1} flatShading />
      </mesh>
      <mesh position={[0, height * 0.3, width * 0.46]} rotation={[0.06, 0, 0]}>
        <planeGeometry args={[0.82, 1.4]} />
        <meshStandardMaterial color="#4a3c2a" roughness={1} side={THREE.DoubleSide} />
      </mesh>
      {glow ? <Glow position={[0, height + 0.8, 0]} scale={4} color="#ffe6a8" opacity={0.24} /> : null}
    </group>
  )
}

/** A low prison wall with a barred opening. */
export function PrisonBlock({
  position,
  width = 10,
  height = 3.6,
  depth = 7,
  rotation = 0,
  color = '#6a6252',
}: {
  position: [number, number, number]
  width?: number
  height?: number
  depth?: number
  rotation?: number
  color?: string
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={color} roughness={1} flatShading />
      </mesh>
      <mesh position={[0, height * 0.52, depth / 2 + 0.02]}>
        <planeGeometry args={[1.5, 1.7]} />
        <meshStandardMaterial color="#14181a" roughness={1} />
      </mesh>
      {[-0.5, 0, 0.5].map((x) => (
        <mesh key={x} position={[x, height * 0.52, depth / 2 + 0.06]}>
          <boxGeometry args={[0.06, 1.7, 0.06]} />
          <meshStandardMaterial color="#8a8270" roughness={0.8} metalness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

/** A palace hall: columns, a dais and a woven canopy. */
export function PalaceHall({
  position,
  accent = '#ffe0a0',
  width = 16,
  depth = 18,
}: {
  position: [number, number, number]
  accent?: string
  width?: number
  depth?: number
}) {
  const columns = useMemo(() => {
    const list: Array<[number, number]> = []
    for (let i = -1; i <= 1; i += 1) {
      list.push([i * 5, -depth / 2], [i * 5, depth / 2])
    }
    return list
  }, [depth])

  return (
    <group position={position}>
      <mesh position={[0, 0.18, 0]} receiveShadow>
        <boxGeometry args={[width, 0.36, depth]} />
        <meshStandardMaterial color="#d8c8a4" roughness={0.9} flatShading />
      </mesh>
      {columns.map(([x, z], i) => (
        <group key={i} position={[x, 0.36, z]}>
          <mesh position={[0, 0.24, 0]} castShadow>
            <boxGeometry args={[1.1, 0.48, 1.1]} />
            <meshStandardMaterial color="#c9b892" roughness={1} flatShading />
          </mesh>
          <mesh position={[0, 2.6, 0]} castShadow>
            <cylinderGeometry args={[0.34, 0.42, 4.4, 8]} />
            <meshStandardMaterial color="#e2d2ac" roughness={0.95} flatShading />
          </mesh>
          <mesh position={[0, 4.92, 0]} castShadow>
            <boxGeometry args={[0.96, 0.4, 0.96]} />
            <meshStandardMaterial color={accent} roughness={0.8} flatShading />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.42, -depth / 2 + 3]} castShadow receiveShadow>
        <boxGeometry args={[7, 0.5, 3.4]} />
        <meshStandardMaterial color="#b89a6a" roughness={1} flatShading />
      </mesh>
      <mesh position={[0, 0.72, -depth / 2 + 3]}>
        <boxGeometry args={[1.6, 0.1, 1.2]} />
        <meshStandardMaterial color="#7a4a3a" roughness={0.8} />
      </mesh>
      <Glow position={[0, 5.4, -depth / 2 + 3]} scale={7} color={accent} opacity={0.24} />
    </group>
  )
}

/** The silver cup: a plain vessel, no decoration the text does not give. */
export function SilverCup({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.2, 0.72, 12, 1, true]} />
        <meshStandardMaterial color="#b8bcc0" roughness={0.32} metalness={0.62} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.22, 0.26, 0.12, 12]} />
        <meshStandardMaterial color="#a8acb0" roughness={0.4} metalness={0.55} />
      </mesh>
      <Glow position={[0, 0.9, 0]} scale={2.2} color="#dfe8f8" opacity={0.28} />
    </group>
  )
}

/** A coffin in a foreign land: the last image of Genesis. */
export function Coffin({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.48, 0]} castShadow>
        <boxGeometry args={[1.1, 0.82, 2.7]} />
        <meshStandardMaterial color="#8a6a44" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[0, 0.95, 0]} castShadow>
        <boxGeometry args={[1.02, 0.22, 2.55]} />
        <meshStandardMaterial color="#a88452" roughness={0.85} flatShading />
      </mesh>
      {[-0.9, 0, 0.9].map((z) => (
        <mesh key={z} position={[0, 1.1, z]}>
          <boxGeometry args={[1.06, 0.06, 0.14]} />
          <meshStandardMaterial color="#d8b878" roughness={0.8} />
        </mesh>
      ))}
      <Glow position={[0, 1.7, 0]} scale={3.2} color="#dfe8f8" opacity={0.2} />
    </group>
  )
}

/** A field of standing sheaves for the first dream. */
export function SheafField({
  center,
  heightAt,
  count = 11,
  radius = 7,
  seed = 811,
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  count?: number
  radius?: number
  seed?: number
}) {
  const sheaves = useMemo(() => {
    const random = makeNoise(seed)
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2
      const r = radius * (0.55 + random(i * 1.3, 2.9) * 0.45)
      const x = center[0] + Math.cos(angle) * r
      const z = center[1] + Math.sin(angle) * r
      return { p: [x, heightAt(x, z), z] as [number, number, number], lean: (random(i * 0.7, 4.1) - 0.5) * 0.12 }
    })
  }, [center, count, heightAt, radius, seed])

  return (
    <group>
      <Sheaf position={[center[0], heightAt(center[0], center[1]), center[1]]} height={2.8} glow />
      {sheaves.map((item, i) => (
        <Sheaf key={i} position={item.p} height={2 + (i % 3) * 0.2} lean={item.lean} />
      ))}
    </group>
  )
}

/** Stars and a moon: the second dream, symbolic and never a horoscope. */
export function DreamSky({
  center = [0, -40] as [number, number],
  radius = 70,
  height = 34,
  count = 14,
}: {
  center?: [number, number]
  radius?: number
  height?: number
  count?: number
}) {
  const stars = useMemo(() => {
    const random = makeNoise(913)
    return Array.from({ length: count }, (_, i) => {
      const angle = random(i * 1.1, 2.2) * Math.PI * 2
      const r = radius * (0.3 + random(i * 0.8, 5.1) * 0.7)
      return {
        p: [center[0] + Math.cos(angle) * r, height + random(i * 1.7, 3.3) * 12, center[1] + Math.sin(angle) * r] as [
          number,
          number,
          number,
        ],
      }
    })
  }, [center, count, height, radius])

  return (
    <group>
      {stars.map((star, i) => (
        <Glow key={i} position={star.p} scale={i === 0 ? 5 : 2.2 + (i % 3)} color="#f2e2b0" opacity={0.5} />
      ))}
      <Glow position={[center[0], height + 22, center[1] - 44]} scale={22} color="#ffe8bc" opacity={0.35} />
    </group>
  )
}

/** A cluster of palms and reeds at the edge of the river. */
export function RiverBank({
  center,
  heightAt,
  length = 90,
  width = 16,
  color = '#3c5a5e',
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  length?: number
  width?: number
  color?: string
}) {
  return (
    <group position={[center[0], heightAt(center[0], center[1]) - 0.25, center[1]]} rotation={[-Math.PI / 2, 0, 0.12]}>
      <planeGeometry args={[width, length, 1, 1]} />
      <meshStandardMaterial color={color} roughness={0.24} metalness={0.12} />
    </group>
  )
}

/** Cattle: the seven cows of Pharaoh's dream, lean or full. */
export function Cattle({
  center,
  heightAt,
  count = 7,
  spread = 8,
  seed = 311,
  lean = false,
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  count?: number
  spread?: number
  seed?: number
  lean?: boolean
}) {
  const herd = useMemo(() => {
    const random = makeNoise(seed)
    return Array.from({ length: count }, (_, i) => {
      const x = center[0] + (random(i * 1.3, 2.1) - 0.5) * spread * 2
      const z = center[1] + (random(i * 0.7, 4.4) - 0.5) * spread
      return { p: [x, heightAt(x, z), z] as [number, number, number], rot: random(i * 1.1, 5.2) * Math.PI }
    })
  }, [center, count, heightAt, seed, spread])

  const scale = lean ? 0.82 : 1
  return (
    <group>
      {herd.map((item, i) => (
        <group key={i} position={item.p} rotation={[0, item.rot, 0]} scale={scale}>
          <mesh position={[0, 1.05, 0]} castShadow>
            <capsuleGeometry args={[0.52, 1.1, 4, 8]} />
            <meshStandardMaterial color={lean ? '#8a7452' : '#c9b088'} roughness={1} flatShading />
          </mesh>
          <mesh position={[0, 1.42, 0.9]}>
            <boxGeometry args={[0.48, 0.5, 0.7]} />
            <meshStandardMaterial color={lean ? '#7e6a4a' : '#bca27a'} roughness={1} flatShading />
          </mesh>
          {[-0.22, 0.22].map((x) => (
            <mesh key={x} position={[x, 1.78, 0.9]} rotation={[0.2, 0, x * 0.6]}>
              <coneGeometry args={[0.06, 0.34, 5]} />
              <meshStandardMaterial color="#e2d8bc" roughness={1} />
            </mesh>
          ))}
          {[-0.3, 0.3].map((x) =>
            [-0.4, 0.4].map((z) => (
              <mesh key={`${x}-${z}`} position={[x, 0.38, z]}>
                <cylinderGeometry args={[0.1, 0.08, 0.76, 5]} />
                <meshStandardMaterial color={lean ? '#6e5a3e' : '#a88c62'} roughness={1} />
              </mesh>
            )),
          )}
        </group>
      ))}
    </group>
  )
}

/** Sacks of grain, the wealth of the years of plenty. */
export function Sacks({
  center,
  heightAt,
  count = 10,
  spread = 5,
  seed = 421,
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  count?: number
  spread?: number
  seed?: number
}) {
  const bags = useMemo(() => {
    const random = makeNoise(seed)
    return Array.from({ length: count }, (_, i) => {
      const x = center[0] + (random(i * 1.7, 2.4) - 0.5) * spread * 2
      const z = center[1] + (random(i * 0.9, 4.8) - 0.5) * spread
      return { p: [x, heightAt(x, z) + 0.4, z] as [number, number, number], s: 0.8 + random(i * 1.1, 3.2) * 0.5 }
    })
  }, [center, count, heightAt, seed, spread])

  return (
    <group>
      {bags.map((bag, i) => (
        <mesh key={i} position={bag.p} scale={bag.s} rotation={[0.2 * (i % 2), i * 0.7, 0]} castShadow>
          <capsuleGeometry args={[0.46, 0.5, 3, 7]} />
          <meshStandardMaterial color={i % 3 ? '#c9b486' : '#b8a072'} roughness={1} flatShading />
        </mesh>
      ))}
    </group>
  )
}

/** A row of small figures, used for processions and caravans. */
export function Crowd({
  center,
  heightAt,
  count = 7,
  spread = 7,
  seed = 101,
  cloth = '#a89470',
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  count?: number
  spread?: number
  seed?: number
  cloth?: string
}) {
  const people = useMemo(() => {
    const random = makeNoise(seed)
    return Array.from({ length: count }, (_, i) => {
      const x = center[0] + (random(i * 1.3, 2.1) - 0.5) * spread * 2
      const z = center[1] + (random(i * 0.7, 4.4) - 0.5) * spread
      return { p: [x, heightAt(x, z), z] as [number, number, number], rot: random(i * 1.1, 5.2) * Math.PI * 2 }
    })
  }, [center, count, heightAt, seed, spread])

  return (
    <group>
      {people.map((item, i) => (
        <Figure
          key={i}
          position={item.p}
          skin="#a87a52"
          cloth={i % 2 ? cloth : '#8a7a5c'}
          hair="#2c2019"
          facing={item.rot}
          scale={0.86 + (i % 3) * 0.05}
        />
      ))}
    </group>
  )
}
