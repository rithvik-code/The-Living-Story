import { useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Motes } from '../../creation/shared/Motes'
import { Starfield } from '../../creation/shared/Starfield'
import { Glow } from '../../creation/shared/Glow'
import { Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import { WorldShell, Person, Spot, JacobGrass, type JacobWorldProps } from './parts'
import { jabbokHeight, JABBOK_MOODS, JABBOK_LEVEL } from './terrain'

/**
 * The other side of the Jabbok: dark water, wind in the grass, and a figure of
 * light with no face. The text does not name the opponent, and neither does
 * this scene. It is a struggle, not a fight.
 */
function Presence({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null)
  const light = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    const time = state.clock.elapsedTime
    if (group.current) {
      group.current.position.y = 1.9 + Math.sin(time * 0.5) * 0.16
      group.current.rotation.y = Math.sin(time * 0.22) * 0.16
    }
    if (light.current) {
      light.current.intensity = 7 + Math.sin(time * 0.7) * 1.6
    }
  })

  return (
    <group position={[-1.2, 1.9, -20]}>
      <group ref={group}>
        <mesh>
          <capsuleGeometry args={[0.42, 1.5, 6, 12]} />
          <meshStandardMaterial
            color="#e8eef8"
            emissive={accent}
            emissiveIntensity={0.9}
            transparent
            opacity={0.5}
            roughness={0.4}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0, 0.62, 0]}>
          <sphereGeometry args={[0.3, 12, 10]} />
          <meshStandardMaterial color="#f4f8ff" emissive={accent} emissiveIntensity={0.7} transparent opacity={0.62} depthWrite={false} />
        </mesh>
        <Glow position={[0, 0.2, 0]} scale={9} color={accent} opacity={0.42} />
        <pointLight ref={light} color={accent} intensity={7} distance={22} decay={2} />
      </group>
    </group>
  )
}

/** The fund of the river: slow, dark water with a moving surface. */
function River({ accent }: { accent: string }) {
  const mesh = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.position.y = JABBOK_LEVEL + Math.sin(state.clock.elapsedTime * 0.4) * 0.03
  })

  return (
    <group>
      <mesh ref={mesh} position={[2, JABBOK_LEVEL, -20]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 120, 1, 1]} />
        <meshStandardMaterial
          color="#16222c"
          emissive={accent}
          emissiveIntensity={0.06}
          roughness={0.16}
          metalness={0.5}
          transparent
          opacity={0.94}
        />
      </mesh>
      <Glow position={[2, JABBOK_LEVEL + 0.4, -26]} scale={16} color={accent} opacity={0.14} />
    </group>
  )
}

export function JabbokWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JacobWorldProps) {
  const quality = useQuality()
  const palette = JABBOK_MOODS[Math.min(2, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const dawn = mood >= 2

  const jacob: [number, number, number] = [2.6, jabbokHeight(2.6, -19), -19]
  const ford: [number, number, number] = [2, JABBOK_LEVEL + 0.3, -24]

  return (
    <>
      <WorldShell palette={palette} heightAt={jabbokHeight} waterLevel={JABBOK_LEVEL} night={!dawn} />

      <Starfield count={high ? 2000 : 1200} radius={320} size={1.6} opacity={dawn ? 0.4 : 0.9} />

      <River accent={palette.accent} />
      <Presence accent={palette.accent} />

      <Trees
        count={high ? 24 : 14}
        spread={270}
        heightAt={jabbokHeight}
        waterLevel={JABBOK_LEVEL}
        scale={0.9}
        canopy={dawn ? '#4a4a2a' : '#22261c'}
        trunk="#2c2418"
        seed={97}
        crownScale={1.1}
        avoid={(x, z) => Math.abs(x - 2) < 18 && z > -60 && z < 0}
      />

      <JacobGrass
        heightAt={jabbokHeight}
        count={high ? 520 : 280}
        spread={300}
        color={dawn ? '#efe3b2' : '#a3a181'}
        night={!dawn}
        height={0.5}
        seed={257}
        avoid={(x, z) => Math.abs(x - 2) < 9 && z > -60 && z < 14}
      />

      <Rocks heightAt={jabbokHeight} count={high ? 52 : 30} spread={270} seed={401} color={dawn ? '#6a6248' : '#2e2e26'} />

      <Person
        position={jacob}
        profile="jacob"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#b98a63"
        cloth="#a89070"
        hair="#3a2a1c"
        facing={-0.6}
        scale={0.94}
      />

      {dawn ? <Glow position={[0, 20, -150]} scale={66} color={palette.accent} opacity={0.36} /> : null}

      {interactive ? (
        <>
          <Spot position={[-1.2, 4.6, -20]} id="wrestling" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[ford[0], ford[1] + 1.9, ford[2]]} id="peniel" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds
        count={dawn ? 9 : 6}
        spread={340}
        height={dawn ? 70 : 92}
        scale={2}
        color={dawn ? '#c9bda4' : '#3a4250'}
        opacity={dawn ? 0.3 : 0.26}
        speed={0.55}
      />

      <Motes count={quality.dust} spread={120} height={46} size={0.13} color={palette.accent} opacity={0.4} react={0.6} />
    </>
  )
}
