import { useMemo } from 'react'
import * as THREE from 'three'
import { Terrain } from '../../creation/shared/Terrain'
import { SkyDome } from '../../creation/shared/SkyDome'
import { Glow } from '../../creation/shared/Glow'
import { Figure } from '../../eden/world/Figures'
import { makeNoise } from '../../creation/shared/noise'
import { setHover } from '../../../lib/abraham/abrahamStore'
import type { AbrahamProfileId } from '../../../data/abrahamPeople'
import { Instanced, Marker, type Placement } from '../../afterEden/world/common'
import type { WorldMood } from './terrain'

export interface WorldProps {
  mood: number
  interactive?: boolean
  onDiscover?: (id: string) => void
  onProfile?: (id: AbrahamProfileId) => void
  onHover?: (id: string | null) => void
}

/** Sky, fog, light and ground: the frame every world shares. */
export function WorldShell({
  palette,
  heightAt,
  waterLevel,
  size = 760,
  segments = 120,
  night = false,
}: {
  palette: WorldMood
  heightAt: (x: number, z: number) => number
  waterLevel: number
  size?: number
  segments?: number
  night?: boolean
}) {
  return (
    <>
      <color attach="background" args={[palette.fog]} />
      <fogExp2 attach="fog" args={[palette.fog, palette.fogDensity * 0.8]} />

      <SkyDome
        top={palette.skyTop}
        bottom={palette.skyBottom}
        glow={night ? '#8fa4c8' : palette.accent}
        glowDir={[palette.sunPosition[0] / 90, 0.2, -1]}
        glowStrength={night ? 0.24 : 1}
        radius={460}
      />

      <hemisphereLight args={[palette.hemiSky, palette.hemiGround, palette.hemiIntensity]} />
      <directionalLight position={palette.sunPosition} color={palette.sun} intensity={palette.sunIntensity} />
      <ambientLight intensity={night ? 0.14 : 0.3} color={palette.hemiSky} />

      <Glow
        position={[palette.sunPosition[0] * 0.7, 52, palette.sunPosition[2] - 60]}
        scale={palette.glowScale}
        color={palette.accent}
        opacity={night ? 0.08 : 0.3}
      />

      <Terrain size={size} segments={segments} heightAt={heightAt} colors={palette.ground} waterLevel={waterLevel} />
    </>
  )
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
  profile: AbrahamProfileId
  interactive?: boolean
  onProfile?: (id: AbrahamProfileId) => void
  onHover?: (id: string | null) => void
  skin?: string
  cloth?: string
  hair?: string
  facing?: number
  scale?: number
  children?: React.ReactNode
}) {
  const enter = (event: { stopPropagation: () => void }) => {
    event.stopPropagation()
    setHover(profile)
    onHover?.(profile)
  }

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
      onPointerOver={interactive ? enter : undefined}
      onPointerOut={interactive ? () => setHover(null) : undefined}
    >
      <Figure position={[0, 0, 0]} skin={skin} cloth={cloth} hair={hair} facing={facing} scale={scale} />
      {children}
    </group>
  )
}

/** A discovery ring, wired to the store. */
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

/* ---------- architecture ---------- */

export function Tent({
  position,
  scale = 1,
  color = '#4a3f30',
  cloth = '#8a7a5e',
}: {
  position: [number, number, number]
  scale?: number
  color?: string
  cloth?: string
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.5, 0]} rotation={[0, 0.2, 0]}>
        <coneGeometry args={[2.6, 2.6, 4]} />
        <meshStandardMaterial color={cloth} roughness={1} flatShading side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.9, 1.5]} rotation={[0.2, 0, 0]}>
        <planeGeometry args={[1.2, 1.8]} />
        <meshStandardMaterial color={color} roughness={1} side={THREE.DoubleSide} />
      </mesh>
      {[-1.9, 1.9].map((x) => (
        <mesh key={x} position={[x, 1.2, 0]}>
          <cylinderGeometry args={[0.05, 0.06, 2.4, 5]} />
          <meshStandardMaterial color="#3a2f22" roughness={1} />
        </mesh>
      ))}
    </group>
  )
}

export function Altar({
  position,
  height = 1.1,
  glow = false,
  accent = '#ffe6b0',
}: {
  position: [number, number, number]
  height?: number
  glow?: boolean
  accent?: string
}) {
  const stones = useMemo(() => {
    const random = makeNoise(431)
    return Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2
      const r = 1.2 + random(i * 0.6, 2.1) * 0.3
      return {
        p: [Math.cos(angle) * r, 0.18 + Math.floor(i / 4) * 0.36, Math.sin(angle) * r * 0.8] as [number, number, number],
        s: 0.34 + random(i * 1.3, 4.2) * 0.2,
      }
    })
  }, [])

  return (
    <group position={position}>
      {stones.map((stone, i) => (
        <mesh key={i} position={stone.p} scale={stone.s} castShadow>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#8b8370" roughness={1} flatShading />
        </mesh>
      ))}
      <mesh position={[0, height + 0.1, 0]}>
        <boxGeometry args={[1.5, 0.16, 1.1]} />
        <meshStandardMaterial color="#9a917c" roughness={1} flatShading />
      </mesh>
      {glow ? (
        <>
          <Glow position={[0, height + 1.2, 0]} scale={5} color={accent} opacity={0.4} />
          <pointLight position={[0, height + 1, 0]} color={accent} intensity={10} distance={12} decay={2} />
        </>
      ) : null}
    </group>
  )
}

export function Well({
  position,
  accent = '#ffe6b0',
}: {
  position: [number, number, number]
  accent?: string
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[1.15, 1.25, 0.7, 12]} />
        <meshStandardMaterial color="#8a8068" roughness={1} flatShading />
      </mesh>
      <mesh position={[0, 0.66, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.95, 16]} />
        <meshStandardMaterial color="#2a3a40" roughness={0.4} metalness={0.1} />
      </mesh>
      {[-1, 1].map((x) => (
        <mesh key={x} position={[x * 1.1, 1.4, 0]}>
          <cylinderGeometry args={[0.07, 0.08, 2.2, 5]} />
          <meshStandardMaterial color="#4a3c2a" roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, 2.4, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 2.3, 5]} />
        <meshStandardMaterial color="#4a3c2a" roughness={1} />
      </mesh>
      <Glow position={[0, 0.9, 0]} scale={2.6} color={accent} opacity={0.22} />
    </group>
  )
}

/** A camel and its load: the caravan is read at a glance. */
export function Camel({
  position,
  rotation = 0,
  scale = 1,
  load = '#8a6a44',
}: {
  position: [number, number, number]
  rotation?: number
  scale?: number
  load?: string
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      <mesh position={[0, 1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.42, 1.1, 4, 8]} />
        <meshStandardMaterial color="#9a7a52" roughness={1} flatShading />
      </mesh>
      <mesh position={[0, 1.95, 0]}>
        <sphereGeometry args={[0.4, 8, 6]} />
        <meshStandardMaterial color="#8a6a44" roughness={1} flatShading />
      </mesh>
      <mesh position={[0.85, 1.9, 0]} rotation={[0, 0, -0.5]}>
        <cylinderGeometry args={[0.13, 0.18, 1.1, 6]} />
        <meshStandardMaterial color="#9a7a52" roughness={1} flatShading />
      </mesh>
      <mesh position={[1.2, 2.4, 0]}>
        <boxGeometry args={[0.42, 0.24, 0.24]} />
        <meshStandardMaterial color="#9a7a52" roughness={1} flatShading />
      </mesh>
      {[
        [-0.5, 0.55],
        [0.5, 0.55],
        [-0.5, -0.55],
        [0.5, -0.55],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.55, z]}>
          <cylinderGeometry args={[0.07, 0.06, 1.1, 5]} />
          <meshStandardMaterial color="#7a5f3e" roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, 1.9, 0]} scale={[0.9, 0.5, 0.7]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color={load} roughness={1} flatShading />
      </mesh>
    </group>
  )
}

/** A mud-brick house with a flat roof and a doorway. */
export function House({
  position,
  width = 4,
  height = 2.4,
  rotation = 0,
  wall = '#a08d68',
  roof = '#8a7a58',
}: {
  position: [number, number, number]
  width?: number
  height?: number
  rotation?: number
  wall?: string
  roof?: string
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <boxGeometry args={[width, height, width * 0.8]} />
        <meshStandardMaterial color={wall} roughness={1} flatShading />
      </mesh>
      <mesh position={[0, height + 0.12, 0]}>
        <boxGeometry args={[width + 0.3, 0.24, width * 0.8 + 0.3]} />
        <meshStandardMaterial color={roof} roughness={1} flatShading />
      </mesh>
      <mesh position={[0, height * 0.34, width * 0.4 + 0.01]}>
        <planeGeometry args={[width * 0.26, height * 0.62]} />
        <meshStandardMaterial color="#3a3026" roughness={1} />
      </mesh>
    </group>
  )
}

/** A town: houses in a ring, and a raised platform for the temple. */
export function Town({
  center,
  heightAt,
  count = 10,
  radius = 18,
  platform = false,
  seed = 61,
  wall = '#a08d68',
  roof = '#8a7a58',
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  count?: number
  radius?: number
  platform?: boolean
  seed?: number
  wall?: string
  roof?: string
}) {
  const houses = useMemo(() => {
    const random = makeNoise(seed)
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + random(i * 1.3, 2.2) * 0.5
      const r = radius * (0.55 + random(i * 0.7, 5.1) * 0.5)
      const x = center[0] + Math.cos(angle) * r
      const z = center[1] + Math.sin(angle) * r
      return {
        p: [x, heightAt(x, z), z] as [number, number, number],
        w: 3 + random(i * 0.4, 8.2) * 2.4,
        h: 2 + random(i * 0.8, 3.3) * 1.4,
        rot: angle + 0.2,
      }
    })
  }, [center, count, heightAt, radius, seed])

  return (
    <group>
      {houses.map((house, i) => (
        <House key={i} position={house.p} width={house.w} height={house.h} rotation={house.rot} wall={wall} roof={roof} />
      ))}
      {platform ? (
        <group position={[center[0], heightAt(center[0], center[1]), center[1]]}>
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[13, 2.2, 11]} />
            <meshStandardMaterial color="#b09a72" roughness={1} flatShading />
          </mesh>
          <mesh position={[0, 2.9, 0]}>
            <boxGeometry args={[9, 1.6, 7.6]} />
            <meshStandardMaterial color="#a89068" roughness={1} flatShading />
          </mesh>
          <mesh position={[0, 4.4, 0]}>
            <boxGeometry args={[5.4, 1.4, 4.6]} />
            <meshStandardMaterial color="#9c845e" roughness={1} flatShading />
          </mesh>
        </group>
      ) : null}
    </group>
  )
}

/** A field of emmer or flax, in rows. */
export function Field({
  center,
  heightAt,
  rows = 8,
  cols = 12,
  color = '#9d9a56',
  spacing = [1.7, 2.4] as [number, number],
}: {
  center: [number, number]
  heightAt: (x: number, z: number) => number
  rows?: number
  cols?: number
  color?: string
  spacing?: [number, number]
}) {
  const geometry = useMemo(() => {
    const geo = new THREE.BoxGeometry(1, 1, 1)
    geo.translate(0, 0.25, 0)
    return geo
  }, [])
  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ color, roughness: 1, flatShading: true }),
    [color],
  )
  const placements = useMemo<Placement[]>(() => {
    const list: Placement[] = []
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const x = center[0] - (cols * spacing[0]) / 2 + col * spacing[0]
        const z = center[1] - (rows * spacing[1]) / 2 + row * spacing[1]
        list.push({ p: [x, heightAt(x, z) + 0.3, z], s: [1.5, 0.5, 0.55], rot: 0.04 })
      }
    }
    return list
  }, [center, cols, rows, spacing, heightAt])

  return <Instanced geometry={geometry} material={material} placements={placements} />
}

/** A palm: a leaning trunk and a crown of fronds. */
export function Palm({
  position,
  height = 6,
  scale = 1,
}: {
  position: [number, number, number]
  height?: number
  scale?: number
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0.3, height / 2, 0]} rotation={[0, 0, -0.08]}>
        <cylinderGeometry args={[0.16, 0.3, height, 6]} />
        <meshStandardMaterial color="#6a5638" roughness={1} flatShading />
      </mesh>
      {Array.from({ length: 7 }, (_, i) => {
        const angle = (i / 7) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[0.6 + Math.cos(angle) * 1.1, height + 0.2, Math.sin(angle) * 1.1]}
            rotation={[0.5, angle, 0]}
          >
            <boxGeometry args={[2.4, 0.06, 0.5]} />
            <meshStandardMaterial color="#5e6a38" roughness={1} flatShading side={THREE.DoubleSide} />
          </mesh>
        )
      })}
    </group>
  )
}

/** A column, for the Egyptian reconstruction. */
export function Column({
  position,
  height = 6,
  color = '#c9b48a',
}: {
  position: [number, number, number]
  height?: number
  color?: string
}) {
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.42, 0.52, height, 10]} />
        <meshStandardMaterial color={color} roughness={1} flatShading />
      </mesh>
      <mesh position={[0, height + 0.2, 0]}>
        <boxGeometry args={[1.5, 0.4, 1.5]} />
        <meshStandardMaterial color={color} roughness={1} flatShading />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[1.3, 0.4, 1.3]} />
        <meshStandardMaterial color={color} roughness={1} flatShading />
      </mesh>
    </group>
  )
}
