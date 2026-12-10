import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Motes } from '../../creation/shared/Motes'
import { Starfield } from '../../creation/shared/Starfield'
import { Glow } from '../../creation/shared/Glow'
import { Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import { WorldShell, Person, Spot, JacobGrass, StandingStone, type JacobWorldProps } from './parts'
import { bethelHeight, BETHEL_MOODS, BETHEL_LEVEL } from './terrain'

const STEPS = 30
const BASE: [number, number, number] = [0, 0, -40]
const RISE = 2.15
const DRIFT = 0.42

/** The stairway: a monumental structure from the ground into the sky. */
function Ladder({ accent, bright }: { accent: string; bright: boolean }) {
  const steps = useMemo(
    () =>
      Array.from({ length: STEPS }, (_, i) => {
        const t = i / (STEPS - 1)
        return {
          p: [BASE[0] + Math.sin(t * 2.4) * 1.4, BASE[1] + 1.2 + i * RISE, BASE[2] - i * DRIFT] as [number, number, number],
          w: 3.6 - t * 1.2,
        }
      }),
    [],
  )

  return (
    <group>
      {steps.map((step, i) => (
        <mesh key={i} position={step.p} castShadow={i < 8}>
          <boxGeometry args={[step.w, 0.42, 1.5]} />
          <meshStandardMaterial
            color={i > STEPS - 6 ? '#c9c2b0' : '#8f8874'}
            roughness={0.9}
            flatShading
            emissive={accent}
            emissiveIntensity={bright ? 0.05 + (i / STEPS) * 0.22 : 0.03}
          />
        </mesh>
      ))}

      {/* the two rails, read as light rather than timber */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[BASE[0] + side * 1.9, BASE[1] + STEPS * RISE * 0.5, BASE[2] - STEPS * DRIFT * 0.5]} rotation={[0.19, 0, 0]}>
          <boxGeometry args={[0.1, STEPS * RISE, 0.1]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} transparent opacity={0.35} />
        </mesh>
      ))}

      <Glow position={[BASE[0], BASE[1] + STEPS * RISE + 4, BASE[2] - STEPS * DRIFT]} scale={bright ? 46 : 30} color={accent} opacity={0.34} />
    </group>
  )
}

/** Angels: points of light that move along the stairway, never depicted as people. */
function Angels({ count, accent }: { count: number; accent: string }) {
  const group = useRef<THREE.Group>(null)
  const items = useRef<Array<THREE.Group | null>>([])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    items.current.forEach((item, i) => {
      if (!item) return
      const t = ((time * 0.045 + i / count) % 1 + 1) % 1
      const up = i % 2 === 0
      const k = up ? t : 1 - t
      item.position.set(
        BASE[0] + Math.sin(k * 2.4) * 1.4 + Math.sin(time * 0.6 + i) * 1.1,
        BASE[1] + 1.6 + k * (STEPS * RISE),
        BASE[2] - k * STEPS * DRIFT + Math.cos(time * 0.5 + i) * 0.8,
      )
      const scale = 0.7 + Math.sin(time * 0.8 + i * 1.3) * 0.12
      item.scale.setScalar(scale)
    })
  })

  return (
    <group ref={group}>
      {Array.from({ length: count }, (_, i) => (
        <group
          key={i}
          ref={(node) => {
            items.current[i] = node
          }}
        >
          <Glow position={[0, 0, 0]} scale={5.4} color={accent} opacity={0.5} />
          <mesh>
            <sphereGeometry args={[0.26, 10, 8]} />
            <meshBasicMaterial color="#fff6e0" />
          </mesh>
          <pointLight color={accent} intensity={4} distance={14} decay={2} />
        </group>
      ))}
    </group>
  )
}

/**
 * Bethel: a flat place, a stone, and a stairway between earth and heaven.
 * God is not depicted. The angels are points of light, and the ladder is a
 * structure of light and stone, not a reconstruction.
 */
export function BethelWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JacobWorldProps) {
  const quality = useQuality()
  const palette = BETHEL_MOODS[Math.min(3, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const dream = mood === 1
  const dawn = mood >= 2

  const stone: [number, number, number] = [0, bethelHeight(0, -22), -22]
  const jacob: [number, number, number] = [2.2, bethelHeight(2.2, -24), -24]

  return (
    <>
      <WorldShell palette={palette} heightAt={bethelHeight} waterLevel={BETHEL_LEVEL} night={!dawn} />

      <Starfield count={high ? 2800 : 1600} radius={340} size={1.7} opacity={dawn ? 0.35 : 0.95} rotate={0.003} />

      <Trees
        count={high ? 14 : 8}
        spread={260}
        heightAt={bethelHeight}
        waterLevel={BETHEL_LEVEL}
        scale={0.8}
        canopy={dawn ? '#5a5a30' : '#2e2e1e'}
        trunk="#33291c"
        seed={83}
        crownScale={1}
        avoid={(x, z) => Math.abs(x) < 18 && z > -50 && z < -10}
      />

      <JacobGrass
        heightAt={bethelHeight}
        count={high ? 300 : 180}
        spread={280}
        color={dawn ? '#efe3b2' : '#b3ab88'}
        night={!dawn}
        height={0.5}
        seed={223}
        avoid={(x, z) => Math.abs(x) < 12 && z > -48 && z < 14}
      />

      <Rocks heightAt={bethelHeight} count={high ? 30 : 18} spread={260} seed={373} color={dawn ? '#7d7258' : '#3a362c'} />

      <Ladder accent={palette.accent} bright={dream} />
      <Angels count={high ? 7 : 5} accent={palette.accent} />

      <StandingStone position={stone} height={2.2} accent={palette.accent} glow={dream || dawn} />

      <Person
        position={jacob}
        profile="jacob"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#b98a63"
        cloth="#a89070"
        hair="#3a2a1c"
        facing={-0.4}
        scale={0.94}
      />

      {interactive ? (
        <>
          <Spot position={[BASE[0], BASE[1] + 3.4, BASE[2]]} id="ladder" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[stone[0], stone[1] + 2.8, stone[2]]} id="stone-bethel" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds
        count={dream ? 6 : 8}
        spread={340}
        height={dream ? 96 : 78}
        scale={2.2}
        color={dream ? '#5a6478' : '#c9bda4'}
        opacity={dream ? 0.3 : 0.26}
        speed={0.4}
      />

      <Motes count={quality.dust} spread={130} height={60} size={0.14} color={palette.accent} opacity={0.42} react={0.7} />
    </>
  )
}
