import { useMemo } from 'react'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import { WorldShell, Person, Spot, JacobGrass, Tent, Flock, type JacobWorldProps } from './parts'
import { huntHeight, HUNT_MOODS, HUNT_LEVEL } from './terrain'

/**
 * The field: rocky scrub, dry grass and a fire. Esau comes in from the hunt,
 * faint, and the pottage is on the ground between the brothers.
 */
export function HuntWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JacobWorldProps) {
  const quality = useQuality()
  const palette = HUNT_MOODS[Math.min(1, Math.max(0, mood))]
  const high = quality.quality === 'high'

  const esau: [number, number, number] = [2.4, huntHeight(2.4, -18), -18]
  const jacob: [number, number, number] = [-3.6, huntHeight(-3.6, -16), -16]
  const fire: [number, number, number] = [-0.6, huntHeight(-0.6, -19.4), -19.4]

  const thicket = useMemo(
    () =>
      [
        [-14, -26],
        [12, -30],
        [18, -14],
        [-20, -12],
      ] as Array<[number, number]>,
    [],
  )

  return (
    <>
      <WorldShell palette={palette} heightAt={huntHeight} waterLevel={HUNT_LEVEL} />

      <Trees
        count={high ? 26 : 14}
        spread={280}
        heightAt={huntHeight}
        waterLevel={HUNT_LEVEL}
        scale={0.9}
        canopy="#5a5a30"
        trunk="#3f3222"
        seed={59}
        crownScale={1.1}
        avoid={(x, z) => Math.abs(x) < 16 && z > -30 && z < -6}
      />

      <JacobGrass
        heightAt={huntHeight}
        count={high ? 520 : 280}
        spread={300}
        color="#efe3b2"
        height={0.55}
        seed={173}
        avoid={(x, z) => Math.abs(x) < 10 && z > -26 && z < 14}
      />

      <Rocks
        heightAt={huntHeight}
        count={high ? 70 : 38}
        spread={280}
        seed={331}
        scale={1.2}
        color="#7d7258"
      />

      {thicket.map(([x, z], i) => (
        <group key={i} position={[x, huntHeight(x, z), z]} scale={0.9}>
          <mesh position={[0, 1.2, 0]}>
            <icosahedronGeometry args={[1.8, 0]} />
            <meshStandardMaterial color="#4f5230" roughness={1} flatShading />
          </mesh>
        </group>
      ))}

      <Tent position={[-9, huntHeight(-9, -22), -22]} scale={0.8} cloth="#7d6e52" />
      <Flock center={[-14, -32]} heightAt={huntHeight} count={7} spread={7} seed={181} />

      {/* the fire, and the pottage on it */}
      <group position={fire}>
        <mesh position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.9, 12]} />
          <meshStandardMaterial color="#2a241c" roughness={1} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.42, 10, 8]} />
          <meshStandardMaterial color="#5a4a34" roughness={0.9} flatShading />
        </mesh>
        <Glow position={[0, 0.7, 0]} scale={3.4} color="#ffb070" opacity={0.5} />
        <pointLight position={[0, 0.9, 0]} color="#ffb070" intensity={12} distance={14} decay={2} />
      </group>

      <Person
        position={esau}
        profile="esau"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#a8703f"
        cloth="#7d5a3a"
        hair="#5a2f1c"
        facing={-0.5}
        scale={1.05}
      />
      <Person
        position={jacob}
        profile="jacob"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#b98a63"
        cloth="#a89070"
        hair="#3a2a1c"
        facing={0.7}
        scale={0.94}
      />

      {interactive ? (
        <>
          <Spot position={[fire[0], fire[1] + 2.2, fire[2]]} id="birthright" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[esau[0], esau[1] + 2, esau[2]]} id="birthright" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={7} spread={340} height={74} scale={1.7} color="#e8d8b8" opacity={0.28} speed={0.5} />
      <Birds count={quality.quality === 'spare' ? 4 : 9} radius={58} height={28} center={[0, 0, -30]} color="#2b2820" size={0.85} />
      <Motes count={quality.dust} spread={110} height={36} size={0.12} color={palette.accent} opacity={0.36} react={0.5} />
    </>
  )
}
