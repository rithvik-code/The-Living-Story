import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Terrain } from '../../creation/shared/Terrain'
import { Trees } from '../../creation/shared/Trees'
import { WaterPlane } from '../../creation/shared/WaterPlane'
import { SkyDome } from '../../creation/shared/SkyDome'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { makeNoise } from '../../creation/shared/noise'
import { HeroTree } from './HeroTree'
import { Serpent } from './Serpent'
import { FirstPair } from './Figures'
import { Animal } from './Animals'
import { FallingWater } from './FallingWater'
import { gardenHeight, riverZ, WATER_LEVEL, MOODS } from './garden'
import { useQuality } from '../../../lib/hooks/useQuality'
import { useReducedMotion } from '../../../lib/hooks/useReducedMotion'
import { setHover } from '../../../lib/eden/edenStore'

interface GardenWorldProps {
  mood: number
  interactive?: boolean
  onDiscover?: (id: string) => void
  onProfile?: (who: 'adam' | 'eve') => void
  onHover?: (id: string | null) => void
}

/* ---------- flowers and ferns ---------- */

const FLOWER_COLORS = ['#f2d7de', '#e8b9a0', '#f5e6b8', '#d9cbee', '#f0c0a8', '#ffe1a6']

/**
 * An open walk from the gate to the two trees. The forest closes in on both
 * sides; the path itself stays clear so nobody walks into a trunk.
 */
const avoidClearing = (x: number, z: number) =>
  (Math.abs(x) < 12 && z > -10 && z < 34) || x * x + (z + 18) * (z + 18) < 15 * 15

function GroundCover({ mood }: { mood: number }) {
  const flowers = useRef<THREE.InstancedMesh | null>(null)
  const ferns = useRef<THREE.InstancedMesh | null>(null)

  const { flowerSpots, fernSpots } = useMemo(() => {
    const random = makeNoise(441)
    const flowersList: Array<{ p: [number, number, number]; s: number; c: string }> = []
    const fernsList: Array<{ p: [number, number, number]; s: number; rot: number }> = []

    for (let i = 0; i < 320; i += 1) {
      const x = (random(i * 0.31, 4.2) - 0.5) * 120
      const z = (random(2.7, i * 0.19) - 0.5) * 110 - 8
      const y = gardenHeight(x, z)
      if (y < WATER_LEVEL + 0.7) continue
      if (Math.abs(x) < 2 && Math.abs(z) < 3) continue
      flowersList.push({
        p: [x, y + 0.28, z],
        s: 0.5 + random(i * 0.7, 1.1) * 0.7,
        c: FLOWER_COLORS[Math.floor(random(i * 1.3, 9.1) * FLOWER_COLORS.length)],
      })
    }

    for (let i = 0; i < 150; i += 1) {
      const x = (random(i * 0.43, 12.4) - 0.5) * 110
      const z = (random(5.1, i * 0.23) - 0.5) * 100 - 10
      const y = gardenHeight(x, z)
      if (y < WATER_LEVEL + 0.5) continue
      fernsList.push({
        p: [x, y + 0.1, z],
        s: 0.6 + random(i * 0.9, 3.3) * 0.7,
        rot: random(i * 1.7, 6.6) * Math.PI * 2,
      })
    }

    return { flowerSpots: flowersList, fernSpots: fernsList }
  }, [])

  const flowerGeometry = useMemo(() => new THREE.OctahedronGeometry(0.16, 0), [])
  const fernGeometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(0.5, 0)
    geo.scale(1.1, 0.55, 1.1)
    geo.translate(0, 0.24, 0)
    return geo
  }, [])

  const flowerMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.8,
        emissiveIntensity: 0.2,
        flatShading: true,
      }),
    [],
  )

  const fernMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: mood >= 6 ? '#46512f' : '#4f6b38',
        roughness: 1,
        flatShading: true,
        side: THREE.DoubleSide,
      }),
    [mood],
  )

  const assign = (flowerMesh: THREE.InstancedMesh | null, fernMesh: THREE.InstancedMesh | null) => {
    if (!flowerMesh || !fernMesh) return
    const matrix = new THREE.Matrix4()
    const quaternion = new THREE.Quaternion()
    const position = new THREE.Vector3()
    const scale = new THREE.Vector3()
    const color = new THREE.Color()

    flowerSpots.forEach((spot, index) => {
      position.set(...spot.p)
      scale.setScalar(spot.s)
      quaternion.identity()
      matrix.compose(position, quaternion, scale)
      flowerMesh.setMatrixAt(index, matrix)
      flowerMesh.setColorAt(index, color.set(spot.c))
    })
    flowerMesh.instanceMatrix.needsUpdate = true
    if (flowerMesh.instanceColor) flowerMesh.instanceColor.needsUpdate = true

    fernSpots.forEach((spot, index) => {
      position.set(...spot.p)
      quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), spot.rot)
      scale.setScalar(spot.s)
      matrix.compose(position, quaternion, scale)
      fernMesh.setMatrixAt(index, matrix)
    })
    fernMesh.instanceMatrix.needsUpdate = true
  }

  return (
    <group>
      <instancedMesh
        ref={(mesh) => {
          flowers.current = mesh
          assign(mesh, ferns.current)
        }}
        args={[flowerGeometry, flowerMaterial, flowerSpots.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={(mesh) => {
          ferns.current = mesh
          assign(flowers.current, mesh)
        }}
        args={[fernGeometry, fernMaterial, fernSpots.length]}
        frustumCulled={false}
      />
    </group>
  )
}

/* ---------- a quiet marker for a discovery ---------- */

function Marker({
  position,
  onPick,
  onHover,
}: {
  position: [number, number, number]
  onPick: () => void
  onHover: (over: boolean) => void
}) {
  const ring = useRef<THREE.Mesh>(null)
  const poi = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ring.current) {
      const pulse = 1 + Math.sin(t * 1.4) * 0.08
      ring.current.scale.setScalar(pulse)
    }
    if (poi.current) poi.current.position.y = position[1] + Math.sin(t * 0.9) * 0.06
  })

  return (
    <group
      ref={poi}
      position={position}
      onClick={(event) => {
        event.stopPropagation()
        onPick()
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        onHover(true)
      }}
      onPointerOut={() => onHover(false)}
    >
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.46, 0.54, 32]} />
        <meshBasicMaterial color="#ffe9b8" transparent opacity={0.7} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.12, 16]} />
        <meshBasicMaterial color="#fff6dd" transparent opacity={0.85} depthWrite={false} />
      </mesh>
      <Glow position={[0, 0.5, 0]} scale={2.4} color="#ffe6b0" opacity={0.45} />
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.9, 5]} />
        <meshBasicMaterial color="#ffe9b8" transparent opacity={0.22} />
      </mesh>
    </group>
  )
}

/* ---------- the world ---------- */

export function GardenWorld({
  mood,
  interactive = false,
  onDiscover,
  onProfile,
  onHover,
}: GardenWorldProps) {
  const quality = useQuality()
  const reduced = useReducedMotion()
  const palette = MOODS[Math.min(8, Math.max(0, mood))]
  const lifeHeight = gardenHeight(-8, -30)
  const knowledgeHeight = gardenHeight(9, -34)
  const pairHeight = gardenHeight(-0.9, -12.5)
  const high = quality.quality === 'high'

  const pick = (id: string) => () => onDiscover?.(id)
  const hover = (id: string) => (over: boolean) => {
    const value = over ? id : null
    setHover(value)
    onHover?.(value)
  }

  return (
    <>
      <color attach="background" args={[palette.fog]} />
      <fogExp2 attach="fog" args={[palette.fog, palette.fogDensity]} />

      <SkyDome
        top={palette.skyTop}
        bottom={palette.skyBottom}
        glow={palette.accent}
        glowDir={[palette.sunPosition[0] / 90, 0.22, -1]}
        glowStrength={mood >= 6 ? 0.6 : 1.35}
        radius={300}
      />

      <hemisphereLight args={[palette.hemiSky, palette.hemiGround, palette.hemiIntensity]} />
      <directionalLight
        position={palette.sunPosition}
        color={palette.sun}
        intensity={palette.sunIntensity}
      />
      <ambientLight intensity={mood >= 6 ? 0.16 : 0.22} color={palette.hemiSky} />

      {/* the sun, high and soft */}
      <Glow
        position={[palette.sunPosition[0] * 0.75, 34, palette.sunPosition[2] - 40]}
        scale={palette.glowScale}
        color={palette.accent}
        opacity={mood >= 6 ? 0.25 : 0.55}
      />

      <Terrain
        size={560}
        segments={140}
        heightAt={gardenHeight}
        colors={palette.ground}
        waterLevel={WATER_LEVEL}
      />

      <WaterPlane
        size={560}
        y={WATER_LEVEL}
        deep="#173c38"
        shallow="#3f7d70"
        sky={palette.skyBottom}
        wave={0.45}
        opacity={0.94}
      />

      {/* the cliff and the fall */}
      <FallingWater position={[-36, 3.2, -60]} width={6.5} height={13} />
      <Glow position={[-36, -1.4, -58]} scale={16} color="#dff4ec" opacity={0.32} />
      <Clouds count={9} spread={44} height={-0.6} scale={1.1} color="#e8f4ee" opacity={0.22} speed={0.35} />

      <Trees
        count={high ? 130 : 90}
        spread={200}
        heightAt={gardenHeight}
        waterLevel={WATER_LEVEL + 0.4}
        scale={1.25}
        canopy={mood >= 6 ? '#42502f' : '#577a42'}
        trunk="#4a3a28"
        seed={23}
        crownScale={1.3}
        avoid={avoidClearing}
      />
      <Trees
        count={high ? 60 : 40}
        spread={140}
        heightAt={gardenHeight}
        waterLevel={WATER_LEVEL + 0.6}
        scale={0.85}
        canopy={mood >= 6 ? '#4c5a36' : '#69874a'}
        trunk="#554330"
        seed={61}
        crownScale={1.35}
        avoid={avoidClearing}
      />

      <GroundCover mood={mood} />

      <HeroTree
        position={[-8, lifeHeight, -30]}
        kind="life"
        tint={mood >= 6 ? 0.5 : 1}
        interactive={interactive}
        onPick={pick('tree-life')}
        onHover={hover('tree-life')}
      />
      <HeroTree
        position={[9, knowledgeHeight, -34]}
        kind="knowledge"
        tint={mood >= 6 ? 0.55 : 1}
        interactive={interactive}
        onPick={pick('tree-knowledge')}
        onHover={hover('tree-knowledge')}
      />

      <Serpent position={[9, knowledgeHeight, -34]} visible={mood >= 5 && mood <= 7} />

      <FirstPair
        height={pairHeight}
        interactive={interactive}
        onPick={(who) => (who === 'adam' ? onDiscover?.('adam') : onProfile?.(who))}
        onHover={(who) => {
          setHover(who)
          onHover?.(who)
        }}
      />

      <Animal position={[-15, gardenHeight(-15, -22), -22]} kind="deer" scale={1.1} facing={1.2} />
      <Animal position={[13, gardenHeight(13, -19), -19]} kind="lion" scale={1.15} facing={-0.8} />
      <Animal position={[-3.4, gardenHeight(-3.4, -18), -18]} kind="rabbit" scale={1} facing={0.6} />
      <Animal position={[6.5, gardenHeight(6.5, -24), -24]} kind="rabbit" scale={0.9} facing={-1.4} />

      {interactive ? (
        <>
          <Marker
            position={[4, gardenHeight(4, riverZ(4)) + 0.8, riverZ(4)]}
            onPick={pick('river')}
            onHover={hover('river')}
          />
          <Marker
            position={[-6.5, gardenHeight(-6.5, -17) + 0.8, -17]}
            onPick={pick('flowers')}
            onHover={hover('flowers')}
          />
          <Marker
            position={[13, gardenHeight(13, -19) + 1.5, -19]}
            onPick={pick('animals')}
            onHover={hover('animals')}
          />
        </>
      ) : null}

      <Birds count={quality.quality === 'spare' ? 8 : 16} radius={44} height={20} center={[0, 0, -26]} color="#2a2a22" size={0.7} />

      <Motes count={quality.dust} spread={70} height={26} size={0.1} color={palette.accent} opacity={mood >= 6 ? 0.25 : 0.5} react={0.5} />

      {/* the way back: cherubim suggested as light, never as figures */}
      {mood === 7 ? (
        <group position={[0, 0, -74]}>
          <Glow position={[0, 9, 0]} scale={60} color="#ffe3ac" opacity={0.35} />
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 7, 8, 0]} rotation={[0, side * 0.4, side * 0.16]}>
              <planeGeometry args={[5.5, 16]} />
              <meshBasicMaterial
                color="#ffe9bc"
                transparent
                opacity={0.14}
                side={THREE.DoubleSide}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          ))}
        </group>
      ) : null}

      {/* the promise: light on the eastern horizon */}
      {mood === 8 ? (
        <group position={[16, 0, -110]}>
          <Glow position={[0, 20, 0]} scale={90} color="#ffeccb" opacity={0.6} />
          <Glow position={[0, 16, 0]} scale={16} color="#fff8e6" opacity={0.85} />
        </group>
      ) : null}

    </>
  )
}
