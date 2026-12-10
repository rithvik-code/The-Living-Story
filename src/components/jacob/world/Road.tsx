import { Trees } from '../../creation/shared/Trees'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Starfield } from '../../creation/shared/Starfield'
import { Glow } from '../../creation/shared/Glow'
import { Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import { WorldShell, Person, Camel, Spot, JacobGrass, type JacobWorldProps } from './parts'
import { roadHeight, ROAD_MOODS, ROAD_LEVEL } from './terrain'

/**
 * The road: a long descent toward distant mountains, one traveller and a
 * camel. Evening, night, and the first light of a country he does not know.
 */
export function RoadWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JacobWorldProps) {
  const quality = useQuality()
  const palette = ROAD_MOODS[Math.min(2, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const night = mood === 1

  const jacob: [number, number, number] = [1.6, roadHeight(1.6, -18), -18]
  const camel: [number, number, number] = [6.4, roadHeight(6.4, -24), -24]

  return (
    <>
      <WorldShell palette={palette} heightAt={roadHeight} waterLevel={ROAD_LEVEL} night={night} />

      {night ? <Starfield count={high ? 2200 : 1300} radius={330} size={1.6} opacity={0.92} /> : null}

      <Trees
        count={high ? 18 : 10}
        spread={280}
        heightAt={roadHeight}
        waterLevel={ROAD_LEVEL}
        scale={0.85}
        canopy={night ? '#33331f' : '#5a5a30'}
        trunk="#3f3222"
        seed={73}
        crownScale={1.05}
        avoid={(x, z) => Math.abs(x) < 14 && z > -40 && z < -6}
      />

      <JacobGrass
        heightAt={roadHeight}
        count={high ? 420 : 240}
        spread={300}
        color={night ? '#c9bf96' : '#efe3b2'}
        night={night}
        height={0.5}
        seed={211}
        avoid={(x, z) => Math.abs(x) < 8 && z > -60 && z < 16}
      />

      <Rocks heightAt={roadHeight} count={high ? 40 : 22} spread={280} seed={359} color={night ? '#4a4638' : '#7d7258'} />

      {/* the road itself: a pale band of dust */}
      <mesh position={[4, roadHeight(4, -40) + 0.06, -40]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.4, 150]} />
        <meshStandardMaterial color={night ? '#5a5240' : '#b0a07a'} roughness={1} transparent opacity={0.55} />
      </mesh>

      <Person
        position={jacob}
        profile="jacob"
        interactive={interactive}
        onProfile={onProfile}
        onHover={onHover}
        skin="#b98a63"
        cloth="#a89070"
        hair="#3a2a1c"
        facing={0.1}
        scale={0.94}
      />
      <Camel position={camel} rotation={0.4} scale={0.9} load="#7a5f3e" />

      {mood === 2 ? (
        <Glow position={[0, 18, -150]} scale={64} color={palette.accent} opacity={0.34} />
      ) : null}

      {interactive ? (
        <Spot position={[jacob[0], jacob[1] + 2, jacob[2]]} id="stone-bethel" onDiscover={onDiscover} onHover={onHover} />
      ) : null}

      <Clouds
        count={night ? 4 : 9}
        spread={360}
        height={night ? 84 : 70}
        scale={1.9}
        color={night ? '#3a3a44' : '#e8d8b8'}
        opacity={night ? 0.26 : 0.3}
        speed={0.6}
      />
      <Birds count={night ? 0 : quality.quality === 'spare' ? 3 : 7} radius={70} height={34} center={[0, 0, -50]} color="#2b2820" size={0.8} />
      <Motes count={quality.dust} spread={120} height={40} size={0.12} color={palette.accent} opacity={0.34} react={0.5} />
    </>
  )
}
