import { useMemo } from 'react'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import {
  WorldShell,
  Person,
  Spot,
  JacobGrass,
  Altar,
  JacobWell,
  Town,
  Field,
  Palm,
  Camp,
  Flock,
  type JacobWorldProps,
} from './parts'
import { canaanHeight, CANAAN_MOODS, CANAAN_LEVEL } from './terrain'

/**
 * Canaan: grazing land, tents, a settlement on its tell, and the household of
 * Isaac. The same ground carries the opening, the twins, the wells, Shechem
 * and the last wide view.
 */
export function CanaanWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JacobWorldProps) {
  const quality = useQuality()
  const palette = CANAAN_MOODS[Math.min(9, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const night = mood === 0

  const isaac: [number, number, number] = [-2.4, canaanHeight(-2.4, -14), -14]
  const rebekah: [number, number, number] = [3.2, canaanHeight(3.2, -16), -16]
  const jacob: [number, number, number] = [8.4, canaanHeight(8.4, -20), -20]
  const esau: [number, number, number] = [13, canaanHeight(13, -24), -24]
  const dinah: [number, number, number] = [5.4, canaanHeight(5.4, -22), -22]
  const well: [number, number, number] = [-8, canaanHeight(-8, -22), -22]

  const palms = useMemo(
    () =>
      [
        [-16, -30],
        [18, -32],
        [24, -18],
      ] as Array<[number, number]>,
    [],
  )

  return (
    <>
      <WorldShell palette={palette} heightAt={canaanHeight} waterLevel={CANAAN_LEVEL} night={night} />

      <Trees
        count={high ? 34 : 20}
        spread={300}
        heightAt={canaanHeight}
        waterLevel={CANAAN_LEVEL}
        scale={1.1}
        canopy={mood >= 8 ? '#5a5a34' : '#5e6236'}
        trunk="#463828"
        seed={47}
        crownScale={1.35}
        avoid={(x, z) => Math.abs(x) < 22 && z > -34 && z < 0}
      />

      <JacobGrass
        heightAt={canaanHeight}
        count={high ? 520 : 280}
        spread={300}
        color={mood >= 8 ? '#cbbd8a' : '#efe3b2'}
        night={night}
        height={0.4}
        seed={131}
        avoid={(x, z) => Math.abs(x) < 14 && z > -32 && z < 14}
      />

      <Rocks
        heightAt={canaanHeight}
        count={high ? 44 : 24}
        spread={280}
        seed={317}
        color={mood >= 8 ? '#7a7058' : '#847a62'}
      />

      <Town center={[52, -58]} heightAt={canaanHeight} count={8} radius={14} wall="#9a8a66" roof="#87785a" />
      <Field center={[-32, -48]} heightAt={canaanHeight} rows={5} cols={9} color={mood >= 8 ? '#7a7444' : '#9d9a56'} />

      <Camp center={[-16, -36]} heightAt={canaanHeight} tents={3} spread={9} seed={151} />
      <Flock center={[22, -40]} heightAt={canaanHeight} count={12} spread={9} seed={163} />

      {palms.map(([x, z], i) => (
        <Palm key={i} position={[x, canaanHeight(x, z), z]} height={5.4 + i * 0.6} scale={0.9} />
      ))}

      <JacobWell position={well} accent={palette.accent} rotation={0.5} />
      <Altar position={[0, canaanHeight(0, -34), -34]} glow={mood <= 2} accent={palette.accent} />

      <Person
        position={isaac}
        profile="isaac"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#a97c52"
        cloth="#8a7452"
        hair="#c9c2b4"
        facing={0.4}
        scale={0.98}
      />
      <Person
        position={rebekah}
        profile="rebekah"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#c79a72"
        cloth="#c9b48a"
        hair="#3a2a1c"
        facing={-0.8}
        scale={0.92}
      />

      {mood >= 2 ? (
        <>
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
          <Person
            position={esau}
            profile="esau"
            interactive={interactive}
            onProfile={onProfile}
            onHover={onHover}
            skin="#a8703f"
            cloth="#7d5a3a"
            hair="#5a2f1c"
            facing={0.9}
            scale={1.04}
          />
        </>
      ) : null}

      {mood === 8 ? (
        <Person
          position={dinah}
          profile="dinah"
          interactive={interactive}
          onProfile={onProfile}
          onHover={onHover}
          skin="#c79a72"
          cloth="#b8a888"
          hair="#2c2019"
          facing={0.2}
          scale={0.9}
        />
      ) : null}

      {mood === 0 || mood === 7 || mood === 9 ? (
        <Glow position={[0, 16, -150]} scale={mood === 9 ? 72 : 58} color={palette.accent} opacity={0.3} />
      ) : null}

      {interactive ? (
        <>
          <Spot position={[isaac[0], isaac[1] + 2, isaac[2]]} id="isaac" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[rebekah[0], rebekah[1] + 2, rebekah[2]]} id="rebekah" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[well[0], well[1] + 2.8, well[2]]} id="well-isaac" onDiscover={onDiscover} onHover={onHover} />
          {mood === 8 ? (
            <Spot position={[dinah[0], dinah[1] + 1.9, dinah[2]]} id="dinah" onDiscover={onDiscover} onHover={onHover} />
          ) : null}
          {mood === 9 ? (
            <Spot position={[0, canaanHeight(0, -34) + 2.4, -34]} id="twelve" onDiscover={onDiscover} onHover={onHover} />
          ) : null}
        </>
      ) : null}

      <Clouds
        count={mood >= 8 ? 8 : 10}
        spread={360}
        height={mood >= 8 ? 58 : 70}
        scale={1.8}
        color={mood >= 8 ? '#8a8272' : '#efe0c2'}
        opacity={mood >= 8 ? 0.4 : 0.3}
        speed={0.55}
      />

      <Birds count={quality.quality === 'spare' ? 5 : 10} radius={64} height={30} center={[0, 0, -40]} color="#2b2820" size={0.9} />

      <Motes count={quality.dust} spread={120} height={40} size={0.13} color={palette.accent} opacity={0.4} react={0.5} />
    </>
  )
}
