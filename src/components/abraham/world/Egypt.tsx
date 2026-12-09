import { useMemo } from 'react'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { DryGrass, Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import { WorldShell, Person, Spot, Tent, Town, Field, Palm, Column, type WorldProps } from './parts'
import { egyptHeight, EGYPT_MOODS, EGYPT_LEVEL } from './terrain'

/**
 * Egypt: the Nile, its fields, and a town of mud brick and columns. An
 * artistic reconstruction, not a model of a known site.
 */
export function EgyptWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: WorldProps) {
  const quality = useQuality()
  const palette = EGYPT_MOODS[Math.min(1, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const abram: [number, number, number] = [-6, egyptHeight(-6, -16), -16]
  const sarai: [number, number, number] = [-3.4, egyptHeight(-3.4, -17.4), -17.4]
  const town: [number, number] = [34, -58]

  const palms = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const x = -18 + i * 4.6
        const z = -30 - (i % 3) * 3.4
        return [x, z] as [number, number]
      }),
    [],
  )

  const columns = useMemo(
    () => Array.from({ length: 6 }, (_, i) => [-12 + i * 4.4, -44] as [number, number]),
    [],
  )

  return (
    <>
      <WorldShell palette={palette} heightAt={egyptHeight} waterLevel={EGYPT_LEVEL} />

      <Trees
        count={high ? 22 : 14}
        spread={260}
        heightAt={egyptHeight}
        waterLevel={EGYPT_LEVEL}
        scale={1}
        canopy="#5e6a38"
        trunk="#5a4a30"
        seed={53}
        crownScale={1.2}
        avoid={(x, z) => Math.abs(x) < 22 && z > -34 && z < 0}
      />

      <DryGrass
        heightAt={egyptHeight}
        count={high ? 520 : 300}
        spread={280}
        color="#a89a5e"
        height={0.8}
        seed={137}
        avoid={(x, z) => Math.abs(x) < 14 && z > -30 && z < 0}
      />

      <Rocks
        heightAt={egyptHeight}
        count={high ? 30 : 18}
        spread={260}
        seed={401}
        color="#9a8862"
      />

      <Field center={[-16, -40]} heightAt={egyptHeight} rows={7} cols={12} color="#9d9a56" spacing={[1.6, 2.2]} />
      <Field center={[16, -44]} heightAt={egyptHeight} rows={5} cols={9} color="#a8a05e" spacing={[1.8, 2.4]} />

      <Town center={town} heightAt={egyptHeight} count={10} radius={16} wall="#c0a878" roof="#b09a6c" />

      {columns.map(([x, z], i) => (
        <Column key={i} position={[x, egyptHeight(x, z), z]} height={5.4 + (i % 2) * 0.8} color="#c9b48a" />
      ))}

      {palms.map(([x, z], i) => (
        <Palm key={i} position={[x, egyptHeight(x, z), z]} height={5.4 + (i % 3) * 0.7} scale={0.95} />
      ))}

      <Tent position={[-10, egyptHeight(-10, -24), -24]} scale={0.8} cloth="#8a7a5e" />

      <Person
        position={abram}
        profile="abraham"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#a97c52"
        cloth="#7d6141"
        hair="#2a1c14"
        facing={0.6}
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
        facing={-0.5}
        scale={0.94}
      />

      {/* the river light, and the road that brought them */}
      <Glow position={[-30, 4, -60]} scale={40} color="#cfe6e0" opacity={0.22} />

      {interactive ? (
        <>
          <Spot position={[abram[0], abram[1] + 2.6, abram[2]]} id="abram" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[sarai[0], sarai[1] + 2.6, sarai[2]]} id="sarai" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[-30, 3.4, -58]} id="nile" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[town[0], egyptHeight(town[0], town[1]) + 5, town[1]]} id="settlement" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={6} spread={340} height={78} scale={1.7} color="#efe0c2" opacity={0.26} speed={0.5} />

      <Birds count={quality.quality === 'spare' ? 4 : 9} radius={60} height={28} center={[0, 0, -40]} color="#3a3226" size={0.85} />

      <Motes count={quality.dust} spread={120} height={40} size={0.13} color={palette.accent} opacity={0.4} react={0.5} />
    </>
  )
}
