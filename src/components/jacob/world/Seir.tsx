import { useMemo } from 'react'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import { WorldShell, Person, Spot, JacobGrass, Camp, Flock, StoneHeap, type JacobWorldProps } from './parts'
import { seirHeight, SEIR_MOODS, SEIR_LEVEL } from './terrain'

/**
 * Seir: red rock, a pass, and the household of Esau. The reunion happens at
 * sunrise; later moods are the country Esau goes back to.
 */
export function SeirWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JacobWorldProps) {
  const quality = useQuality()
  const palette = SEIR_MOODS[Math.min(2, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const dawn = mood === 0

  const esau: [number, number, number] = [1.4, seirHeight(1.4, -19), -19]
  const jacob: [number, number, number] = [-4.4, seirHeight(-4.4, -17), -17]

  const men = useMemo(
    () =>
      [
        [12, -28],
        [16, -24],
        [20, -32],
        [9, -34],
      ] as Array<[number, number]>,
    [],
  )

  return (
    <>
      <WorldShell palette={palette} heightAt={seirHeight} waterLevel={SEIR_LEVEL} />

      <Trees
        count={high ? 18 : 10}
        spread={260}
        heightAt={seirHeight}
        waterLevel={SEIR_LEVEL}
        scale={0.85}
        canopy="#4a4a28"
        trunk="#3a2c1c"
        seed={101}
        crownScale={1.05}
        avoid={(x, z) => Math.abs(x) < 18 && z > -34 && z < -6}
      />

      <JacobGrass
        heightAt={seirHeight}
        count={high ? 300 : 180}
        spread={280}
        color="#f0d9b0"
        height={0.5}
        seed={263}
        avoid={(x, z) => Math.abs(x) < 12 && z > -32 && z < 14}
      />

      <Rocks heightAt={seirHeight} count={high ? 64 : 36} spread={280} seed={419} scale={1.3} color="#7a5a42" />

      <Camp center={[14, -36]} heightAt={seirHeight} tents={3} spread={10} seed={269} cloth="#8a7350" />
      <Flock center={[-14, -30]} heightAt={seirHeight} count={8} spread={7} seed={271} />

      <StoneHeap position={[6, seirHeight(6, -26), -26]} count={12} radius={1.4} height={1.2} />

      <Person
        position={esau}
        profile="esau"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#a8703f"
        cloth="#7d5a3a"
        hair="#5a2f1c"
        facing={-0.6}
        scale={1.05}
      />
      {mood === 0 ? (
        <Person
          position={jacob}
          profile="jacob"
          interactive={interactive}
          onProfile={onProfile}
          onHover={onHover}
          skin="#b98a63"
          cloth="#a89070"
          hair="#3a2a1c"
          facing={0.8}
          scale={0.94}
        />
      ) : null}

      {men.map(([x, z], i) => (
        <mesh key={i} position={[x, seirHeight(x, z) + 0.9, z]}>
          <capsuleGeometry args={[0.26, 1.1, 4, 8]} />
          <meshStandardMaterial color="#5a4a34" roughness={1} flatShading />
        </mesh>
      ))}

      {dawn ? <Glow position={[0, 18, -150]} scale={70} color={palette.accent} opacity={0.36} /> : null}

      {interactive ? (
        <Spot position={[esau[0], esau[1] + 2, esau[2]]} id={mood === 2 ? 'twelve' : 'reunion'} onDiscover={onDiscover} onHover={onHover} />
      ) : null}

      <Clouds count={7} spread={340} height={72} scale={1.9} color="#d8c4a4" opacity={0.26} speed={0.5} />
      <Birds count={quality.quality === 'spare' ? 4 : 8} radius={64} height={32} center={[0, 0, -40]} color="#2b2820" size={0.8} />
      <Motes count={quality.dust} spread={110} height={36} size={0.12} color={palette.accent} opacity={0.34} react={0.5} />
    </>
  )
}
