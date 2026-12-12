import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { useQuality } from '../../../lib/hooks/useQuality'
import {
  WorldShell,
  Tent,
  ExodusGrass,
  Flock,
  Rocks,
  StoneHeap,
  Person,
  Spot,
  Mountain,
  BurningBush,
  Road,
  type ExodusWorldProps,
} from './parts'
import {
  horebHeight,
  HOREB_LEVEL,
  HOREB_MOODS,
  bushHeight,
  BUSH_LEVEL,
  BUSH_MOODS,
} from './terrain'

/** Horeb: the flock, the inner desert and the mountain of God. */
export function HorebWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: ExodusWorldProps) {
  const quality = useQuality()
  const palette = HOREB_MOODS[Math.min(7, Math.max(0, mood))]
  const night = mood === 0

  const moses: [number, number, number] = [-2, horebHeight(-2, -30), -30]

  return (
    <>
      <WorldShell palette={palette} heightAt={horebHeight} waterLevel={HOREB_LEVEL} night={night} />

      <Mountain position={[22, horebHeight(22, -88) - 0.5, -88]} height={22} radius={26} color="#6a5540" accent={palette.accent} glow={mood >= 4} />
      <Mountain position={[-64, horebHeight(-64, -92) - 1, -92]} height={13} radius={18} color="#5e4c3a" />
      <ExodusGrass heightAt={horebHeight} count={quality.quality === 'spare' ? 70 : 130} spread={270} color="#b0a06a" night={night} height={0.3} seed={881} />
      <Rocks heightAt={horebHeight} count={quality.quality === 'spare' ? 34 : 52} spread={280} seed={883} color="#7a644e" />
      <Road center={[0, -36]} heightAt={horebHeight} length={70} width={2} color="#a8946a" />
      <Flock center={[12, -36]} heightAt={horebHeight} count={12} spread={10} seed={887} color="#ddd4c0" />
      <Tent position={[-24, horebHeight(-24, -42), -42]} cloth="#6e5e48" scale={1.1} />
      <StoneHeap position={[8, horebHeight(8, -42), -42]} count={10} radius={1.5} height={1.1} seed={891} accent={palette.accent} />

      <Person position={moses} profile="moses" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b6865c" cloth="#a8906a" hair="#2c2019" facing={0.7} />

      {interactive ? (
        <>
          <Spot position={[moses[0], moses[1] + 2.2, moses[2]]} id="mountain-path" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[22, horebHeight(22, -88) + 6, -88]} id="shepherd" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[8, horebHeight(8, -42) + 2.4, -42]} id="affliction" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={6} spread={340} height={64} scale={1.4} color="#d8c8b0" opacity={0.2} speed={0.36} />
      <Birds count={quality.quality === 'spare' ? 3 : 7} radius={52} height={30} center={[8, 0, -50]} color="#2b2820" size={0.78} />
      <Motes count={quality.dust} spread={120} height={34} size={0.11} color={palette.accent} opacity={0.3} react={0.4} />
      {mood >= 5 ? <Glow position={[20, 30, -128]} scale={56} color={palette.accent} opacity={0.24} /> : null}
    </>
  )
}

/** The bush: holy ground, a fire that does not consume, and no figure of God. */
export function BushWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: ExodusWorldProps) {
  const quality = useQuality()
  const palette = BUSH_MOODS[Math.min(7, Math.max(0, mood))]
  const night = true

  const bush: [number, number, number] = [7, bushHeight(7, -28), -28]
  const moses: [number, number, number] = [10, bushHeight(10, -19), -19]

  return (
    <>
      <WorldShell palette={palette} heightAt={bushHeight} waterLevel={BUSH_LEVEL} night={night} />

      <ExodusGrass heightAt={bushHeight} count={quality.quality === 'spare' ? 80 : 150} spread={250} color="#8a7a56" night height={0.26} seed={893} />
      <Rocks heightAt={bushHeight} count={quality.quality === 'spare' ? 22 : 36} spread={260} seed={897} color="#5e4c3a" />
      <Mountain position={[-56, bushHeight(-56, -92) - 1, -92]} height={12} radius={16} color="#4a3a2c" />
      <Flock center={[18, -36]} heightAt={bushHeight} count={7} spread={8} seed={907} color="#c8c0a8" />
      <BurningBush position={bush} accent={palette.accent} scale={1.45} />
      <Person position={moses} profile="moses" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b6865c" cloth="#a8906a" hair="#2c2019" facing={-1.2} />

      {/* The sandals are set on the ground: the text says he put them off. */}
      <mesh position={[9.1, bushHeight(9.1, -20.4) + 0.08, -20.4]} rotation={[0, 0.5, 0]}>
        <boxGeometry args={[0.42, 0.06, 0.22]} />
        <meshStandardMaterial color="#6a5238" roughness={1} flatShading />
      </mesh>
      <mesh position={[9.55, bushHeight(9.55, -20.2) + 0.08, -20.2]} rotation={[0, 0.3, 0]}>
        <boxGeometry args={[0.42, 0.06, 0.22]} />
        <meshStandardMaterial color="#6a5238" roughness={1} flatShading />
      </mesh>

      {interactive ? (
        <>
          <Spot position={[bush[0], bush[1] + 2.4, bush[2]]} id="burning-bush" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[9.2, bushHeight(9.2, -20) + 1.2, -20]} id="sandals" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[moses[0], bushHeight(moses[0], -19) + 2.2, -19]} id="affliction" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[12, bushHeight(12, -23) + 2.4, -23]} id="who-am-i" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[5, bushHeight(5, -24) + 2.6, -24]} id="name-question" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[7, bushHeight(7, -22) + 4.2, -22]} id="divine-name" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[14, bushHeight(14, -31) + 2.3, -31]} id="elders" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[12, bushHeight(12, -28) + 2.3, -28]} id="staff" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[4, bushHeight(4, -29) + 2.3, -29]} id="hand-sign" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[2, bushHeight(2, -33) + 2.3, -33]} id="slow-tongue" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[16, bushHeight(16, -28) + 2.3, -28]} id="aaron" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={4} spread={320} height={54} scale={1.2} color="#3a3428" opacity={0.14} speed={0.28} />
      <Motes count={quality.dust} spread={100} height={34} size={0.12} color={palette.accent} opacity={0.42} react={0.5} />
      <Glow position={[0, 7, -100]} scale={40} color={palette.accent} opacity={0.16} />
    </>
  )
}
