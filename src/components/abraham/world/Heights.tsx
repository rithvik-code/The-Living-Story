import { useMemo } from 'react'
import * as THREE from 'three'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { Starfield } from '../../creation/shared/Starfield'
import { DryGrass, Rocks, Monolith } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import { WorldShell, Person, Spot, Altar, type WorldProps } from './parts'
import {
  starsHeight,
  STARS_MOODS,
  STARS_LEVEL,
  moriahHeight,
  MORIAH_MOODS,
  MORIAH_LEVEL,
} from './terrain'

/* ---------------- The stars, and the covenant ---------------- */

export function StarsWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: WorldProps) {
  const quality = useQuality()
  const palette = STARS_MOODS[Math.min(1, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const abram: [number, number, number] = [0, starsHeight(0, -14), -14]

  /* The divided animals are suggested by two rows of low stones. */
  const stones = useMemo(() => {
    const list: Array<[number, number]> = []
    for (let i = 0; i < 7; i += 1) {
      list.push([-3.4, -20 - i * 1.5])
      list.push([3.4, -20 - i * 1.5])
    }
    return list
  }, [])

  return (
    <>
      <WorldShell palette={palette} heightAt={starsHeight} waterLevel={STARS_LEVEL} night />

      <Starfield count={high ? 2600 : 1500} radius={340} size={1.7} opacity={0.95} rotate={0.003} />

      <DryGrass
        heightAt={starsHeight}
        count={high ? 320 : 180}
        spread={260}
        color="#6a6440"
        height={0.7}
        seed={211}
        avoid={(x, z) => Math.abs(x) < 10 && z > -30 && z < -6}
      />

      <Rocks heightAt={starsHeight} count={high ? 26 : 16} spread={240} seed={809} color="#4a4638" />

      <Trees
        count={high ? 8 : 5}
        spread={240}
        heightAt={starsHeight}
        waterLevel={STARS_LEVEL}
        scale={0.9}
        canopy="#2f3a28"
        trunk="#3a2f22"
        seed={97}
        crownScale={1.1}
        avoid={(x, z) => Math.abs(x) < 18 && z > -30 && z < 0}
      />

      <Person
        position={abram}
        profile="abraham"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#a97c52"
        cloth="#7d6141"
        hair="#2a1c14"
        facing={0.2}
      />

      {mood === 1 ? (
        <>
          {stones.map(([x, z], i) => (
            <Monolith key={i} position={[x, starsHeight(x, z), z]} height={0.5} color="#4a4436" />
          ))}
          {/* the smoking furnace and the lamp of fire, passing between the pieces */}
          <group position={[0, starsHeight(0, -26) + 1.2, -26]}>
            <Glow position={[0, 0, 0]} scale={16} color="#ffb070" opacity={0.4} />
            <mesh>
              <sphereGeometry args={[0.5, 10, 8]} />
              <meshBasicMaterial color="#ffd9a0" transparent opacity={0.7} />
            </mesh>
            <pointLight color="#ffb070" intensity={26} distance={26} decay={2} />
          </group>
          <group position={[0, starsHeight(0, -34) + 0.8, -34]}>
            <Glow position={[0, 0, 0]} scale={9} color="#ffe8c0" opacity={0.5} />
          </group>
        </>
      ) : null}

      {interactive ? (
        <>
          <Spot position={[abram[0], abram[1] + 2.6, abram[2]]} id="abram" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[0, starsHeight(0, -26) + 3, -26]} id="stars" onDiscover={onDiscover} onHover={onHover} />
          {mood === 1 ? (
            <Spot position={[0, starsHeight(0, -30) + 2.4, -30]} id="covenant-fire" onDiscover={onDiscover} onHover={onHover} />
          ) : null}
        </>
      ) : null}

      <Clouds count={4} spread={320} height={90} scale={1.5} color="#2a3446" opacity={0.3} speed={0.35} />

      <Motes count={quality.dust} spread={120} height={44} size={0.12} color={palette.accent} opacity={0.5} react={0.4} />
    </>
  )
}

/* ---------------- Moriah: the mountain road and the altar ---------------- */

export function MoriahWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: WorldProps) {
  const quality = useQuality()
  const palette = MORIAH_MOODS[Math.min(2, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const abraham: [number, number, number] = [-1.4, moriahHeight(-1.4, -20), -20]
  const isaac: [number, number, number] = [1.2, moriahHeight(1.2, -21.4), -21.4]
  const altar: [number, number, number] = [0, moriahHeight(0, -30), -30]
  const ram: [number, number, number] = [6.4, moriahHeight(6.4, -33), -33]
  const donkey: [number, number, number] = [-8, moriahHeight(-8, -8), -8]

  return (
    <>
      <WorldShell palette={palette} heightAt={moriahHeight} waterLevel={MORIAH_LEVEL} />

      <DryGrass
        heightAt={moriahHeight}
        count={high ? 460 : 260}
        spread={280}
        color="#8a7a4e"
        height={0.8}
        seed={223}
        avoid={(x, z) => Math.abs(x) < 12 && z > -36 && z < -6}
      />

      <Rocks heightAt={moriahHeight} count={high ? 54 : 32} spread={280} seed={907} color="#7a6d52" />

      <Trees
        count={high ? 14 : 9}
        spread={260}
        heightAt={moriahHeight}
        waterLevel={MORIAH_LEVEL}
        scale={0.9}
        canopy="#4a5230"
        trunk="#463828"
        seed={101}
        crownScale={1.1}
        avoid={(x, z) => Math.abs(x) < 16 && z > -36 && z < 0}
      />

      <Altar position={altar} height={1.2} glow={mood >= 1} accent={palette.accent} />

      {/* the wood, laid in order */}
      <group position={[altar[0], altar[1] + 1.35, altar[2]]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[0, i * 0.12, 0]} rotation={[0, i * 0.4, 0]}>
            <boxGeometry args={[1.6 - i * 0.2, 0.1, 0.16]} />
            <meshStandardMaterial color="#5a4630" roughness={1} />
          </mesh>
        ))}
      </group>

      <Person
        position={abraham}
        profile="abraham"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#a97c52"
        cloth="#7d6141"
        hair="#2a1c14"
        facing={0.3}
      />
      <Person
        position={isaac}
        profile="isaac"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#b98a63"
        cloth="#c9b48a"
        hair="#3a2a1c"
        facing={-0.3}
        scale={0.8}
      />

      {/* the ram, caught in the thicket */}
      {mood >= 1 ? (
        <group position={ram}>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[Math.cos(i * 2.1) * 0.7, 0.5 + i * 0.2, Math.sin(i * 2.1) * 0.7]}>
              <dodecahedronGeometry args={[0.6, 0]} />
              <meshStandardMaterial color="#5a5230" roughness={1} flatShading />
            </mesh>
          ))}
          <mesh position={[0, 0.6, 0]} rotation={[0, 0.4, 0]}>
            <capsuleGeometry args={[0.28, 0.5, 4, 8]} />
            <meshStandardMaterial color="#d8cfb8" roughness={1} flatShading />
          </mesh>
          <mesh position={[0.36, 0.8, 0]}>
            <sphereGeometry args={[0.16, 8, 6]} />
            <meshStandardMaterial color="#c9bfa6" roughness={1} />
          </mesh>
          {[-0.2, 0.2].map((x) => (
            <mesh key={x} position={[x, 0.95, 0]} rotation={[0, 0, x > 0 ? -0.5 : 0.5]}>
              <torusGeometry args={[0.12, 0.03, 6, 10]} />
              <meshStandardMaterial color="#8a7a5e" roughness={1} />
            </mesh>
          ))}
          <Glow position={[0, 1.4, 0]} scale={5} color={palette.accent} opacity={0.35} />
        </group>
      ) : null}

      {/* the ass and the two young men, left at the foot of the road */}
      {mood === 0 ? (
        <group position={donkey}>
          <mesh position={[0, 0.9, 0]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.34, 0.9, 4, 8]} />
            <meshStandardMaterial color="#7a6a52" roughness={1} flatShading />
          </mesh>
          <mesh position={[0.7, 1.2, 0]}>
            <boxGeometry args={[0.4, 0.24, 0.24]} />
            <meshStandardMaterial color="#7a6a52" roughness={1} flatShading />
          </mesh>
          {[
            [-0.4, 0.3],
            [0.4, 0.3],
            [-0.4, -0.3],
            [0.4, -0.3],
          ].map(([x, z], i) => (
            <mesh key={i} position={[x, 0.3, z]}>
              <cylinderGeometry args={[0.06, 0.05, 0.6, 5]} />
              <meshStandardMaterial color="#5a4a34" roughness={1} />
            </mesh>
          ))}
        </group>
      ) : null}

      {interactive ? (
        <>
          <Spot position={[abraham[0], abraham[1] + 2.6, abraham[2]]} id="abram" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[altar[0], altar[1] + 3, altar[2]]} id="altar-moriah" onDiscover={onDiscover} onHover={onHover} />
          {mood >= 1 ? (
            <Spot position={[ram[0], ram[1] + 2.2, ram[2]]} id="ram" onDiscover={onDiscover} onHover={onHover} />
          ) : null}
        </>
      ) : null}

      <Clouds count={mood >= 2 ? 6 : 9} spread={340} height={mood >= 2 ? 80 : 66} scale={1.8} color={mood >= 2 ? '#efe0c2' : '#6d6b62'} opacity={0.35} speed={0.5} />

      <Birds count={quality.quality === 'spare' ? 3 : 8} radius={62} height={30} center={[0, 0, -40]} color="#2b2820" size={0.85} />

      <Motes count={quality.dust} spread={120} height={40} size={0.13} color={palette.accent} opacity={0.42} react={0.5} />
    </>
  )
}
