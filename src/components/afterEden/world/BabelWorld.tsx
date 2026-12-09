import { useMemo } from 'react'
import * as THREE from 'three'
import { Terrain } from '../../creation/shared/Terrain'
import { SkyDome } from '../../creation/shared/SkyDome'
import { Clouds } from '../../creation/shared/Clouds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { useQuality } from '../../../lib/hooks/useQuality'
import { makeNoise } from '../../creation/shared/noise'
import { setHover } from '../../../lib/afterEden/afterEdenStore'
import { Instanced, Marker } from './common'
import { babelHeight, BABEL_MOODS } from './terrain'

interface WorldProps {
  mood: number
  interactive?: boolean
  onDiscover?: (id: string) => void
  onProfile?: (id: 'cain' | 'abel' | 'noah' | 'enoch') => void
  onHover?: (id: string | null) => void
}

const TOWER: [number, number] = [0, -84]

/** The city of Sennaar and its tower: brick, dust, and a great deal of work. */
export function BabelWorld({ mood, interactive = false, onDiscover, onHover }: WorldProps) {
  const quality = useQuality()
  const palette = BABEL_MOODS[Math.min(4, Math.max(0, mood))]
  const high = quality.quality === 'high'

  const brick = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#b99a6b', roughness: 1, flatShading: true }),
    [],
  )
  const brickDark = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#a1835a', roughness: 1, flatShading: true }),
    [],
  )
  const roof = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#8e7350', roughness: 1, flatShading: true }),
    [],
  )
  const wood = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#7a5f3e', roughness: 1, flatShading: true }),
    [],
  )
  const cloth = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#c8694f', roughness: 1, side: THREE.DoubleSide }),
    [],
  )

  const houses = useMemo(() => {
    const random = makeNoise(821)
    const list: Array<{ p: [number, number, number]; s: [number, number, number]; rot: number; color?: string }> = []
    for (let i = 0; i < 150; i += 1) {
      const x = (random(i * 0.37, 2.1) - 0.5) * 260
      const z = (random(5.3, i * 0.23) - 0.5) * 230 - 20
      const distance = Math.hypot(x - TOWER[0], z - TOWER[1])
      if (distance < 38) continue
      if (Math.abs(x) < 12 && z > -100 && z < 20) continue
      const w = 5 + random(i * 0.9, 4.4) * 5
      const h = 4 + random(i * 1.3, 7.7) * 5
      list.push({
        p: [x, babelHeight(x, z), z],
        s: [w, h, w * (0.8 + random(i * 0.4, 1.9) * 0.5)],
        rot: random(i * 0.6, 8.8) * 6.28,
        color: random(i * 1.7, 3.3) > 0.5 ? '#c3a472' : '#ad8f62',
      })
    }
    return list
  }, [])

  const roofs = useMemo(
    () =>
      houses.map((house) => ({
        p: [house.p[0], house.p[1] + house.s[1], house.p[2]] as [number, number, number],
        s: [house.s[0] * 1.06, 0.7, house.s[2] * 1.06] as [number, number, number],
        rot: house.rot,
      })),
    [houses],
  )

  const towerBase = babelHeight(TOWER[0], TOWER[1])
  const tiers = useMemo(() => {
    const list: Array<{ p: [number, number, number]; s: [number, number, number] }> = []
    const widths = [48, 42, 36, 30, 24, 18, 12]
    widths.forEach((width, index) => {
      list.push({
        p: [0, towerBase + index * 5.4 + 2.7, 0],
        s: [width, 5.4, width * 0.82],
      })
    })
    return list
  }, [towerBase])

  const stairs = useMemo(() => {
    const list: Array<{ p: [number, number, number]; s: [number, number, number]; rot: number }> = []
    for (let i = 0; i < 7; i += 1) {
      const z = 18.5 - i * 2.6
      list.push({
        p: [0, towerBase + i * 5.4 + 1.4, z],
        s: [7, 1.1, 4.6],
        rot: 0.06,
      })
    }
    return list
  }, [towerBase])

  const scaffolding = useMemo(() => {
    const random = makeNoise(307)
    const list: Array<{ p: [number, number, number]; s: [number, number, number] }> = []
    for (let i = 0; i < 90; i += 1) {
      const tier = Math.floor(random(i * 0.7, 1.4) * 6)
      const width = [48, 42, 36, 30, 24, 18, 12][tier]
      const side = i % 2 === 0 ? -1 : 1
      list.push({
        p: [side * (width / 2 + 1.4), towerBase + tier * 5.4 + 2.4, (random(2.2, i * 0.4) - 0.5) * width * 0.8],
        s: [0.34, 7.5, 0.34],
      })
      if (i % 3 === 0) {
        list.push({
          p: [side * (width / 2 + 1.4), towerBase + tier * 5.4 + 6.4, (random(2.2, i * 0.4) - 0.5) * width * 0.6],
          s: [0.3, 0.3, width * 0.75],
        })
      }
    }
    return list
  }, [towerBase])

  const workers = useMemo(() => {
    const random = makeNoise(917)
    const list: Array<{ p: [number, number, number]; s: [number, number, number]; rot: number }> = []
    for (let i = 0; i < 240; i += 1) {
      const x = (random(i * 0.41, 3.7) - 0.5) * 150
      const z = (random(6.1, i * 0.31) - 0.5) * 150 - 40
      if (Math.hypot(x, z - TOWER[1]) < 26) continue
      list.push({
        p: [x, babelHeight(x, z), z],
        s: [0.55, 1.5, 0.55],
        rot: random(i * 0.9, 2.4) * 6.28,
      })
    }
    return list
  }, [])

  const awnings = useMemo(() => {
    const random = makeNoise(611)
    const list: Array<{ p: [number, number, number]; s: [number, number, number]; rot: number; color: string }> = []
    for (let i = 0; i < 26; i += 1) {
      const x = (random(i * 0.6, 4.1) - 0.5) * 130
      const z = (random(1.7, i * 0.5) - 0.5) * 110 - 10
      if (Math.hypot(x, z - TOWER[1]) < 34) continue
      list.push({
        p: [x, babelHeight(x, z) + 2.6, z],
        s: [5, 0.16, 5],
        rot: random(i * 1.1, 7.3) * 6.28,
        color: ['#c8694f', '#d8b269', '#a85a44', '#c9a05a'][i % 4],
      })
    }
    return list
  }, [])

  const pick = (id: string) => () => onDiscover?.(id)
  const hover = (id: string) => (over: boolean) => {
    const value = over ? id : null
    setHover(value)
    onHover?.(value)
  }

  const boxGeometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])
  const workerGeometry = useMemo(() => {
    const geo = new THREE.CapsuleGeometry(0.26, 0.9, 3, 6)
    geo.translate(0, 0.85, 0)
    return geo
  }, [])

  const escapees = useMemo(() => {
    const list: Array<{ p: [number, number, number]; s: number }> = []
    for (let i = 0; i < 40; i += 1) {
      const angle = (i / 40) * Math.PI * 2
      const r = 90 + (i % 5) * 12
      const x = Math.cos(angle) * r
      const z = Math.sin(angle) * r - 40
      list.push({ p: [x, babelHeight(x, z), z], s: 1.1 })
    }
    return list
  }, [])

  return (
    <>
      <color attach="background" args={[palette.fog]} />
      <fogExp2 attach="fog" args={[palette.fog, palette.fogDensity]} />

      <SkyDome
        top={palette.skyTop}
        bottom={palette.skyBottom}
        glow={palette.accent}
        glowDir={[palette.sunPosition[0] / 110, 0.16, -1]}
        glowStrength={mood === 4 ? 2 : 1.2}
        radius={640}
      />

      <hemisphereLight args={[palette.hemiSky, palette.hemiGround, palette.hemiIntensity]} />
      <directionalLight position={palette.sunPosition} color={palette.sun} intensity={palette.sunIntensity} />
      <ambientLight intensity={0.24} color={palette.hemiSky} />

      <Glow
        position={[palette.sunPosition[0] * 0.4, 44, palette.sunPosition[2] - 80]}
        scale={palette.glowScale}
        color={palette.accent}
        opacity={mood === 4 ? 0.6 : 0.4}
      />

      <Terrain
        size={760}
        segments={130}
        heightAt={babelHeight}
        colors={palette.ground}
        waterLevel={-30}
      />

      <mesh position={[0, babelHeight(0, -20) + 0.12, -20]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[120, 48]} />
        <meshStandardMaterial color="#c0a270" roughness={1} />
      </mesh>

      <Instanced geometry={boxGeometry} material={brick} placements={houses} tint="#ffffff" />
      <Instanced geometry={boxGeometry} material={roof} placements={roofs} />
      <Instanced geometry={boxGeometry} material={wood} placements={scaffolding} />
      <Instanced geometry={workerGeometry} material={brickDark} placements={workers} />
      <Instanced geometry={boxGeometry} material={cloth} placements={awnings} />

      {/* the tower */}
      <group
        position={[TOWER[0], 0, TOWER[1]]}
        onClick={
          interactive
            ? (event) => {
                event.stopPropagation()
                onDiscover?.('tower')
              }
            : undefined
        }
        onPointerOver={
          interactive
            ? (event) => {
                event.stopPropagation()
                setHover('tower')
                onHover?.('tower')
              }
            : undefined
        }
        onPointerOut={interactive ? () => setHover(null) : undefined}
      >
        {tiers.map((tier, index) => (
          <mesh key={index} position={tier.p} castShadow>
            <boxGeometry args={tier.s} />
            <meshStandardMaterial color={index % 2 === 0 ? '#b99a6b' : '#ae8f61'} roughness={1} flatShading />
          </mesh>
        ))}
        {stairs.map((stair, index) => (
          <mesh key={index} position={stair.p} rotation={[stair.rot, 0, 0]}>
            <boxGeometry args={stair.s} />
            <meshStandardMaterial color="#a9a083" roughness={1} flatShading />
          </mesh>
        ))}
        {/* the shrine on the summit */}
        <mesh position={[0, towerBase + 7 * 5.4 + 2.2, 0]}>
          <boxGeometry args={[9, 4.4, 8]} />
          <meshStandardMaterial color="#c8a875" roughness={1} flatShading />
        </mesh>
        <mesh position={[0, towerBase + 7 * 5.4 + 4.9, 0]}>
          <boxGeometry args={[6, 1, 5.4]} />
          <meshStandardMaterial color="#8e7350" roughness={1} flatShading />
        </mesh>
        <Glow position={[0, towerBase + 7 * 5.4 + 7, 0]} scale={14} color="#ffe3ae" opacity={0.35} />
      </group>

      <Clouds
        count={mood === 4 ? 6 : 9}
        spread={600}
        height={110}
        scale={2.8}
        color={mood === 3 ? '#a98f6c' : '#f0dcb6'}
        opacity={mood === 3 ? 0.45 : 0.26}
        speed={0.4}
      />

      <Motes
        count={quality.dust}
        spread={220}
        height={60}
        size={0.16}
        color={palette.accent}
        opacity={0.55}
        react={0.4}
      />

      {interactive ? (
        <>
          <Marker
            position={[TOWER[0], towerBase + 8, TOWER[1] + 22]}
            onPick={pick('tower')}
            onHover={hover('tower')}
          />
          <Marker
            position={[40, babelHeight(40, -26) + 1.4, -26]}
            onPick={pick('city')}
            onHover={hover('city')}
          />
        </>
      ) : null}

      {/* the horizon the story is moving toward */}
      {mood === 4 ? (
        <group position={[22, 12, -250]}>
          <Glow position={[0, 6, 0]} scale={80} color="#fff0c8" opacity={0.55} />
        </group>
      ) : null}

      {/* groups of people leaving the city, at the dispersion */}
      {mood >= 3 ? (
        <Instanced geometry={workerGeometry} material={brickDark} placements={escapees} />
      ) : null}
    </>
  )
}
