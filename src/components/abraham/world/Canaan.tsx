import { useMemo } from 'react'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { DryGrass, Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import { WorldShell, Person, Spot, Altar, Tent, Well, Town, Field, type WorldProps } from './parts'
import { canaanHeight, CANAAN_MOODS, CANAAN_LEVEL } from './terrain'

/**
 * Canaan: the hill country, the altars at Shechem and Bethel, the pasture
 * where Abram and Lot separate, and the well where Rebekah comes.
 */
export function CanaanWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: WorldProps) {
  const quality = useQuality()
  const palette = CANAAN_MOODS[Math.min(7, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const night = mood === 7

  const altarA: [number, number, number] = [0, canaanHeight(0, -20), -20]
  const altarB: [number, number, number] = [10, canaanHeight(10, -30), -30]
  const well: [number, number, number] = [7, canaanHeight(7, -26), -26]
  const abram: [number, number, number] = [-2.4, canaanHeight(-2.4, -14), -14]
  const lot: [number, number, number] = [4.2, canaanHeight(4.2, -16), -16]
  const rebekah: [number, number, number] = [8.6, canaanHeight(8.6, -24.4), -24.4]

  const flock = useMemo(() => {
    const list: Array<[number, number]> = []
    for (let i = 0; i < 12; i += 1) {
      const x = 18 + Math.sin(i * 1.7) * 7
      const z = -34 + Math.cos(i * 2.1) * 6
      list.push([x, z])
    }
    return list
  }, [])

  const tents = useMemo(() => [[-8, -24], [12, -18]] as Array<[number, number]>, [])

  return (
    <>
      <WorldShell palette={palette} heightAt={canaanHeight} waterLevel={CANAAN_LEVEL} night={night} />

      <Trees
        count={high ? 40 : 24}
        spread={300}
        heightAt={canaanHeight}
        waterLevel={CANAAN_LEVEL}
        scale={1.15}
        canopy={mood >= 4 ? '#4a4a30' : '#5e6236'}
        trunk="#463828"
        seed={37}
        crownScale={1.4}
        avoid={(x, z) => Math.abs(x) < 20 && z > -36 && z < 0}
      />

      <DryGrass
        heightAt={canaanHeight}
        count={high ? 820 : 440}
        spread={300}
        color={mood >= 4 ? '#7c7448' : '#a4995d'}
        height={1}
        seed={113}
        avoid={(x, z) => Math.abs(x) < 12 && z > -34 && z < 0}
      />

      <Rocks
        heightAt={canaanHeight}
        count={high ? 46 : 26}
        spread={280}
        seed={307}
        color={mood >= 4 ? '#6a6454' : '#847a62'}
      />

      <Town center={[52, -58]} heightAt={canaanHeight} count={7} radius={13} wall="#9a8a66" roof="#87785a" />

      <Field center={[-30, -46]} heightAt={canaanHeight} rows={5} cols={9} color={mood >= 4 ? '#6a6a40' : '#9d9a56'} />

      {tents.map(([x, z], i) => (
        <Tent key={i} position={[x, canaanHeight(x, z), z]} scale={0.85} />
      ))}

      <Altar position={altarA} glow={mood <= 2} accent={palette.accent} />
      <Altar position={altarB} height={0.9} />

      {/* the flock, and the two households under pressure */}
      {flock.map(([x, z], i) => (
        <group key={i} position={[x, canaanHeight(x, z), z]} rotation={[0, i * 0.7, 0]} scale={0.8}>
          <mesh position={[0, 0.5, 0]}>
            <capsuleGeometry args={[0.32, 0.46, 4, 8]} />
            <meshStandardMaterial color="#e2dccb" roughness={1} flatShading />
          </mesh>
          <mesh position={[0.4, 0.6, 0]}>
            <sphereGeometry args={[0.15, 8, 6]} />
            <meshStandardMaterial color="#3a3227" roughness={1} />
          </mesh>
        </group>
      ))}

      <Person
        position={abram}
        profile="abraham"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#a97c52"
        cloth="#7d6141"
        hair="#2a1c14"
        facing={0.4}
      />

      {mood >= 3 && mood <= 4 ? (
        <Person
          position={lot}
          profile="lot"
          interactive={interactive}
          onProfile={onProfile}
          onHover={onHover}
          skin="#b98a63"
          cloth="#a89a7a"
          hair="#3a2a1c"
          facing={-0.7}
          scale={0.96}
        />
      ) : null}

      {mood === 6 ? (
        <>
          <Well position={well} accent={palette.accent} />
          <Person
            position={rebekah}
            profile="rebekah"
            interactive={interactive}
            onProfile={onProfile}
            onHover={onHover}
            skin="#c79a72"
            cloth="#c9b48a"
            hair="#3a2a1c"
            facing={-0.9}
            scale={0.92}
          />
        </>
      ) : null}

      {/* the land promise: a wide light over the horizon */}
      {mood === 2 || mood === 5 || mood === 7 ? (
        <group position={[0, 14, -150]}>
          <Glow position={[0, 0, 0]} scale={mood === 7 ? 70 : 58} color={palette.accent} opacity={0.3} />
        </group>
      ) : null}

      {interactive ? (
        <>
          <Spot position={[altarA[0], altarA[1] + 2.6, altarA[2]]} id="altar-shechem" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[altarB[0], altarB[1] + 2.4, altarB[2]]} id="altar-bethel" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[abram[0], abram[1] + 2.6, abram[2]]} id="abram" onDiscover={onDiscover} onHover={onHover} />
          {mood === 6 ? (
            <Spot position={[well[0], well[1] + 2.8, well[2]]} id="well-rebekah" onDiscover={onDiscover} onHover={onHover} />
          ) : null}
        </>
      ) : null}

      <Clouds
        count={mood >= 3 ? 10 : 7}
        spread={360}
        height={mood >= 3 ? 66 : 80}
        scale={1.8}
        color={mood >= 3 ? '#6d6b62' : '#efe0c2'}
        opacity={mood >= 3 ? 0.45 : 0.3}
        speed={0.55}
      />

      <Birds count={quality.quality === 'spare' ? 5 : 11} radius={68} height={32} center={[0, 0, -40]} color="#2b2820" size={0.9} />

      <Motes
        count={quality.dust}
        spread={120}
        height={40}
        size={0.13}
        color={palette.accent}
        opacity={0.42}
        react={0.5}
      />
    </>
  )
}
