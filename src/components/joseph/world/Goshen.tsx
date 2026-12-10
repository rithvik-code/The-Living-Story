import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { Trees } from '../../creation/shared/Trees'
import { Rocks } from '../../afterEden/world/common'
import { useQuality } from '../../../lib/hooks/useQuality'
import {
  WorldShell,
  Tent,
  Town,
  Field,
  Palm,
  House,
  Person,
  Spot,
  JosephGrass,
  JosephWell,
  Flock,
  Camp,
  StoneHeap,
  StandingStone,
  Coffin,
  Sheaf,
  Crowd,
  DreamSky,
  type JosephWorldProps,
} from './parts'
import {
  goshenHeight,
  GOSHEN_LEVEL,
  GOSHEN_MOODS,
  genesisHeight,
  GENESIS_LEVEL,
  GENESIS_MOODS,
} from './terrain'

/** Goshen: pasture, tents, the reunion and the last blessing. */
export function GoshenWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JosephWorldProps) {
  const quality = useQuality()
  const palette = GOSHEN_MOODS[Math.min(7, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const night = mood === 0

  const jacob: [number, number, number] = [-8, goshenHeight(-8, -18), -18]
  const joseph: [number, number, number] = [2, goshenHeight(2, -20), -20]
  const benjamin: [number, number, number] = [9, goshenHeight(9, -24), -24]
  const judah: [number, number, number] = [-14, goshenHeight(-14, -26), -26]

  return (
    <>
      <WorldShell palette={palette} heightAt={goshenHeight} waterLevel={GOSHEN_LEVEL} night={night} />

      <Trees
        count={high ? 34 : 20}
        spread={300}
        heightAt={goshenHeight}
        waterLevel={GOSHEN_LEVEL}
        scale={1.1}
        canopy="#5e6a3a"
        trunk="#4a3a28"
        seed={87}
        crownScale={1.3}
        avoid={(x, z) => Math.abs(x) < 24 && z > -36 && z < 0}
      />
      <JosephGrass heightAt={goshenHeight} count={high ? 520 : 280} spread={300} color="#dfe0a8" night={night} height={0.44} seed={171} />
      <Rocks heightAt={goshenHeight} count={high ? 30 : 16} spread={270} seed={357} color="#7e7a5e" />

      <Camp center={[-20, -38]} heightAt={goshenHeight} tents={4} spread={10} seed={211} cloth="#8a7a5e" />
      <Field center={[30, -44]} heightAt={goshenHeight} rows={5} cols={9} color={mood >= 4 ? '#a89a58' : '#9d9a56'} />
      <Field center={[-38, -54]} heightAt={goshenHeight} rows={4} cols={8} color="#a89a58" />
      <Flock center={[20, -38]} heightAt={goshenHeight} count={14} spread={10} seed={221} />
      <Flock center={[-32, -46]} heightAt={goshenHeight} count={9} spread={8} seed={231} color="#d8d0bc" />
      <Town center={[54, -64]} heightAt={goshenHeight} count={6} radius={11} wall="#b8a078" roof="#8e7a56" />
      <House position={[-24, goshenHeight(-24, -50), -50]} width={5} height={2.8} wall="#b8a078" roof="#8e7656" />
      <JosephWell position={[26, goshenHeight(26, -52), -52]} accent={palette.accent} rotation={0.4} />
      <Tent position={[0, goshenHeight(0, -32), -32]} cloth="#8a7a5e" scale={1.25} />
      {[-30, -18, 34].map((x, i) => (
        <Palm key={i} position={[x, goshenHeight(x, -46 - i * 3), -46 - i * 3]} height={5.2 + (i % 2) * 0.6} scale={0.9} />
      ))}

      <Person position={jacob} profile="jacob" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a97c52" cloth="#8a7452" hair="#d8d0c0" facing={0.6} scale={0.94} />
      <Person position={joseph} profile="joseph" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#cdb894" hair="#2c2019" facing={-0.6} scale={0.94} />
      <Person position={benjamin} profile="benjamin" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#c79a72" cloth="#a89470" hair="#2c2019" facing={-0.2} scale={0.82} />
      <Person position={judah} profile="judah" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b07c50" cloth="#8a6a4a" hair="#3a2a1c" facing={0.8} scale={0.94} />
      {[0, 1, 2].map((i) => (
        <Person key={i} position={[18 + i * 3.2, goshenHeight(18 + i * 3.2, -30), -30]} profile={i === 0 ? 'manasseh' : i === 1 ? 'ephraim' : 'aseneth'} scale={i === 2 ? 0.9 : 0.72} skin="#c79a72" cloth={i === 2 ? '#b8a888' : '#a89470'} hair="#2c2019" facing={-0.6} />
      ))}

      {interactive ? (
        <>
          <Spot position={[joseph[0], joseph[1] + 2, joseph[2]]} id="reunion" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[30, goshenHeight(30, -44) + 2.4, -44]} id="goshen" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[18, goshenHeight(18, -30) + 2, -30]} id="blessing" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[-24, goshenHeight(-24, -50) + 3.4, -50]} id="burial" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[2, goshenHeight(2, -34) + 2, -34]} id="providence" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={10} spread={360} height={68} scale={1.8} color="#efe0c2" opacity={0.3} speed={0.55} />
      <Birds count={quality.quality === 'spare' ? 5 : 10} radius={64} height={28} center={[0, 0, -40]} color="#2b2820" size={0.85} />
      <Motes count={quality.dust} spread={120} height={36} size={0.13} color={palette.accent} opacity={0.38} react={0.5} />
      {mood >= 5 ? <Glow position={[0, 16, -120]} scale={54} color={palette.accent} opacity={0.26} /> : null}
    </>
  )
}

/** The end of Genesis: a coffin, a promise, and the whole story behind it. */
export function GenesisWorld({ mood, interactive = false, onDiscover, onHover }: JosephWorldProps) {
  const quality = useQuality()
  const palette = GENESIS_MOODS[Math.min(7, Math.max(0, mood))]
  const night = true

  return (
    <>
      <WorldShell palette={palette} heightAt={genesisHeight} waterLevel={GENESIS_LEVEL} night={night} />

      <JosephGrass heightAt={genesisHeight} count={quality.quality === 'spare' ? 90 : 180} spread={280} color="#8a8a70" night height={0.3} seed={181} />
      <Rocks heightAt={genesisHeight} count={quality.quality === 'spare' ? 14 : 26} spread={260} seed={367} color="#5a5a52" />

      <Coffin position={[0, genesisHeight(0, -26), -26]} scale={1.2} />
      <StandingStone position={[-12, genesisHeight(-12, -34), -34]} height={2.8} accent={palette.accent} glow={false} />
      <StandingStone position={[12, genesisHeight(12, -34), -34]} height={2.8} accent={palette.accent} glow={false} />
      <StoneHeap position={[0, genesisHeight(0, -40), -40]} count={18} radius={2.2} height={1.8} seed={377} accent={palette.accent} glow />
      <Sheaf position={[-6, genesisHeight(-6, -30), -30]} height={2.2} glow />
      <Tent position={[20, genesisHeight(20, -44), -44]} cloth="#5a5446" scale={1.1} />
      <Tent position={[-22, genesisHeight(-22, -48), -48]} cloth="#544e42" scale={1.1} />
      <Town center={[46, -70]} heightAt={genesisHeight} count={6} radius={11} wall="#6a6252" roof="#5a5448" />
      <Crowd center={[0, -34]} heightAt={genesisHeight} count={9} spread={9} seed={381} cloth="#7a7460" />
      <DreamSky center={[0, -70]} radius={80} height={40} count={14} />
      <Glow position={[0, 4, -26]} scale={9} color="#dfe8f8" opacity={0.26} />
      <Glow position={[0, 20, -130]} scale={60} color={palette.accent} opacity={0.24} />

      {interactive ? (
        <>
          <Spot position={[0, genesisHeight(0, -26) + 2.4, -26]} id="bones" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[0, genesisHeight(0, -40) + 3.4, -40]} id="providence" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[0, 20, -70]} id="stars" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={4} spread={320} height={54} scale={1.4} color="#38445a" opacity={0.18} speed={0.35} />
      <Motes count={quality.dust} spread={120} height={40} size={0.1} color={palette.accent} opacity={0.4} react={0.5} />
    </>
  )
}
