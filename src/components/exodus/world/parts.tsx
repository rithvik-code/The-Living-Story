import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Figure } from '../../eden/world/Figures'
import { Glow } from '../../creation/shared/Glow'
import { makeNoise } from '../../creation/shared/noise'
import { setHover } from '../../../lib/exodus/exodusStore'
import type { ExodusProfileId } from '../../../data/exodusPeople'
import { Marker } from '../../afterEden/world/common'

/**
 * The shared pieces of Exodus 1–6. Architecture, wells and fields come from
 * the earlier parts; people and hotspots are typed to this story's cast.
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
  JacobGrass as ExodusGrass,
  JacobWell as ExodusWell,
  Flock,
  Camp,
  StoneHeap,
  StandingStone,
} from '../../jacob/world/parts'

export { Rocks, Instanced, type Placement } from '../../afterEden/world/common'

export { PalaceHall, Granary, Crowd, RiverBank } from '../../joseph/world/parts'

export interface ExodusWorldProps {
  mood: number
  interactive?: boolean
  onDiscover?: (id: string) => void
  onProfile?: (id: ExodusProfileId) => void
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
  profile: ExodusProfileId
  interactive?: boolean
  onProfile?: (id: ExodusProfileId) => void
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

/** A low mud-brick stack: the work of the store-cities. */
export function BrickStack({
  position,
  rows = 4,
  rotation = 0,
  color = '#a07a4e',
}: {
  position: [number, number, number]
  rows?: number
  rotation?: number
  color?: string
}) {
  const bricks = useMemo(() => {
    const random = makeNoise(441)
    const list: Array<{ p: [number, number, number]; rot: number; s: number }> = []
    for (let row = 0; row < rows; row += 1) {
      const count = Math.max(2, 5 - Math.floor(row / 2))
      for (let i = 0; i < count; i += 1) {
        list.push({
          p: [((i - count / 2) * 0.44) + (row % 2) * 0.16, 0.17 + row * 0.24, 0],
          rot: (random(row * 1.3, i * 0.7) - 0.5) * 0.08,
          s: 0.86 + random(row * 0.6, i * 1.1) * 0.2,
        })
      }
    }
    return list
  }, [rows])

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {bricks.map((brick, i) => (
        <mesh key={i} position={brick.p} rotation={[0, 0, brick.rot]} scale={brick.s} castShadow receiveShadow>
          <boxGeometry args={[0.38, 0.18, 0.24]} />
          <meshStandardMaterial color={color} roughness={1} flatShading />
        </mesh>
      ))}
    </group>
  )
}

/** Brick moulds and drying rows: labour, not spectacle. */
export function BrickYard({
  center,
  heightAt,
  count = 8,
  spread = 9,
  seed = 451,
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  count?: number
  spread?: number
  seed?: number
}) {
  const stacks = useMemo(() => {
    const random = makeNoise(seed)
    return Array.from({ length: count }, (_, i) => {
      const x = center[0] + (random(i * 1.3, 2.1) - 0.5) * spread * 2
      const z = center[1] + (random(i * 0.7, 4.4) - 0.5) * spread
      return {
        p: [x, heightAt(x, z), z] as [number, number, number],
        rot: random(i * 1.1, 5.2) * Math.PI,
        rows: 2 + Math.floor(random(i * 0.9, 3.7) * 4),
      }
    })
  }, [center, count, heightAt, seed, spread])

  return (
    <group>
      {stacks.map((stack, i) => (
        <BrickStack key={i} position={stack.p} rows={stack.rows} rotation={stack.rot} color={i % 3 ? '#a07a4e' : '#8c6a44'} />
      ))}
      {[-1, 1].map((side) => {
        const x = center[0] + side * spread * 0.7
        const z = center[1] + spread * 0.4
        return (
          <mesh key={side} position={[x, heightAt(x, z) + 0.08, z]} rotation={[0, 0.2, 0]}>
            <boxGeometry args={[1.4, 0.16, 0.9]} />
            <meshStandardMaterial color="#6a5238" roughness={1} flatShading />
          </mesh>
        )
      })}
    </group>
  )
}

/** A store-city wall: a plain mud-brick mass, no decoration the text does not give. */
export function Storehouse({
  position,
  width = 10,
  height = 4.2,
  depth = 7,
  rotation = 0,
  color = '#b08a58',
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
      <mesh position={[0, height + 0.12, 0]} castShadow>
        <boxGeometry args={[width + 0.4, 0.22, depth + 0.4]} />
        <meshStandardMaterial color="#8a6a44" roughness={1} flatShading />
      </mesh>
      <mesh position={[0, height * 0.28, depth / 2 + 0.02]}>
        <planeGeometry args={[1.1, height * 0.52]} />
        <meshStandardMaterial color="#3a2c1e" roughness={1} />
      </mesh>
    </group>
  )
}

/** The basket of bulrushes: a small vessel, not a boat. */
export function ReedBasket({
  position,
  scale = 1,
  glow = true,
  accent = '#ffe2a8',
}: {
  position: [number, number, number]
  scale?: number
  glow?: boolean
  accent?: string
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.26, 0]} scale={[1, 0.62, 0.7]} castShadow>
        <sphereGeometry args={[0.42, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#9a7e4e" roughness={1} flatShading side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.4, 0.05, 6, 16]} />
        <meshStandardMaterial color="#c9a86a" roughness={0.95} flatShading />
      </mesh>
      {glow ? <Glow position={[0, 0.7, 0]} scale={2.4} color={accent} opacity={0.3} /> : null}
    </group>
  )
}

/** Papyrus and reeds along the riverbank. */
export function Papyrus({
  center,
  heightAt,
  count = 24,
  spread = 16,
  seed = 461,
  color = '#5e6a38',
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  count?: number
  spread?: number
  seed?: number
  color?: string
}) {
  const reeds = useMemo(() => {
    const random = makeNoise(seed)
    return Array.from({ length: count }, (_, i) => {
      const x = center[0] + (random(i * 1.3, 2.1) - 0.5) * spread * 2
      const z = center[1] + (random(i * 0.7, 4.4) - 0.5) * spread
      return {
        p: [x, heightAt(x, z), z] as [number, number, number],
        h: 1.2 + random(i * 0.9, 3.7) * 1.6,
        lean: (random(i * 1.1, 5.2) - 0.5) * 0.16,
      }
    })
  }, [center, count, heightAt, seed, spread])

  return (
    <group>
      {reeds.map((reed, i) => (
        <group key={i} position={reed.p} rotation={[0, 0, reed.lean]}>
          <mesh position={[0, reed.h / 2, 0]}>
            <cylinderGeometry args={[0.025, 0.04, reed.h, 4]} />
            <meshStandardMaterial color={color} roughness={1} flatShading />
          </mesh>
          <mesh position={[0, reed.h * 0.86, 0]} rotation={[0, 0.5, 0]} scale={[0.4, 0.9, 0.2]}>
            <sphereGeometry args={[0.16, 5, 4]} />
            <meshStandardMaterial color="#7a7640" roughness={1} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/** A mountain: low-poly rock, no claim to a survey. */
export function Mountain({
  position,
  height = 20,
  radius = 24,
  color = '#6a5540',
  accent = '#ffcf9a',
  glow = false,
}: {
  position: [number, number, number]
  height?: number
  radius?: number
  color?: string
  accent?: string
  glow?: boolean
}) {
  const rocks = useMemo(() => {
    const random = makeNoise(471)
    return Array.from({ length: 9 }, (_, i) => {
      const angle = (i / 9) * Math.PI * 2
      const r = radius * (0.45 + random(i * 1.3, 2.1) * 0.45)
      return {
        p: [Math.cos(angle) * r, height * (0.12 + random(i * 0.7, 4.4) * 0.22), Math.sin(angle) * r] as [
          number,
          number,
          number,
        ],
        s: 0.45 + random(i * 1.1, 5.2) * 0.4,
      }
    })
  }, [height, radius])

  return (
    <group position={position}>
      <mesh position={[0, height * 0.42, 0]} castShadow receiveShadow scale={[1, height / 22, 1]}>
        <coneGeometry args={[radius, 22, 9, 3]} />
        <meshStandardMaterial color={color} roughness={1} flatShading />
      </mesh>
      {rocks.map((rock, i) => (
        <mesh key={i} position={rock.p} scale={rock.s} castShadow>
          <dodecahedronGeometry args={[radius * 0.14, 0]} />
          <meshStandardMaterial color={i % 2 ? color : '#7a6450'} roughness={1} flatShading />
        </mesh>
      ))}
      {glow ? <Glow position={[0, height * 0.78, 0]} scale={height * 0.7} color={accent} opacity={0.24} /> : null}
    </group>
  )
}

/** The bush that burns and is not consumed. No figure of God is shown. */
export function BurningBush({
  position,
  scale = 1,
  accent = '#ffb45a',
}: {
  position: [number, number, number]
  scale?: number
  accent?: string
}) {
  const glow = useRef<THREE.Group>(null)
  const light = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (glow.current) {
      const pulse = 1 + Math.sin(t * 1.7) * 0.06 + Math.sin(t * 3.1) * 0.03
      glow.current.scale.setScalar(pulse)
    }
    if (light.current) {
      light.current.intensity = 12 + Math.sin(t * 2.3) * 2.4
    }
  })

  const branches = useMemo(() => {
    const random = makeNoise(481)
    return Array.from({ length: 13 }, (_, i) => {
      const angle = random(i * 1.3, 2.1) * Math.PI * 2
      const lean = 0.32 + random(i * 0.7, 4.4) * 0.42
      return {
        rot: [Math.sin(angle) * lean, angle, Math.cos(angle) * lean] as [number, number, number],
        h: 0.9 + random(i * 1.1, 5.2) * 1.2,
        p: [Math.cos(angle) * 0.24, 0.32, Math.sin(angle) * 0.24] as [number, number, number],
      }
    })
  }, [])

  return (
    <group position={position} scale={scale}>
      {branches.map((branch, i) => (
        <mesh key={i} position={branch.p} rotation={branch.rot} castShadow>
          <cylinderGeometry args={[0.035, 0.07, branch.h, 5]} />
          <meshStandardMaterial color={i % 3 ? '#5a4632' : '#6a5238'} roughness={1} flatShading />
        </mesh>
      ))}
      <group ref={glow}>
        <Glow position={[0, 1.45, 0]} scale={6.2} color={accent} opacity={0.5} />
        <Glow position={[0.45, 1.05, 0.2]} scale={3.2} color="#ffdca0" opacity={0.42} />
        <Glow position={[-0.4, 1.75, -0.1]} scale={3.6} color="#ff9a3c" opacity={0.34} />
      </group>
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.26, 8, 6]} />
        <meshBasicMaterial color="#ffd08a" transparent opacity={0.24} />
      </mesh>
      <pointLight ref={light} position={[0, 1.5, 0]} color={accent} intensity={12} distance={16} decay={2} />
    </group>
  )
}

/** A simple desert road: two worn lines and a marker. */
export function Road({
  center,
  heightAt,
  length = 86,
  width = 2.6,
  color = '#b49a6e',
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  length?: number
  width?: number
  color?: string
}) {
  const segments = 18
  return (
    <group>
      {Array.from({ length: segments }).map((_, i) => {
        const z = center[1] + length / 2 - (i / (segments - 1)) * length
        const x = center[0] + Math.sin(i * 0.37) * 1.6
        return (
          <mesh key={i} position={[x, heightAt(x, z) + 0.05, z]} rotation={[-Math.PI / 2, 0, 0.02]}>
            <planeGeometry args={[width, length / segments + 0.5]} />
            <meshStandardMaterial color={color} roughness={1} transparent opacity={0.5} />
          </mesh>
        )
      })}
    </group>
  )
}

/** A small group of unnamed workers or elders, used as a crowd. */
export function People({
  center,
  heightAt,
  count = 7,
  spread = 7,
  seed = 491,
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
          scale={0.84 + (i % 3) * 0.05}
        />
      ))}
    </group>
  )
}
