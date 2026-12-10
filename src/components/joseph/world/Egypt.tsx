import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { Rocks } from '../../afterEden/world/common'
import { Trees } from '../../creation/shared/Trees'
import { useQuality } from '../../../lib/hooks/useQuality'
import {
  WorldShell,
  House,
  Palm,
  Town,
  Field,
  Column,
  Person,
  Spot,
  JosephGrass,
  Flock,
  Sheaf,
  Granary,
  PrisonBlock,
  PalaceHall,
  SilverCup,
  Cattle,
  Sacks,
  Crowd,
  RiverBank,
  Tent,
  type JosephWorldProps,
} from './parts'
import {
  egyptHeight,
  EGYPT_LEVEL,
  EGYPT_MOODS,
  potipharHeight,
  POTIPHAR_LEVEL,
  POTIPHAR_MOODS,
  prisonHeight,
  PRISON_LEVEL,
  PRISON_MOODS,
  palaceHeight,
  PALACE_LEVEL,
  PALACE_MOODS,
  granaryHeight,
  GRANARY_LEVEL,
  GRANARY_MOODS,
} from './terrain'

/** Putiphar's house: a courtyard, palms and a closed door. */
export function PotipharWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JosephWorldProps) {
  const quality = useQuality()
  const palette = POTIPHAR_MOODS[Math.min(7, Math.max(0, mood))]
  const high = quality.quality === 'high'

  const joseph: [number, number, number] = [0, potipharHeight(0, -16), -16]
  const potiphar: [number, number, number] = [9, potipharHeight(9, -22), -22]
  const wife: [number, number, number] = [5.6, potipharHeight(5.6, -27), -27]
  const house: [number, number, number] = [0, potipharHeight(0, -36), -36]

  return (
    <>
      <WorldShell palette={palette} heightAt={potipharHeight} waterLevel={POTIPHAR_LEVEL} night={mood === 0} />

      <House position={house} width={9} height={4.4} wall="#c9b48a" roof="#9a855e" />
      <House position={[-16, potipharHeight(-16, -42), -42]} width={5} height={3} wall="#b8a078" roof="#8a7656" />
      <Column position={[-5, potipharHeight(-5, -24), -24]} height={4.6} color="#d8c8a4" />
      <Column position={[5, potipharHeight(5, -24), -24]} height={4.6} color="#d8c8a4" />
      <Town center={[52, -64]} heightAt={potipharHeight} count={7} radius={12} wall="#c0a878" roof="#9a855e" />
      <Field center={[-34, -50]} heightAt={potipharHeight} rows={4} cols={8} color="#9d9a56" />
      <Flock center={[26, -46]} heightAt={potipharHeight} count={8} spread={8} seed={501} />
      {[-22, 22, -30, 30].map((x, i) => (
        <Palm key={i} position={[x, potipharHeight(x, -50 - i * 4), -50 - i * 4]} height={5.4 + (i % 2)} scale={0.9} />
      ))}

      <Person position={joseph} profile="joseph" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#cdb894" hair="#2c2019" facing={0.2} scale={0.92} />
      <Person position={potiphar} profile="potiphar" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a87a52" cloth="#b8a888" hair="#2c2019" facing={-0.8} scale={0.98} />
      <Person position={wife} profile="potiphars-wife" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#c79a72" cloth="#c9a878" hair="#2c2019" facing={-1.4} scale={0.92} />

      {interactive ? (
        <>
          <Spot position={[house[0], house[1] + 3.4, house[2] + 2]} id="potiphar-house" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[wife[0], wife[1] + 1.9, wife[2]]} id="false-accusation" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[joseph[0], joseph[1] + 1.9, joseph[2]]} id="joseph" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={8} spread={340} height={66} scale={1.7} color="#efdcb4" opacity={0.28} speed={0.5} />
      <Birds count={quality.quality === 'spare' ? 4 : 7} radius={60} height={26} center={[0, 0, -36]} color="#2b2820" size={0.8} />
      <Motes count={quality.dust} spread={110} height={36} size={0.13} color={palette.accent} opacity={0.34} react={0.4} />
    </>
  )
}

/** The prison: low stone, a barred window, and two servants. */
export function PrisonWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JosephWorldProps) {
  const quality = useQuality()
  const palette = PRISON_MOODS[Math.min(7, Math.max(0, mood))]

  const joseph: [number, number, number] = [0, prisonHeight(0, -15), -15]
  const cupbearer: [number, number, number] = [-5.4, prisonHeight(-5.4, -22), -22]
  const baker: [number, number, number] = [5.4, prisonHeight(5.4, -22), -22]

  return (
    <>
      <WorldShell palette={palette} heightAt={prisonHeight} waterLevel={PRISON_LEVEL} night={mood === 0} />

      <PrisonBlock position={[0, prisonHeight(0, -38), -38]} width={16} height={4.2} depth={9} color="#6a6252" />
      <PrisonBlock position={[-13, prisonHeight(-13, -46), -46]} width={9} height={3.4} depth={7} rotation={0.3} color="#625a4a" />
      <PrisonBlock position={[14, prisonHeight(14, -48), -48]} width={8} height={3} depth={6} rotation={-0.4} color="#5c5446" />
      <Tent position={[-20, prisonHeight(-20, -30), -30]} cloth="#5a5244" scale={0.9} />
      <Field center={[26, -56]} heightAt={prisonHeight} rows={3} cols={6} color="#7a7444" />

      <Person position={joseph} profile="joseph" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#a89a80" hair="#2c2019" facing={0.2} scale={0.92} />
      <Person position={cupbearer} profile="cupbearer" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a87a52" cloth="#8a7a5c" hair="#2c2019" facing={-0.6} scale={0.92} />
      <Person position={baker} profile="baker" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b07c50" cloth="#9a8464" hair="#3a2a1c" facing={0.6} scale={0.92} />

      {interactive ? (
        <>
          <Spot position={[0, prisonHeight(0, -38) + 4.8, -34]} id="prison" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[cupbearer[0], cupbearer[1] + 1.9, cupbearer[2]]} id="cupbearer-dream" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[baker[0], baker[1] + 1.9, baker[2]]} id="baker-dream" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={6} spread={300} height={58} scale={1.5} color="#6a6a64" opacity={0.2} speed={0.4} />
      <Motes count={quality.dust} spread={90} height={30} size={0.12} color={palette.accent} opacity={0.3} react={0.3} />
    </>
  )
}

/** Pharaoh's palace: the hall, the dais, and the dreams. */
export function PalaceWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JosephWorldProps) {
  const quality = useQuality()
  const palette = PALACE_MOODS[Math.min(7, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const dream = mood <= 3

  const joseph: [number, number, number] = [0, palaceHeight(0, -17), -17]
  const pharaoh: [number, number, number] = [0, palaceHeight(0, -30), -30]
  const cupbearer: [number, number, number] = [-9, palaceHeight(-9, -26), -26]

  return (
    <>
      <WorldShell palette={palette} heightAt={palaceHeight} waterLevel={PALACE_LEVEL} night={mood === 0} />

      <PalaceHall position={[0, palaceHeight(0, -40), -40]} accent={palette.accent} width={22} depth={24} />
      <Column position={[-16, palaceHeight(-16, -30), -30]} height={7} color="#e2d2ac" />
      <Column position={[16, palaceHeight(16, -30), -30]} height={7} color="#e2d2ac" />
      <Column position={[-22, palaceHeight(-22, -48), -48]} height={6} color="#d8c8a4" />
      <Column position={[22, palaceHeight(22, -48), -48]} height={6} color="#d8c8a4" />
      <RiverBank center={[-64, -30]} heightAt={palaceHeight} length={140} width={18} color="#3c5a5e" />
      <Town center={[56, -70]} heightAt={palaceHeight} count={9} radius={14} wall="#c9b48a" roof="#a08c62" />
      <Field center={[-34, -58]} heightAt={palaceHeight} rows={4} cols={8} color="#a09a58" />
      {[-30, 30].map((x, i) => (
        <Palm key={i} position={[x, palaceHeight(x, -58), -58]} height={5.6} scale={0.9} />
      ))}

      <Person position={joseph} profile="joseph" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#cdb894" hair="#2c2019" facing={0} scale={0.94} />
      <Person position={pharaoh} profile="pharaoh" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a87a52" cloth="#b8925e" hair="#1c1612" facing={0} scale={1} />
      <Person position={cupbearer} profile="cupbearer" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a87a52" cloth="#8a7a5c" hair="#2c2019" facing={0.4} scale={0.9} />

      {dream ? <Cattle center={[-10, -52]} heightAt={palaceHeight} count={7} spread={7} seed={511} /> : null}
      {dream ? <Cattle center={[-10, -58]} heightAt={palaceHeight} count={7} spread={6} seed={521} lean /> : null}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Sheaf key={i} position={[-2 + i * 2.2, palaceHeight(-2 + i * 2.2, -56), -56]} height={1.4 + (i % 2) * 0.3} lean={i > 3 ? 0.14 : 0} />
      ))}
      <SilverCup position={[11, palaceHeight(11, -24), -24]} scale={1.1} />
      <Glow position={[0, 8, -30]} scale={10} color={palette.accent} opacity={0.24} />

      {interactive ? (
        <>
          <Spot position={[-10, palaceHeight(-10, -52) + 3, -52]} id="cows" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[2, palaceHeight(2, -56) + 2.4, -56]} id="grain-dream" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[pharaoh[0], pharaoh[1] + 2.4, pharaoh[2]]} id="interpretation" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[joseph[0] + 3, joseph[1] + 2.1, joseph[2]]} id="rise" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[11, palaceHeight(11, -24) + 1.9, -24]} id="cup" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[6, palaceHeight(6, -30) + 2, -30]} id="reveal" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={8} spread={360} height={72} scale={1.8} color="#f0dcae" opacity={0.26} speed={0.45} />
      <Birds count={quality.quality === 'spare' ? 4 : 8} radius={70} height={30} center={[0, 0, -44]} color="#2b2820" size={0.8} />
      <Motes count={quality.dust} spread={120} height={40} size={0.13} color={palette.accent} opacity={0.36} react={0.5} />
      {high ? <Glow position={[0, 10, -80]} scale={44} color={palette.accent} opacity={0.18} /> : null}
    </>
  )
}

/** The granaries: plenty, then famine, in the same composed land. */
export function GranaryWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JosephWorldProps) {
  const quality = useQuality()
  const palette = GRANARY_MOODS[Math.min(7, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const famine = mood >= 4

  const joseph: [number, number, number] = [2, granaryHeight(2, -16), -16]

  return (
    <>
      <WorldShell palette={palette} heightAt={granaryHeight} waterLevel={GRANARY_LEVEL} night={mood === 0} />

      <Granary position={[-16, granaryHeight(-16, -44), -44]} height={6.2} width={4.2} color={famine ? '#9a8258' : '#b09464'} glow={!famine} />
      <Granary position={[-4, granaryHeight(-4, -50), -50]} height={5.4} width={3.6} color={famine ? '#927a52' : '#b89c6c'} />
      <Granary position={[10, granaryHeight(10, -46), -46]} height={5.8} width={3.8} color={famine ? '#8e7650' : '#ad9060'} />
      <Granary position={[24, granaryHeight(24, -54), -54]} height={4.8} width={3.2} color={famine ? '#8a724e' : '#b09464'} />
      <Field center={[-36, -54]} heightAt={granaryHeight} rows={5} cols={9} color={famine ? '#8a7a52' : '#b0a05e'} />
      <Field center={[38, -46]} heightAt={granaryHeight} rows={4} cols={7} color={famine ? '#8a7a52' : '#a89a5a'} />
      <Town center={[52, -70]} heightAt={granaryHeight} count={7} radius={12} wall="#b8a078" roof="#967e56" />
      <Sacks center={[-2, -34]} heightAt={granaryHeight} count={8} spread={5} seed={531} />
      <Sacks center={[16, -36]} heightAt={granaryHeight} count={6} spread={4} seed={541} />
      <Crowd center={[4, -40]} heightAt={granaryHeight} count={7} spread={8} seed={551} cloth="#a89470" />
      {!famine
        ? [-24, -40, 28].map((x, i) => (
            <Palm key={i} position={[x, granaryHeight(x, -44 - i * 2), -44 - i * 2]} height={5 + i * 0.3} scale={0.85} />
          ))
        : null}

      <Person position={joseph} profile="joseph" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#cdb894" hair="#2c2019" facing={-0.4} scale={0.94} />
      <Person position={[-8, granaryHeight(-8, -28), -28]} profile="cupbearer" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a87a52" cloth="#8a7a5c" hair="#2c2019" facing={0.6} scale={0.88} />

      {interactive ? (
        <>
          <Spot position={[-16, granaryHeight(-16, -44) + 7, -44]} id="granaries" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[0, granaryHeight(0, -58) + 2, -58]} id="famine" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[joseph[0], joseph[1] + 1.9, joseph[2]]} id="joseph" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={famine ? 4 : 9} spread={340} height={62} scale={1.7} color={famine ? '#b0a07c' : '#efe0c2'} opacity={famine ? 0.18 : 0.26} speed={0.5} />
      <Birds count={famine ? 2 : quality.quality === 'spare' ? 4 : 8} radius={64} height={24} center={[0, 0, -42]} color="#2b2820" size={0.8} />
      <Motes count={quality.dust} spread={110} height={34} size={0.13} color={palette.accent} opacity={0.32} react={0.4} />
    </>
  )
}
