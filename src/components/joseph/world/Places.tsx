import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { Rocks } from '../../afterEden/world/common'
import { Trees } from '../../creation/shared/Trees'
import { useQuality } from '../../../lib/hooks/useQuality'
import {
  WorldShell,
  Tent,
  Altar,
  Town,
  Field,
  Palm,
  House,
  Camel,
  Person,
  Spot,
  JosephGrass,
  JosephWell,
  Flock,
  Camp,
  SheafField,
  Pit,
  Coat,
  DreamSky,
  Sheaf,
  type JosephWorldProps,
} from './parts'
import {
  canaanHeight,
  CANAAN_LEVEL,
  CANAAN_MOODS,
  dothanHeight,
  DOTHAN_LEVEL,
  DOTHAN_MOODS,
  tamarHeight,
  TAMAR_LEVEL,
  TAMAR_MOODS,
} from './terrain'

const BROTHER_CLOTH = ['#8a6a4a', '#7a6a52', '#9a7a54', '#6a5a46', '#a08a64', '#7e6a50']

/** Canaan: the household of Jacob, the coat, and the dreams. */
export function CanaanWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JosephWorldProps) {
  const quality = useQuality()
  const palette = CANAAN_MOODS[Math.min(7, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const night = mood <= 1

  const jacob: [number, number, number] = [-3, canaanHeight(-3, -15), -15]
  const joseph: [number, number, number] = [4.4, canaanHeight(4.4, -18), -18]
  const judah: [number, number, number] = [10.4, canaanHeight(10.4, -22), -22]
  const reuben: [number, number, number] = [-11, canaanHeight(-11, -24), -24]
  const benjamin: [number, number, number] = [8.2, canaanHeight(8.2, -26), -26]
  const well: [number, number, number] = [-16, canaanHeight(-16, -25), -25]

  return (
    <>
      <WorldShell palette={palette} heightAt={canaanHeight} waterLevel={CANAAN_LEVEL} night={night} />

      <Trees
        count={high ? 30 : 18}
        spread={300}
        heightAt={canaanHeight}
        waterLevel={CANAAN_LEVEL}
        scale={1.05}
        canopy={mood >= 5 ? '#5a5a34' : '#5e6236'}
        trunk="#463828"
        seed={57}
        crownScale={1.3}
        avoid={(x, z) => Math.abs(x) < 22 && z > -34 && z < 0}
      />
      <JosephGrass
        heightAt={canaanHeight}
        count={high ? 480 : 260}
        spread={300}
        color={mood >= 5 ? '#cbbd8a' : '#efe3b2'}
        night={night}
        height={0.4}
        seed={141}
        avoid={(x, z) => Math.abs(x) < 14 && z > -34 && z < 12}
      />
      <Rocks heightAt={canaanHeight} count={high ? 40 : 22} spread={280} seed={327} color="#847a62" />

      <Town center={[54, -58]} heightAt={canaanHeight} count={8} radius={14} wall="#9a8a66" roof="#87785a" />
      <Field center={[-34, -50]} heightAt={canaanHeight} rows={5} cols={9} color="#9d9a56" />
      <Camp center={[-18, -38]} heightAt={canaanHeight} tents={3} spread={9} seed={161} />
      <Flock center={[24, -42]} heightAt={canaanHeight} count={12} spread={9} seed={173} />
      <Tent position={[0, canaanHeight(0, -28), -28]} cloth="#8a7a5e" scale={1.2} />
      <JosephWell position={well} accent={palette.accent} rotation={0.5} />
      <Altar position={[0, canaanHeight(0, -34), -34]} glow={mood <= 2} accent={palette.accent} />

      <Person position={jacob} profile="jacob" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a97c52" cloth="#8a7452" hair="#c9c2b4" facing={0.4} scale={0.98} />
      <Person position={joseph} profile="joseph" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#cdb894" hair="#2c2019" facing={-0.5} scale={0.9} />
      <Person position={judah} profile="judah" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b07c50" cloth={BROTHER_CLOTH[0]} hair="#3a2a1c" facing={0.8} scale={0.94} />
      <Person position={reuben} profile="reuben" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b98a63" cloth={BROTHER_CLOTH[1]} hair="#4a3020" facing={-0.9} scale={0.98} />
      <Person position={benjamin} profile="benjamin" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#c79a72" cloth={BROTHER_CLOTH[2]} hair="#2c2019" facing={0.2} scale={0.8} />
      <Coat position={[4.4, canaanHeight(4.4, -18), -18]} scale={0.9} />
      <SheafField center={[0, -40]} heightAt={canaanHeight} count={11} radius={8} seed={821} />
      <DreamSky center={[0, -70]} radius={72} height={38} count={12} />

      {mood >= 6 ? <Glow position={[0, 16, -150]} scale={54} color={palette.accent} opacity={0.3} /> : null}

      {interactive ? (
        <>
          <Spot position={[joseph[0] + 0.8, joseph[1] + 2, joseph[2]]} id="coat" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[0, canaanHeight(0, -40) + 2.4, -40]} id="sheaves" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[0, 36, -70]} id="stars" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[well[0], well[1] + 2.6, well[2]]} id="well-jacob" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={10} spread={360} height={70} scale={1.8} color={night ? '#7a7a74' : '#efe0c2'} opacity={0.3} speed={0.55} />
      <Birds count={quality.quality === 'spare' ? 5 : 10} radius={64} height={30} center={[0, 0, -40]} color="#2b2820" size={0.9} />
      <Motes count={quality.dust} spread={120} height={40} size={0.13} color={palette.accent} opacity={0.4} react={0.5} />
    </>
  )
}

/** Dothan: the flocks, the pit and the caravan road. */
export function DothanWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JosephWorldProps) {
  const quality = useQuality()
  const palette = DOTHAN_MOODS[Math.min(7, Math.max(0, mood))]
  const high = quality.quality === 'high'

  const joseph: [number, number, number] = [-8.4, dothanHeight(-8.4, -26), -26]
  const reuben: [number, number, number] = [-13, dothanHeight(-13, -23), -23]
  const judah: [number, number, number] = [6.4, dothanHeight(6.4, -24), -24]
  const simeon: [number, number, number] = [10.4, dothanHeight(10.4, -27), -27]
  const pit: [number, number, number] = [-10, dothanHeight(-10, -30), -30]
  const traders: [number, number, number] = [30, dothanHeight(30, -50), -50]

  return (
    <>
      <WorldShell palette={palette} heightAt={dothanHeight} waterLevel={DOTHAN_LEVEL} night={mood === 0} />

      <Trees
        count={high ? 20 : 12}
        spread={300}
        heightAt={dothanHeight}
        waterLevel={DOTHAN_LEVEL}
        scale={0.9}
        canopy="#5a5a36"
        trunk="#463828"
        seed={67}
        crownScale={1.15}
        avoid={(x, z) => Math.abs(x) < 24 && z > -42 && z < 0}
      />
      <JosephGrass heightAt={dothanHeight} count={high ? 420 : 230} spread={290} color="#dfd0a0" night={mood === 0} height={0.36} seed={151} />
      <Rocks heightAt={dothanHeight} count={high ? 58 : 30} spread={280} seed={337} color="#7e745e" />
      <Flock center={[18, -38]} heightAt={dothanHeight} count={14} spread={10} seed={181} />
      <Flock center={[-30, -48]} heightAt={dothanHeight} count={9} spread={8} seed={191} color="#d8d0bc" />
      <Tent position={[24, dothanHeight(24, -62), -62]} cloth="#7a6a50" scale={1.1} />
      <JosephWell position={[34, dothanHeight(34, -38), -38]} accent={palette.accent} rotation={0.2} />

      <Pit position={pit} />
      {[0, 1].map((i) => (
        <Sheaf key={i} position={[i * 4 - 2, dothanHeight(i * 4 - 2, -44), -44]} height={1.9} lean={0.08} />
      ))}

      <Person position={joseph} profile="joseph" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#cdb894" hair="#2c2019" facing={-1.4} scale={0.9} />
      <Person position={reuben} profile="reuben" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b98a63" cloth="#6a5a46" hair="#4a3020" facing={-1} scale={0.98} />
      <Person position={judah} profile="judah" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b07c50" cloth="#8a6a4a" hair="#3a2a1c" facing={-0.6} scale={0.94} />
      <Person position={simeon} profile="simeon" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a8703f" cloth="#7a6a52" hair="#3a2a1c" facing={-0.2} scale={0.96} />
      <Camel position={[traders[0], traders[1], traders[2]]} scale={1.1} load="#8a6a44" />
      <Camel position={[traders[0] - 8, dothanHeight(traders[0] - 8, traders[2] + 4), traders[2] + 4]} scale={0.95} load="#7a5c3a" />

      {interactive ? (
        <>
          <Spot position={[pit[0], pit[1] + 2.2, pit[2]]} id="pit" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[traders[0] - 3, traders[1] + 2.6, traders[2] + 2]} id="sale" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[joseph[0], joseph[1] + 1.9, joseph[2]]} id="joseph" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={9} spread={340} height={64} scale={1.7} color="#d8c8a4" opacity={0.26} speed={0.6} />
      <Birds count={quality.quality === 'spare' ? 4 : 8} radius={70} height={26} center={[0, 0, -40]} color="#2b2820" size={0.8} />
      <Motes count={quality.dust} spread={120} height={38} size={0.14} color={palette.accent} opacity={0.35} react={0.4} />
    </>
  )
}

/** Tamar: the Shephelah road, a house, a veil and a pledge. */
export function TamarWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: JosephWorldProps) {
  const quality = useQuality()
  const palette = TAMAR_MOODS[Math.min(7, Math.max(0, mood))]
  const high = quality.quality === 'high'

  const judah: [number, number, number] = [7, tamarHeight(7, -22), -22]
  const tamar: [number, number, number] = [-7, tamarHeight(-7, -26), -26]
  const er: [number, number, number] = [12, tamarHeight(12, -30), -30]
  const onan: [number, number, number] = [15, tamarHeight(15, -34), -34]

  return (
    <>
      <WorldShell palette={palette} heightAt={tamarHeight} waterLevel={TAMAR_LEVEL} night={mood === 0} />

      <Trees
        count={high ? 26 : 15}
        spread={280}
        heightAt={tamarHeight}
        waterLevel={TAMAR_LEVEL}
        scale={1}
        canopy="#666a3a"
        trunk="#4a3a28"
        seed={77}
        crownScale={1.2}
        avoid={(x, z) => Math.abs(x) < 24 && z > -36 && z < 0}
      />
      <JosephGrass heightAt={tamarHeight} count={high ? 440 : 240} spread={280} color="#e8d8a8" night={mood === 0} height={0.38} seed={161} />
      <Rocks heightAt={tamarHeight} count={high ? 36 : 20} spread={260} seed={347} color="#8a7a5e" />

      <House position={[-24, tamarHeight(-24, -40), -40]} width={5.4} height={3} wall="#b8a078" roof="#8a7656" />
      <House position={[30, tamarHeight(30, -46), -46]} width={4.4} height={2.6} wall="#ad9670" roof="#806c4e" />
      <Town center={[46, -60]} heightAt={tamarHeight} count={6} radius={11} wall="#a08a66" roof="#8a7656" />
      <Field center={[-38, -52]} heightAt={tamarHeight} rows={4} cols={7} color="#9d9a56" />
      <Flock center={[20, -42]} heightAt={tamarHeight} count={10} spread={8} seed={201} />
      {[0, 1, 2].map((i) => (
        <Palm key={i} position={[i * 6 - 8, tamarHeight(i * 6 - 8, -46), -46]} height={5 + i * 0.4} scale={0.85} />
      ))}

      <Person position={judah} profile="judah" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b07c50" cloth="#8a6a4a" hair="#3a2a1c" facing={0.6} scale={0.96} />
      <Person position={tamar} profile="tamar" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#c79a72" cloth="#b8a888" hair="#2c2019" facing={-0.8} scale={0.9} />
      <Person position={er} profile="er" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b98a63" cloth="#7a6a52" hair="#3a2a1c" facing={0.4} scale={0.94} />
      <Person position={onan} profile="onan" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b98a63" cloth="#6a5a46" hair="#3a2a1c" facing={0.8} scale={0.94} />
      {[0, 1].map((i) => (
        <Person key={i} position={[-4 + i * 2.2, tamarHeight(-4 + i * 2.2, -32), -32]} profile={i ? 'zerah' : 'perez'} scale={0.6} skin="#c79a72" cloth={i ? '#a8564a' : '#b89458'} hair="#2c2019" facing={-0.4} />
      ))}

      {interactive ? (
        <>
          <Spot position={[tamar[0], tamar[1] + 1.9, tamar[2]]} id="tamar" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[-4, tamarHeight(-4, -32) + 1.3, -32]} id="genealogy" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[judah[0], judah[1] + 1.9, judah[2]]} id="judah" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={8} spread={320} height={60} scale={1.7} color="#e0cba4" opacity={0.28} speed={0.5} />
      <Birds count={quality.quality === 'spare' ? 4 : 7} radius={60} height={24} center={[0, 0, -36]} color="#2b2820" size={0.8} />
      <Motes count={quality.dust} spread={110} height={34} size={0.13} color={palette.accent} opacity={0.35} react={0.45} />
    </>
  )
}
