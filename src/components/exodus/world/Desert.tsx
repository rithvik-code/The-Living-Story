import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { useQuality } from '../../../lib/hooks/useQuality'
import {
  WorldShell,
  Tent,
  Palm,
  ExodusWell,
  ExodusGrass,
  Flock,
  Camp,
  Rocks,
  StoneHeap,
  StandingStone,
  People,
  Person,
  Spot,
  Road,
  type ExodusWorldProps,
} from './parts'
import {
  midianHeight,
  MIDIAN_LEVEL,
  MIDIAN_MOODS,
  roadHeight,
  ROAD_LEVEL,
  ROAD_MOODS,
} from './terrain'

/** Madian: the well, the flock, and the family of Jethro. */
export function MidianWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: ExodusWorldProps) {
  const quality = useQuality()
  const palette = MIDIAN_MOODS[Math.min(7, Math.max(0, mood))]
  const night = mood === 0

  const well: [number, number, number] = [2, midianHeight(2, -34), -34]
  const moses: [number, number, number] = [-4, midianHeight(-4, -30), -30]
  const zipporah: [number, number, number] = [8, midianHeight(8, -31), -31]
  const jethro: [number, number, number] = [14, midianHeight(14, -38), -38]
  const gershom: [number, number, number] = [12, midianHeight(12, -30), -30]

  return (
    <>
      <WorldShell palette={palette} heightAt={midianHeight} waterLevel={MIDIAN_LEVEL} night={night} />

      <ExodusGrass heightAt={midianHeight} count={quality.quality === 'spare' ? 90 : 170} spread={280} color="#b0a06a" night={night} height={0.32} seed={821} />
      <Rocks heightAt={midianHeight} count={quality.quality === 'spare' ? 30 : 46} spread={280} seed={827} color="#7a644e" />

      <ExodusWell position={well} accent={palette.accent} rotation={0.3} />
      <Flock center={[20, -40]} heightAt={midianHeight} count={14} spread={11} seed={829} color="#ddd4c0" />
      <Flock center={[-16, -44]} heightAt={midianHeight} count={8} spread={8} seed={839} color="#c8c0a8" />
      <Camp center={[22, -44]} heightAt={midianHeight} tents={4} spread={11} seed={841} cloth="#7a6a52" />
      <Tent position={[-18, midianHeight(-18, -40), -40]} cloth="#6e5e48" scale={1.2} />
      <StoneHeap position={[30, midianHeight(30, -52), -52]} count={14} radius={1.8} height={1.4} seed={847} accent={palette.accent} />
      <Palm position={[30, midianHeight(30, -38), -38]} height={5.4} scale={0.9} />
      <Palm position={[-26, midianHeight(-26, -52), -52]} height={4.8} scale={0.82} />

      <Person position={moses} profile="moses" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b6865c" cloth="#a8906a" hair="#2c2019" facing={0.5} />
      <Person position={zipporah} profile="zipporah" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#b8a078" hair="#2c2019" facing={-0.6} scale={0.9} />
      <Person position={jethro} profile="jethro" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a97c52" cloth="#8a7252" hair="#d8d0c0" facing={-0.5} scale={0.94} />
      <Person position={gershom} profile="gershom" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#c79a72" cloth="#b8a078" hair="#2c2019" facing={0.2} scale={0.5} />
      <People center={[6, -39]} heightAt={midianHeight} count={6} spread={6} seed={853} cloth="#947c5c" />

      {interactive ? (
        <>
          <Spot position={[well[0], well[1] + 2.2, well[2]]} id="well-midian" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[zipporah[0], zipporah[1] + 2.1, zipporah[2]]} id="sephora" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[moses[0], moses[1] + 2.2, moses[2]]} id="shepherd" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={7} spread={340} height={64} scale={1.5} color="#d8b898" opacity={0.24} speed={0.4} />
      <Birds count={quality.quality === 'spare' ? 3 : 7} radius={54} height={24} center={[8, 0, -40]} color="#2b2820" size={0.8} />
      <Motes count={quality.dust} spread={120} height={32} size={0.12} color={palette.accent} opacity={0.34} react={0.45} />
      {mood >= 4 ? <Glow position={[0, 12, -106]} scale={40} color={palette.accent} opacity={0.22} /> : null}
    </>
  )
}

/** The road back: a tent at the lodging place, and the family on the way. */
export function RoadWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: ExodusWorldProps) {
  const quality = useQuality()
  const palette = ROAD_MOODS[Math.min(7, Math.max(0, mood))]
  const night = mood === 0

  const moses: [number, number, number] = [0, roadHeight(0, -30), -30]
  const zipporah: [number, number, number] = [5, roadHeight(5, -32), -32]
  const gershom: [number, number, number] = [8, roadHeight(8, -33), -33]
  const tent: [number, number, number] = [-14, roadHeight(-14, -42), -42]

  return (
    <>
      <WorldShell palette={palette} heightAt={roadHeight} waterLevel={ROAD_LEVEL} night={night} />

      <ExodusGrass heightAt={roadHeight} count={quality.quality === 'spare' ? 100 : 190} spread={290} color="#b0a06a" night={night} height={0.3} seed={857} />
      <Rocks heightAt={roadHeight} count={quality.quality === 'spare' ? 26 : 40} spread={280} seed={859} color="#7e6a50" />
      <Road center={[0, -42]} heightAt={roadHeight} length={96} width={2.4} />
      <Camp center={[-14, -42]} heightAt={roadHeight} tents={2} spread={7} seed={863} cloth="#7a6a52" />
      <Tent position={tent} cloth="#6e5e48" scale={1.15} />
      <StandingStone position={[18, roadHeight(18, -40), -40]} height={2.6} accent={palette.accent} glow={false} />
      <StoneHeap position={[-24, roadHeight(-24, -50), -50]} count={12} radius={1.7} height={1.2} seed={877} accent={palette.accent} />
      <Palm position={[26, roadHeight(26, -48), -48]} height={5.2} scale={0.85} />

      <Person position={moses} profile="moses" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b6865c" cloth="#b49c70" hair="#2c2019" facing={0.2} />
      <Person position={zipporah} profile="zipporah" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#b8a078" hair="#2c2019" facing={-0.4} scale={0.9} />
      <Person position={gershom} profile="gershom" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#c79a72" cloth="#b8a078" hair="#2c2019" facing={0.1} scale={0.5} />

      {interactive ? (
        <>
          <Spot position={[0, roadHeight(0, -30) + 2.2, -30]} id="return-road" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[tent[0], tent[1] + 2.2, tent[2]]} id="lodging" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={6} spread={340} height={62} scale={1.4} color="#d8c8a8" opacity={0.22} speed={0.38} />
      <Motes count={quality.dust} spread={120} height={30} size={0.11} color={palette.accent} opacity={0.3} react={0.4} />
      {mood >= 4 ? <Glow position={[0, 14, -110]} scale={42} color={palette.accent} opacity={0.2} /> : null}
    </>
  )
}
