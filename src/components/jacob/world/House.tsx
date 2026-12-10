import { useMemo } from 'react'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import { WorldShell, Person, Spot, JacobGrass, House, Tent, Field, Flock, type JacobWorldProps } from './parts'
import { houseHeight, HOUSE_MOODS, HOUSE_LEVEL } from './terrain'

/**
 * The household of Isaac: a low house, a courtyard, a fire and the skins.
 * Old age, blindness, and a blessing that cannot be taken back.
 */
export function HouseWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JacobWorldProps) {
  const quality = useQuality()
  const palette = HOUSE_MOODS[Math.min(2, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const night = mood === 2

  const isaac: [number, number, number] = [1.6, houseHeight(1.6, -20), -20]
  const rebekah: [number, number, number] = [-2.6, houseHeight(-2.6, -20.4), -20.4]
  const jacob: [number, number, number] = [5.4, houseHeight(5.4, -18), -18]
  const esau: [number, number, number] = [10.4, houseHeight(10.4, -22), -22]

  const pots = useMemo(
    () =>
      [
        [-4.4, -24],
        [3.6, -25],
      ] as Array<[number, number]>,
    [],
  )

  return (
    <>
      <WorldShell palette={palette} heightAt={houseHeight} waterLevel={HOUSE_LEVEL} night={night} />

      <Trees
        count={high ? 22 : 12}
        spread={260}
        heightAt={houseHeight}
        waterLevel={HOUSE_LEVEL}
        scale={1}
        canopy={night ? '#3a3a28' : '#5e6236'}
        trunk="#463828"
        seed={67}
        crownScale={1.2}
        avoid={(x, z) => Math.abs(x) < 20 && z > -32 && z < -8}
      />

      <JacobGrass
        heightAt={houseHeight}
        count={high ? 360 : 200}
        spread={260}
        color={night ? '#c9bf96' : '#efe3b2'}
        night={night}
        height={0.5}
        seed={191}
        avoid={(x, z) => Math.abs(x) < 14 && z > -30 && z < 14}
      />

      <Rocks heightAt={houseHeight} count={high ? 28 : 16} spread={240} seed={347} color="#847a62" />

      <House position={[0, houseHeight(0, -27), -27]} width={7} height={3} rotation={0.1} wall="#a08d68" roof="#8a7a58" />
      <Tent position={[-10, houseHeight(-10, -24), -24]} scale={0.8} cloth="#8a7a5e" />
      <Field center={[-26, -40]} heightAt={houseHeight} rows={4} cols={7} color={night ? '#5a5a38' : '#9d9a56'} />
      <Flock center={[20, -36]} heightAt={houseHeight} count={8} spread={7} seed={197} />

      {pots.map(([x, z], i) => (
        <mesh key={i} position={[x, houseHeight(x, z) + 0.4, z]}>
          <cylinderGeometry args={[0.34, 0.26, 0.8, 8]} />
          <meshStandardMaterial color="#8a6a48" roughness={1} flatShading />
        </mesh>
      ))}

      {/* the fire in the courtyard */}
      <group position={[-0.4, houseHeight(-0.4, -23.6), -23.6]}>
        <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.8, 12]} />
          <meshStandardMaterial color="#2a241c" roughness={1} />
        </mesh>
        <Glow position={[0, 0.6, 0]} scale={3} color="#ffb070" opacity={0.45} />
        <pointLight position={[0, 0.8, 0]} color="#ffb070" intensity={10} distance={12} decay={2} />
      </group>

      <Person
        position={isaac}
        profile="isaac"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#a97c52"
        cloth="#8a7452"
        hair="#d4cec2"
        facing={-0.3}
        scale={0.96}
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
        facing={0.8}
        scale={0.92}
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
        facing={-1.1}
        scale={0.94}
      />
      {mood >= 1 ? (
        <Person
          position={esau}
          profile="esau"
          interactive={interactive}
          onProfile={onProfile}
          onHover={onHover}
          skin="#a8703f"
          cloth="#7d5a3a"
          hair="#5a2f1c"
          facing={-0.4}
          scale={1.05}
        />
      ) : null}

      {interactive ? (
        <>
          <Spot position={[isaac[0], isaac[1] + 2, isaac[2]]} id="blessing" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[rebekah[0], rebekah[1] + 2, rebekah[2]]} id="rebekah" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[jacob[0], jacob[1] + 2, jacob[2]]} id="blessing" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={night ? 5 : 8} spread={320} height={66} scale={1.6} color={night ? '#4a4238' : '#efe0c2'} opacity={night ? 0.3 : 0.26} speed={0.45} />
      <Motes count={quality.dust} spread={90} height={30} size={0.12} color={palette.accent} opacity={0.34} react={0.5} />
    </>
  )
}
