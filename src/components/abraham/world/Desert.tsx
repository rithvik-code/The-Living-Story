import { useMemo } from 'react'
import * as THREE from 'three'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { DryGrass, Rocks, Monolith } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import { WorldShell, Person, Spot, Altar, Tent, Well, Town, type WorldProps } from './parts'
import {
  wildernessHeight,
  WILDERNESS_MOODS,
  WILDERNESS_LEVEL,
  mamreHeight,
  MAMRE_MOODS,
  MAMRE_LEVEL,
  salemHeight,
  SALEM_MOODS,
  SALEM_LEVEL,
} from './terrain'

/* ---------------- Hagar in the wilderness ---------------- */

export function WildernessWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: WorldProps) {
  const quality = useQuality()
  const palette = WILDERNESS_MOODS[Math.min(2, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const hagar: [number, number, number] = [0, wildernessHeight(0, -16), -16]
  const ishmael: [number, number, number] = [2.2, wildernessHeight(2.2, -18), -18]
  const spring: [number, number, number] = [6, wildernessHeight(6, -24), -24]
  const bush: [number, number, number] = [-5, wildernessHeight(-5, -22), -22]

  return (
    <>
      <WorldShell palette={palette} heightAt={wildernessHeight} waterLevel={WILDERNESS_LEVEL} />

      <DryGrass
        heightAt={wildernessHeight}
        count={high ? 420 : 240}
        spread={300}
        color="#a89a5e"
        height={0.7}
        seed={151}
        avoid={(x, z) => Math.abs(x) < 12 && z > -28 && z < -8}
      />

      <Rocks
        heightAt={wildernessHeight}
        count={high ? 52 : 30}
        spread={300}
        seed={503}
        color="#9a8862"
      />

      <Trees
        count={high ? 10 : 6}
        spread={260}
        heightAt={wildernessHeight}
        waterLevel={WILDERNESS_LEVEL}
        scale={0.8}
        canopy="#6a6a3a"
        trunk="#5a4a30"
        seed={67}
        crownScale={1}
        avoid={(x, z) => Math.abs(x) < 20 && z > -30 && z < 0}
      />

      {/* the spring, and the bush under which the boy is laid */}
      <Well position={spring} accent={palette.accent} />
      <group position={bush}>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.3) * 0.8, 0.5 + (i % 2) * 0.3, Math.sin(i * 1.3) * 0.8]}>
            <dodecahedronGeometry args={[0.7, 0]} />
            <meshStandardMaterial color={mood === 0 ? '#6a6a3a' : '#7a7444'} roughness={1} flatShading />
          </mesh>
        ))}
        {mood === 0 ? <Glow position={[0, 1.6, 0]} scale={7} color={palette.accent} opacity={0.35} /> : null}
      </group>

      <Person
        position={hagar}
        profile="hagar"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#b98a63"
        cloth="#c9b48a"
        hair="#2c2019"
        facing={0.7}
      />

      {mood >= 1 ? (
        <Person
          position={ishmael}
          profile="ishmael"
          interactive={interactive}
          onProfile={onProfile}
          onHover={onHover}
          skin="#b98a63"
          cloth="#a89a7a"
          hair="#2c2019"
          facing={-0.4}
          scale={0.62}
        />
      ) : null}

      {/* the angel is a light and a voice, never a figure */}
      {mood === 0 ? (
        <group position={[0, 8, -60]}>
          <Glow position={[0, 0, 0]} scale={30} color="#ffe8c0" opacity={0.26} />
        </group>
      ) : null}

      {interactive ? (
        <>
          <Spot position={[hagar[0], hagar[1] + 2.6, hagar[2]]} id="hagar" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[spring[0], spring[1] + 2.8, spring[2]]} id="well-hagar" onDiscover={onDiscover} onHover={onHover} />
          {mood >= 1 ? (
            <Spot position={[ishmael[0], ishmael[1] + 2.2, ishmael[2]]} id="ishmael" onDiscover={onDiscover} onHover={onHover} />
          ) : null}
        </>
      ) : null}

      <Clouds count={5} spread={340} height={84} scale={1.6} color="#efe0c2" opacity={0.22} speed={0.45} />

      <Birds count={quality.quality === 'spare' ? 3 : 7} radius={58} height={26} center={[0, 0, -40]} color="#3a3226" size={0.8} />

      <Motes count={quality.dust} spread={130} height={40} size={0.14} color={palette.accent} opacity={0.5} react={0.6} />
    </>
  )
}

/* ---------------- Mamre: the tent, the oaks, the visitors ---------------- */

export function MamreWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: WorldProps) {
  const quality = useQuality()
  const palette = MAMRE_MOODS[Math.min(7, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const night = mood === 5 || mood === 7

  const tent: [number, number, number] = [-6, mamreHeight(-6, -26), -26]
  const abraham: [number, number, number] = [0, mamreHeight(0, -14), -14]
  const sarah: [number, number, number] = [-4.4, mamreHeight(-4.4, -24), -24]
  const visitors: Array<[number, number]> = [
    [3.2, -20],
    [5.4, -21.4],
    [7.4, -19.6],
  ]
  const table: [number, number, number] = [5.2, mamreHeight(5.2, -18), -18]
  const cave: [number, number, number] = [-14, mamreHeight(-14, -34), -34]

  const oaks = useMemo(
    () =>
      [
        [-14, -30],
        [14, -34],
        [18, -22],
        [-18, -20],
      ] as Array<[number, number]>,
    [],
  )

  return (
    <>
      <WorldShell palette={palette} heightAt={mamreHeight} waterLevel={MAMRE_LEVEL} night={night} />

      <Trees
        count={high ? 34 : 20}
        spread={280}
        heightAt={mamreHeight}
        waterLevel={MAMRE_LEVEL}
        scale={1.5}
        canopy={night ? '#3f4a30' : '#5e6236'}
        trunk="#463828"
        seed={71}
        crownScale={1.9}
        avoid={(x, z) => Math.abs(x) < 16 && z > -30 && z < -6}
      />

      <DryGrass
        heightAt={mamreHeight}
        count={high ? 700 : 380}
        spread={280}
        color={night ? '#6a6440' : '#a4995d'}
        height={0.9}
        seed={173}
        avoid={(x, z) => Math.abs(x) < 12 && z > -30 && z < -6}
      />

      <Rocks heightAt={mamreHeight} count={high ? 34 : 20} spread={260} seed={601} color={night ? '#5a5648' : '#847a62'} />

      {oaks.map(([x, z], i) => (
        <Monolith key={i} position={[x, mamreHeight(x, z), z]} height={0.6} color="#5a4a34" />
      ))}

      <Tent position={tent} scale={1.1} cloth={night ? '#5a4f3c' : '#8a7a5e'} />

      {/* the meal under the tree */}
      <group position={table}>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[2.4, 0.12, 1.4]} />
          <meshStandardMaterial color="#8a7a5e" roughness={1} flatShading />
        </mesh>
        {[-1, 1].map((x) =>
          [-0.5, 0.5].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 0.24, z]}>
              <cylinderGeometry args={[0.06, 0.07, 0.5, 5]} />
              <meshStandardMaterial color="#5a4a34" roughness={1} />
            </mesh>
          )),
        )}
        {[
          [0, 0.62, 0],
          [0.5, 0.62, 0.2],
          [-0.5, 0.62, -0.2],
        ].map((p, i) => (
          <mesh key={i} position={p as [number, number, number]}>
            <sphereGeometry args={[0.18, 8, 6]} />
            <meshStandardMaterial color="#d8c49a" roughness={0.9} />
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
        facing={0.6}
      />

      {mood >= 2 && mood <= 4 ? (
        <>
          {visitors.map(([x, z], i) => (
            <Person
              key={i}
              position={[x, mamreHeight(x, z), z]}
              profile="visitors"
              interactive={interactive}
              onProfile={onProfile}
              onHover={onHover}
              skin="#b98a63"
              cloth={i === 1 ? '#c9b48a' : '#a89a7a'}
              hair="#3a2a1c"
              facing={-0.6}
              scale={0.96}
            />
          ))}
        </>
      ) : null}

      {mood === 3 ? (
        <group position={[-4.4, mamreHeight(-4.4, -24) + 1.6, -24]}>
          <Glow position={[0, 0, 0]} scale={4} color={palette.accent} opacity={0.3} />
        </group>
      ) : null}

      {/* the intercession: two figures walking toward the city */}
      {mood === 4 ? (
        <group position={[8, mamreHeight(8, -40), -40]}>
          <Person position={[0, 0, 0]} profile="visitors" skin="#b98a63" cloth="#a89a7a" hair="#3a2a1c" facing={2.6} scale={0.9} />
          <Person position={[1.8, 0, -0.6]} profile="visitors" skin="#b98a63" cloth="#c9b48a" hair="#3a2a1c" facing={2.6} scale={0.9} />
        </group>
      ) : null}

      {/* Sodom: smoke and light on the horizon, never the violence */}
      {mood === 5 ? (
        <group position={[26, 6, -120]}>
          <Glow position={[0, 0, 0]} scale={54} color="#ffb070" opacity={0.4} />
          <mesh position={[0, 14, 0]}>
            <coneGeometry args={[16, 34, 8]} />
            <meshStandardMaterial color="#3a2e26" transparent opacity={0.5} roughness={1} flatShading />
          </mesh>
        </group>
      ) : null}

      {/* the birth: a lamp, a cradle, and the child */}
      {mood === 6 ? (
        <group position={[0, mamreHeight(0, -22), -22]}>
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[1.5, 0.5, 0.9]} />
            <meshStandardMaterial color="#8a7a5e" roughness={1} flatShading />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.26, 10, 8]} />
            <meshStandardMaterial color="#d8c49a" roughness={0.9} />
          </mesh>
          <Glow position={[1.6, 1.2, 0]} scale={4} color="#ffe8b8" opacity={0.45} />
          <pointLight position={[1.6, 1.2, 0]} color="#ffe8b8" intensity={12} distance={10} decay={2} />
        </group>
      ) : null}

      {/* the burial: the cave and the stone that marks it */}
      {mood === 7 ? (
        <group position={cave}>
          <mesh position={[0, 1.4, 0]}>
            <boxGeometry args={[5, 2.8, 3]} />
            <meshStandardMaterial color="#8a8068" roughness={1} flatShading />
          </mesh>
          <mesh position={[0, 1.1, 1.55]}>
            <planeGeometry args={[1.6, 2.2]} />
            <meshStandardMaterial color="#2a241c" roughness={1} />
          </mesh>
          <Monolith position={[2.6, 0, 1.4]} height={1.6} color="#9a917c" />
        </group>
      ) : null}

      {interactive ? (
        <>
          <Spot position={[abraham[0], abraham[1] + 2.6, abraham[2]]} id="abram" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[tent[0], tent[1] + 3.4, tent[2]]} id="oaks-mamre" onDiscover={onDiscover} onHover={onHover} />
          {mood >= 2 && mood <= 4 ? (
            <Spot position={[5.4, mamreHeight(5.4, -21.4) + 2.6, -21.4]} id="visitors" onDiscover={onDiscover} onHover={onHover} />
          ) : null}
          {mood === 7 ? (
            <Spot position={[cave[0], cave[1] + 3.2, cave[2]]} id="cave-machpelah" onDiscover={onDiscover} onHover={onHover} />
          ) : null}
        </>
      ) : null}

      <Clouds
        count={night ? 6 : 8}
        spread={340}
        height={night ? 70 : 82}
        scale={1.7}
        color={night ? '#4a4038' : '#efe0c2'}
        opacity={night ? 0.4 : 0.28}
        speed={0.5}
      />

      <Birds count={quality.quality === 'spare' ? 4 : 9} radius={64} height={30} center={[0, 0, -40]} color="#2b2820" size={0.85} />

      <Motes count={quality.dust} spread={120} height={40} size={0.13} color={palette.accent} opacity={0.42} react={0.5} />
    </>
  )
}

/* ---------------- Salem: the city of Melchizedek ---------------- */

export function SalemWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: WorldProps) {
  const quality = useQuality()
  const palette = SALEM_MOODS[Math.min(1, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const abram: [number, number, number] = [-2.4, salemHeight(-2.4, -16), -16]
  const priest: [number, number, number] = [2.2, salemHeight(2.2, -19), -19]
  const table: [number, number, number] = [0, salemHeight(0, -22), -22]

  return (
    <>
      <WorldShell palette={palette} heightAt={salemHeight} waterLevel={SALEM_LEVEL} night />

      <DryGrass
        heightAt={salemHeight}
        count={high ? 480 : 260}
        spread={260}
        color="#7c7448"
        height={0.8}
        seed={191}
        avoid={(x, z) => Math.abs(x) < 14 && z > -28 && z < -8}
      />

      <Rocks heightAt={salemHeight} count={high ? 30 : 18} spread={240} seed={701} color="#6a6454" />

      <Trees
        count={high ? 16 : 10}
        spread={240}
        heightAt={salemHeight}
        waterLevel={SALEM_LEVEL}
        scale={1.1}
        canopy="#3f4a30"
        trunk="#463828"
        seed={83}
        crownScale={1.3}
        avoid={(x, z) => Math.abs(x) < 18 && z > -30 && z < 0}
      />

      <Town center={[30, -56]} heightAt={salemHeight} count={8} radius={14} wall="#9a8a66" roof="#87785a" />

      {/* the stone table, the bread and the wine */}
      <group position={table}>
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[2.8, 0.18, 1.6]} />
          <meshStandardMaterial color="#9a917c" roughness={1} flatShading />
        </mesh>
        {[-1.1, 1.1].map((x) => (
          <mesh key={x} position={[x, 0.4, 0]}>
            <boxGeometry args={[0.3, 0.8, 1.2]} />
            <meshStandardMaterial color="#8a8068" roughness={1} flatShading />
          </mesh>
        ))}
        <mesh position={[-0.5, 1, 0]}>
          <cylinderGeometry args={[0.34, 0.3, 0.16, 12]} />
          <meshStandardMaterial color="#d8c49a" roughness={0.9} />
        </mesh>
        <mesh position={[0.5, 1.05, 0.1]}>
          <cylinderGeometry args={[0.12, 0.16, 0.34, 10]} />
          <meshStandardMaterial color="#7a2e2a" roughness={0.5} />
        </mesh>
        <Glow position={[0, 1.8, 0]} scale={5} color={palette.accent} opacity={0.35} />
        <pointLight position={[0, 1.8, 0]} color={palette.accent} intensity={10} distance={12} decay={2} />
      </group>

      <Person
        position={abram}
        profile="abraham"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#a97c52"
        cloth="#7d6141"
        hair="#2a1c14"
        facing={0.8}
      />
      <Person
        position={priest}
        profile="melchizedek"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#b98a63"
        cloth="#d8c9a6"
        hair="#5a4a34"
        facing={-0.7}
      />

      {interactive ? (
        <>
          <Spot position={[priest[0], priest[1] + 2.6, priest[2]]} id="bread-wine" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[abram[0], abram[1] + 2.6, abram[2]]} id="abram" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={5} spread={320} height={72} scale={1.6} color="#4a4038" opacity={0.35} speed={0.4} />

      <Birds count={quality.quality === 'spare' ? 3 : 6} radius={56} height={26} center={[0, 0, -40]} color="#2b2820" size={0.8} />

      <Motes count={quality.dust} spread={110} height={36} size={0.12} color={palette.accent} opacity={0.4} react={0.5} />
    </>
  )
}
