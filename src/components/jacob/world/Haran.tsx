import { useMemo } from 'react'
import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Starfield } from '../../creation/shared/Starfield'
import { Glow } from '../../creation/shared/Glow'
import { Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import {
  WorldShell,
  Person,
  Spot,
  JacobGrass,
  JacobWell,
  Town,
  Field,
  Palm,
  Camp,
  Flock,
  StoneHeap,
  type JacobWorldProps,
} from './parts'
import { haranHeight, HARAN_MOODS, HARAN_LEVEL } from './terrain'

/**
 * Haran: the well with its great stone, Laban's household, the flocks, and
 * twenty years of work. The last mood is the departure and the witness heap.
 */
export function HaranWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JacobWorldProps) {
  const quality = useQuality()
  const palette = HARAN_MOODS[Math.min(5, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const night = mood === 3
  const leaving = mood >= 4

  const well: [number, number, number] = [6, haranHeight(6, -24), -24]
  const jacob: [number, number, number] = [2.4, haranHeight(2.4, -21), -21]
  const rachel: [number, number, number] = [9.4, haranHeight(9.4, -26), -26]
  const leah: [number, number, number] = [-2.6, haranHeight(-2.6, -23), -23]
  const laban: [number, number, number] = [-6.4, haranHeight(-6.4, -27), -27]

  const palms = useMemo(() => [[-14, -34], [16, -36]] as Array<[number, number]>, [])

  return (
    <>
      <WorldShell palette={palette} heightAt={haranHeight} waterLevel={HARAN_LEVEL} night={night} />

      {night ? <Starfield count={high ? 2000 : 1200} radius={320} size={1.6} opacity={0.9} /> : null}

      <Trees
        count={high ? 30 : 18}
        spread={290}
        heightAt={haranHeight}
        waterLevel={HARAN_LEVEL}
        scale={1}
        canopy={night ? '#33331f' : '#5e6236'}
        trunk="#463828"
        seed={89}
        crownScale={1.2}
        avoid={(x, z) => Math.abs(x) < 22 && z > -34 && z < -8}
      />

      <JacobGrass
        heightAt={haranHeight}
        count={high ? 420 : 240}
        spread={290}
        color={night ? '#c9bf96' : '#efe3b2'}
        night={night}
        height={0.5}
        seed={229}
        avoid={(x, z) => Math.abs(x) < 16 && z > -32 && z < 14}
      />

      <Rocks heightAt={haranHeight} count={high ? 34 : 20} spread={260} seed={389} color="#847a62" />

      <Town center={[-46, -56]} heightAt={haranHeight} count={9} radius={15} wall="#a08d68" roof="#8a7a58" />
      <Field center={[30, -46]} heightAt={haranHeight} rows={4} cols={8} color={night ? '#5a5a38' : '#9d9a56'} />

      <JacobWell position={well} accent={palette.accent} />
      <Flock center={[14, -30]} heightAt={haranHeight} count={12} spread={8} seed={239} />
      <Flock center={[-16, -38]} heightAt={haranHeight} count={9} spread={7} seed={241} color="#d8d0bc" />

      {palms.map(([x, z], i) => (
        <Palm key={i} position={[x, haranHeight(x, z), z]} height={5.6 + i * 0.4} scale={0.9} />
      ))}

      <Camp center={[-8, -30]} heightAt={haranHeight} tents={leaving ? 4 : 2} spread={11} seed={251} />

      {leaving ? (
        <StoneHeap position={[0, haranHeight(0, -38), -38]} count={16} radius={2} height={1.8} accent={palette.accent} glow />
      ) : null}

      <Person
        position={jacob}
        profile="jacob"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#b98a63"
        cloth="#a89070"
        hair="#3a2a1c"
        facing={0.6}
        scale={0.94}
      />
      <Person
        position={rachel}
        profile="rachel"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#c79a72"
        cloth="#b8a888"
        hair="#2c2019"
        facing={-0.9}
        scale={0.9}
      />
      <Person
        position={leah}
        profile="leah"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#c79a72"
        cloth="#c0aa86"
        hair="#3a2a1c"
        facing={0.4}
        scale={0.9}
      />
      <Person
        position={laban}
        profile="laban"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#a97c52"
        cloth="#7d6a4a"
        hair="#8a8070"
        facing={0.9}
        scale={1}
      />

      {mood === 0 || mood === 5 ? (
        <Glow position={[0, 16, -140]} scale={52} color={palette.accent} opacity={0.28} />
      ) : null}

      {interactive ? (
        <>
          <Spot position={[well[0], well[1] + 2.8, well[2]]} id="well-haran" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[rachel[0], rachel[1] + 1.9, rachel[2]]} id="rachel" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[leah[0], leah[1] + 1.9, leah[2]]} id="leah" onDiscover={onDiscover} onHover={onHover} />
          {leaving ? (
            <Spot position={[0, haranHeight(0, -38) + 3, -38]} id="twelve" onDiscover={onDiscover} onHover={onHover} />
          ) : null}
        </>
      ) : null}

      <Clouds
        count={night ? 5 : 9}
        spread={340}
        height={night ? 80 : 68}
        scale={1.8}
        color={night ? '#3a3a44' : '#efe0c2'}
        opacity={night ? 0.26 : 0.3}
        speed={0.5}
      />
      <Birds count={night ? 0 : quality.quality === 'spare' ? 4 : 9} radius={62} height={30} center={[0, 0, -40]} color="#2b2820" size={0.85} />
      <Motes count={quality.dust} spread={110} height={36} size={0.12} color={palette.accent} opacity={0.36} react={0.5} />
    </>
  )
}
