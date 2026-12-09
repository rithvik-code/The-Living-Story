import { useMemo } from 'react'
import * as THREE from 'three'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Starfield } from '../../creation/shared/Starfield'
import { Glow } from '../../creation/shared/Glow'
import { DryGrass, Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import { WorldShell, Person, Spot, Tent, Camel, Town, Field, type WorldProps } from './parts'
import { mesopotamiaHeight, MESOPOTAMIA_MOODS, MESOPOTAMIA_LEVEL } from './terrain'

/**
 * Ur and Haran: a river plain, a walled town with its platform, a household,
 * and the caravan that leaves. Night for the opening, day for the call.
 */
export function MesopotamiaWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: WorldProps) {
  const quality = useQuality()
  const palette = MESOPOTAMIA_MOODS[Math.min(4, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const night = mood <= 1
  const town: [number, number] = [46, -66]
  const abram: [number, number, number] = [0.4, mesopotamiaHeight(0.4, -14), -14]
  const sarai: [number, number, number] = [2.6, mesopotamiaHeight(2.6, -15.4), -15.4]
  const lot: [number, number, number] = [-2.4, mesopotamiaHeight(-2.4, -16.2), -16.2]
  const caravan: [number, number, number] = [-9, mesopotamiaHeight(-9, -30), -30]

  const tents = useMemo(
    () =>
      [
        [-6, -22],
        [7, -24],
        [-13, -18],
      ] as Array<[number, number]>,
    [],
  )

  return (
    <>
      <WorldShell palette={palette} heightAt={mesopotamiaHeight} waterLevel={MESOPOTAMIA_LEVEL} night={night} />

      {night ? <Starfield count={high ? 1400 : 800} radius={300} size={1.6} opacity={0.9} /> : null}

      <Trees
        count={high ? 30 : 18}
        spread={280}
        heightAt={mesopotamiaHeight}
        waterLevel={MESOPOTAMIA_LEVEL}
        scale={1.1}
        canopy={night ? '#3a3a28' : '#5e6236'}
        trunk="#463828"
        seed={23}
        crownScale={1.3}
        avoid={(x, z) => Math.abs(x) < 26 && z > -40 && z < 0}
      />

      <DryGrass
        heightAt={mesopotamiaHeight}
        count={high ? 700 : 380}
        spread={280}
        color={night ? '#6a6440' : '#a4995d'}
        height={0.9}
        seed={91}
        avoid={(x, z) => Math.abs(x) < 14 && z > -34 && z < 2}
      />

      <Rocks
        heightAt={mesopotamiaHeight}
        count={high ? 36 : 22}
        spread={260}
        seed={211}
        color={night ? '#5a5648' : '#847a62'}
      />

      <Town center={town} heightAt={mesopotamiaHeight} count={11} radius={17} platform wall="#a08d68" roof="#8a7a58" />

      <Field center={[-24, -40]} heightAt={mesopotamiaHeight} rows={6} cols={10} color={night ? '#6a6a40' : '#9d9a56'} />

      {tents.map(([x, z], i) => (
        <Tent key={i} position={[x, mesopotamiaHeight(x, z), z]} scale={0.9} cloth={night ? '#5a4f3c' : '#8a7a5e'} />
      ))}

      {/* the household */}
      <Person
        position={abram}
        profile="abraham"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#a97c52"
        cloth="#7d6141"
        hair="#2a1c14"
        facing={0.5}
      />
      <Person
        position={sarai}
        profile="sarah"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#c79a72"
        cloth="#cdb08a"
        hair="#4a3324"
        facing={-0.4}
        scale={0.94}
      />
      <Person
        position={lot}
        profile="lot"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#b98a63"
        cloth="#a89a7a"
        hair="#3a2a1c"
        facing={0.9}
        scale={0.96}
      />

      {/* the caravan, for the departure */}
      {mood >= 3 ? (
        <group position={caravan}>
          <Camel position={[0, 0, 0]} rotation={0.4} scale={1.05} />
          <Camel position={[3.4, 0, -1.6]} rotation={0.2} scale={0.95} load="#7a5f3e" />
          <Camel position={[-3.2, 0, -2.2]} rotation={0.7} scale={1} load="#8a6a44" />
          <Person position={[1.6, 0, 1.4]} profile="abraham" skin="#a97c52" cloth="#7d6141" hair="#2a1c14" facing={0.3} scale={0.94} />
          <Person position={[-1.4, 0, 1.8]} profile="sarah" skin="#c79a72" cloth="#cdb08a" hair="#4a3324" facing={0.6} scale={0.9} />
        </group>
      ) : null}

      {/* the call: light on the open road, never a figure */}
      {mood === 3 ? (
        <group position={[0, 10, -120]}>
          <Glow position={[0, 0, 0]} scale={54} color="#ffe8c0" opacity={0.3} />
        </group>
      ) : null}

      {interactive ? (
        <>
          <Spot position={[abram[0], abram[1] + 2.6, abram[2]]} id="abram" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[sarai[0], sarai[1] + 2.6, sarai[2]]} id="sarai" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[lot[0], lot[1] + 2.6, lot[2]]} id="lot" onDiscover={onDiscover} onHover={onHover} />
          <Spot
            position={[town[0], mesopotamiaHeight(town[0], town[1]) + 6, town[1]]}
            id="settlement"
            onDiscover={onDiscover}
            onHover={onHover}
          />
          <Spot
            position={[caravan[0], caravan[1] + 3.4, caravan[2]]}
            id="caravan"
            onDiscover={onDiscover}
            onHover={onHover}
          />
        </>
      ) : null}

      <Clouds
        count={night ? 5 : 8}
        spread={360}
        height={night ? 90 : 74}
        scale={1.7}
        color={night ? '#3a4256' : '#efe0c2'}
        opacity={night ? 0.35 : 0.3}
        speed={0.5}
      />

      <Birds count={quality.quality === 'spare' ? 4 : 10} radius={64} height={30} center={[0, 0, -40]} color="#2b2820" size={0.9} />

      <Motes
        count={quality.dust}
        spread={120}
        height={40}
        size={0.13}
        color={palette.accent}
        opacity={night ? 0.3 : 0.45}
        react={0.5}
      />
    </>
  )
}
