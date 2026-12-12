import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { Trees } from '../../creation/shared/Trees'
import { useQuality } from '../../../lib/hooks/useQuality'
import {
  WorldShell,
  House,
  Town,
  Field,
  Palm,
  Column,
  Tent,
  ExodusWell,
  ExodusGrass,
  Flock,
  Camp,
  Rocks,
  People,
  Person,
  Spot,
  BrickYard,
  Storehouse,
  PalaceHall,
  ReedBasket,
  Papyrus,
  type ExodusWorldProps,
} from './parts'
import {
  egyptHeight,
  EGYPT_LEVEL,
  EGYPT_MOODS,
  palaceHeight,
  PALACE_LEVEL,
  PALACE_MOODS,
  labourHeight,
  LABOUR_LEVEL,
  LABOUR_MOODS,
  nileHeight,
  NILE_LEVEL,
  NILE_MOODS,
} from './terrain'

/** Egypt: the settlement in Goshen, the elders, and the burden. */
export function EgyptSettlementWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: ExodusWorldProps) {
  const quality = useQuality()
  const palette = EGYPT_MOODS[Math.min(7, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const night = mood === 0

  const moses: [number, number, number] = [-2, egyptHeight(-2, -28), -28]
  const aaron: [number, number, number] = [-8, egyptHeight(-8, -30), -30]
  const jochebed: [number, number, number] = [-22, egyptHeight(-22, -30), -30]
  const amram: [number, number, number] = [-27, egyptHeight(-27, -33), -33]
  const miriam: [number, number, number] = [-17, egyptHeight(-17, -27), -27]
  const elders: [number, number, number] = [16, egyptHeight(16, -32), -32]

  return (
    <>
      <WorldShell palette={palette} heightAt={egyptHeight} waterLevel={EGYPT_LEVEL} night={night} />

      <Trees
        count={high ? 26 : 15}
        spread={300}
        heightAt={egyptHeight}
        waterLevel={EGYPT_LEVEL}
        scale={0.95}
        canopy="#6a703e"
        trunk="#4a3a28"
        seed={713}
        crownScale={1.2}
        avoid={(x, z) => Math.abs(x) < 30 && z > -44 && z < -12}
      />
      <ExodusGrass heightAt={egyptHeight} count={high ? 380 : 210} spread={300} color="#c2c080" night={night} height={0.38} seed={719} />
      <Rocks heightAt={egyptHeight} count={high ? 22 : 12} spread={270} seed={727} color="#8a7a58" />

      <Town center={[48, -62]} heightAt={egyptHeight} count={8} radius={14} wall="#b8905c" roof="#8e7048" />
      <House position={[-24, egyptHeight(-24, -46), -46]} width={5} height={2.7} wall="#b08a5c" roof="#8a6a44" rotation={0.2} />
      <House position={[-34, egyptHeight(-34, -52), -52]} width={4.2} height={2.4} wall="#a88254" roof="#826440" rotation={-0.1} />
      <Tent position={[24, egyptHeight(24, -48), -48]} cloth="#9a8660" scale={1.05} />
      <ExodusWell position={[34, egyptHeight(34, -46), -46]} accent={palette.accent} />
      <Field center={[4, -52]} heightAt={egyptHeight} rows={4} cols={8} color="#a8a45e" />
      <Field center={[-38, -58]} heightAt={egyptHeight} rows={3} cols={7} color="#9e9a58" />
      <Camp center={[26, -36]} heightAt={egyptHeight} tents={3} spread={9} seed={731} cloth="#9a8660" />
      {[-36, -29, 42].map((x, i) => (
        <Palm key={i} position={[x, egyptHeight(x, -44 - i * 4), -44 - i * 4]} height={5 + (i % 2) * 0.8} scale={0.85} />
      ))}

      <Person position={moses} profile="moses" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b6865c" cloth="#b49c70" hair="#2c2019" facing={0.5} />
      <Person position={aaron} profile="aaron" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#a8906a" hair="#3a2a1c" facing={-0.2} />
      <Person position={jochebed} profile="jochebed" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a97c52" cloth="#9a7a56" hair="#2c2019" facing={0.7} scale={0.92} />
      <Person position={amram} profile="amram" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a4744c" cloth="#8a7252" hair="#2c2019" facing={0.2} scale={0.94} />
      <Person position={miriam} profile="miriam" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#b8a078" hair="#3a2a1c" facing={-0.6} scale={0.84} />
      <Person position={elders} profile="elders" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a97c52" cloth="#8e7656" hair="#d8d0c0" facing={-0.4} scale={0.92} />
      <People center={[40, -46]} heightAt={egyptHeight} count={6} spread={6} seed={733} cloth="#9a845e" />

      {interactive ? (
        <>
          <Spot position={[48, egyptHeight(48, -62) + 3, -62]} id="settlement" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[0, egyptHeight(0, -28) + 2.2, -28]} id="oversight" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[16, egyptHeight(16, -32) + 2.2, -32]} id="elders-believed" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[-20, egyptHeight(-20, -50) + 2.2, -50]} id="flight" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[0, egyptHeight(0, -20) + 2.4, -20]} id="covenant-six" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={10} spread={360} height={68} scale={1.7} color="#efe0c2" opacity={0.3} speed={0.5} />
      <Birds count={quality.quality === 'spare' ? 4 : 9} radius={62} height={28} center={[0, 0, -40]} color="#2b2820" size={0.8} />
      <Motes count={quality.dust} spread={120} height={36} size={0.12} color={palette.accent} opacity={0.34} react={0.45} />
      {mood >= 5 ? <Glow position={[0, 18, -118]} scale={50} color={palette.accent} opacity={0.22} /> : null}
    </>
  )
}

/** The court of Pharaoh: the unnamed king, the midwives, and the first refusal. */
export function PalaceWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: ExodusWorldProps) {
  const quality = useQuality()
  const palette = PALACE_MOODS[Math.min(7, Math.max(0, mood))]
  const night = mood === 0

  const pharaoh: [number, number, number] = [0, palaceHeight(0, -45) + 0.95, -45]
  const moses: [number, number, number] = [-7, palaceHeight(-7, -30), -30]
  const aaron: [number, number, number] = [-4, palaceHeight(-4, -31), -31]
  const midwife1: [number, number, number] = [6, palaceHeight(6, -33), -33]
  const midwife2: [number, number, number] = [9, palaceHeight(9, -35), -35]
  const daughter: [number, number, number] = [13, palaceHeight(13, -29), -29]

  return (
    <>
      <WorldShell palette={palette} heightAt={palaceHeight} waterLevel={PALACE_LEVEL} night={night} />

      <PalaceHall position={[0, palaceHeight(0, -42), -42]} accent={palette.accent} width={18} depth={22} />
      <Column position={[-11, palaceHeight(-11, -28), -28]} height={5.2} color="#d8c8a4" />
      <Column position={[11, palaceHeight(11, -28), -28]} height={5.2} color="#d8c8a4" />
      <House position={[-20, palaceHeight(-20, -48), -48]} width={5} height={3.2} wall="#c9b48a" roof="#9a855e" />
      <House position={[20, palaceHeight(20, -50), -50]} width={4.4} height={2.8} wall="#c2ad84" roof="#927d58" />
      <ExodusGrass heightAt={palaceHeight} count={quality.quality === 'spare' ? 80 : 150} spread={240} color="#b8b07a" night={night} height={0.3} seed={741} />
      <Rocks heightAt={palaceHeight} count={quality.quality === 'spare' ? 10 : 18} spread={240} seed={743} color="#8e7c60" />
      {[-16, 17].map((x, i) => (
        <Palm key={i} position={[x, palaceHeight(x, -40 - i * 5), -40 - i * 5]} height={5.8} scale={0.9} />
      ))}

      <Person position={pharaoh} profile="pharaoh" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a97c52" cloth="#c9a24e" hair="#2c2019" facing={0.1} scale={1.02} />
      <Person position={moses} profile="moses" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b6865c" cloth="#b49c70" hair="#2c2019" facing={0.2} />
      <Person position={aaron} profile="aaron" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#a8906a" hair="#3a2a1c" facing={0.3} />
      <Person position={midwife1} profile="shiphrah" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a97c52" cloth="#9a7e5e" hair="#2c2019" facing={-0.7} scale={0.9} />
      <Person position={midwife2} profile="puah" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b07c50" cloth="#a88664" hair="#3a2a1c" facing={-0.5} scale={0.9} />
      <Person position={daughter} profile="pharaohs-daughter" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#c79a72" cloth="#d8c8a4" hair="#2c2019" facing={-0.8} scale={0.88} />

      {interactive ? (
        <>
          <Spot position={[0, palaceHeight(0, -45) + 3.4, -45]} id="throne" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[6, palaceHeight(6, -33) + 2.2, -33]} id="midwife-command" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[9, palaceHeight(9, -35) + 2.2, -35]} id="midwives" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[-7, palaceHeight(-7, -30) + 2.2, -30]} id="pharaoh-refusal" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[-4, palaceHeight(-4, -31) + 2.2, -31]} id="charge" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[13, palaceHeight(13, -29) + 2.1, -29]} id="teaser" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={5} spread={320} height={58} scale={1.3} color="#a88868" opacity={0.16} speed={0.3} />
      <Motes count={quality.dust} spread={110} height={32} size={0.1} color={palette.accent} opacity={0.3} react={0.4} />
      <Glow position={[0, 10, -58]} scale={30} color={palette.accent} opacity={0.22} />
    </>
  )
}

/** The labour: brick-yards, store-cities, and the same tale of bricks. */
export function LabourWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: ExodusWorldProps) {
  const quality = useQuality()
  const palette = LABOUR_MOODS[Math.min(7, Math.max(0, mood))]
  const night = mood === 0

  const moses: [number, number, number] = [-8, labourHeight(-8, -30), -30]
  const aaron: [number, number, number] = [-3, labourHeight(-3, -32), -32]
  const elders: [number, number, number] = [10, labourHeight(10, -28), -28]

  return (
    <>
      <WorldShell palette={palette} heightAt={labourHeight} waterLevel={LABOUR_LEVEL} night={night} />

      <ExodusGrass heightAt={labourHeight} count={quality.quality === 'spare' ? 60 : 120} spread={260} color="#b8aa70" night={night} height={0.28} seed={751} />
      <Rocks heightAt={labourHeight} count={quality.quality === 'spare' ? 12 : 22} spread={260} seed={757} color="#8a7a58" />
      <Storehouse position={[26, labourHeight(26, -52), -52]} width={12} height={4.6} depth={8} rotation={0.1} />
      <Storehouse position={[40, labourHeight(40, -60), -60]} width={9} height={3.8} depth={7} rotation={-0.2} color="#a88254" />
      <Storehouse position={[-26, labourHeight(-26, -54), -54]} width={8} height={3.4} depth={6} rotation={0.3} color="#a07a4e" />
      <BrickYard center={[2, -38]} heightAt={labourHeight} count={9} spread={10} seed={761} />
      <BrickYard center={[-16, -46]} heightAt={labourHeight} count={5} spread={7} seed={769} />
      <House position={[-36, labourHeight(-36, -48), -48]} width={4.4} height={2.4} wall="#a88254" roof="#826440" />
      <Field center={[30, -44]} heightAt={labourHeight} rows={3} cols={6} color="#9e9a58" />

      <Person position={moses} profile="moses" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b6865c" cloth="#b49c70" hair="#2c2019" facing={0.4} />
      <Person position={aaron} profile="aaron" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#a8906a" hair="#3a2a1c" facing={0.2} />
      <Person position={elders} profile="elders" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a97c52" cloth="#8e7656" hair="#d8d0c0" facing={-0.4} scale={0.9} />
      <People center={[16, -42]} heightAt={labourHeight} count={8} spread={7} seed={773} cloth="#9a845e" />
      <People center={[-8, -46]} heightAt={labourHeight} count={6} spread={6} seed={779} cloth="#8e7a58" />

      {interactive ? (
        <>
          <Spot position={[26, labourHeight(26, -52) + 3.4, -52]} id="store-cities" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[2, labourHeight(2, -38) + 2.3, -38]} id="brick-yards" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[10, labourHeight(10, -28) + 2.2, -28]} id="officers" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={7} spread={340} height={60} scale={1.4} color="#d8c0a0" opacity={0.24} speed={0.4} />
      <Motes count={quality.dust} spread={130} height={34} size={0.14} color={palette.accent} opacity={0.4} react={0.55} />
      {mood >= 5 ? <Glow position={[0, 16, -110]} scale={46} color={palette.accent} opacity={0.2} /> : null}
    </>
  )
}

/** The Nile: reeds, water, the basket, and the daughter of Pharaoh. */
export function NileWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: ExodusWorldProps) {
  const quality = useQuality()
  const palette = NILE_MOODS[Math.min(7, Math.max(0, mood))]
  const night = mood === 0

  const basket: [number, number, number] = [-20, nileHeight(-20, -26) + 0.1, -26]
  const princess: [number, number, number] = [-11, nileHeight(-11, -24), -24]
  const miriam: [number, number, number] = [-28, nileHeight(-28, -22), -22]
  const jochebed: [number, number, number] = [-33, nileHeight(-33, -28), -28]
  const moses: [number, number, number] = [8, nileHeight(8, -32), -32]

  return (
    <>
      <WorldShell palette={palette} heightAt={nileHeight} waterLevel={NILE_LEVEL} night={night} />

      <mesh position={[-34, NILE_LEVEL, -24]} rotation={[-Math.PI / 2, 0, 0.02]} receiveShadow>
        <planeGeometry args={[34, 120, 1, 1]} />
        <meshStandardMaterial color="#315a5e" roughness={0.24} metalness={0.14} transparent opacity={0.92} />
      </mesh>
      <mesh position={[-34, NILE_LEVEL + 0.02, -24]} rotation={[-Math.PI / 2, 0, 0.02]}>
        <planeGeometry args={[30, 112, 1, 1]} />
        <meshStandardMaterial color="#4a7a78" roughness={0.2} metalness={0.08} transparent opacity={0.3} />
      </mesh>

      <Papyrus center={[-19, -26]} heightAt={nileHeight} count={quality.quality === 'spare' ? 16 : 30} spread={12} seed={787} color="#5e6a38" />
      <Papyrus center={[-40, -48]} heightAt={nileHeight} count={quality.quality === 'spare' ? 10 : 18} spread={10} seed={797} color="#546438" />
      <ExodusGrass heightAt={nileHeight} count={quality.quality === 'spare' ? 100 : 180} spread={260} color="#a8b07a" night={night} height={0.4} seed={801} />
      <Rocks heightAt={nileHeight} count={quality.quality === 'spare' ? 10 : 18} spread={240} seed={809} color="#7e8060" />
      <Palm position={[-12, nileHeight(-12, -40), -40]} height={6.2} scale={0.95} />
      <Palm position={[2, nileHeight(2, -44), -44]} height={5.6} scale={0.9} />
      <Palm position={[24, nileHeight(24, -38), -38]} height={5.2} scale={0.85} />
      <Tent position={[22, nileHeight(22, -48), -48]} cloth="#9a8660" scale={1.05} />
      <People center={[16, -28]} heightAt={nileHeight} count={4} spread={5} seed={811} cloth="#9a8a68" />

      <ReedBasket position={basket} scale={1} accent={palette.accent} />
      <Person position={princess} profile="pharaohs-daughter" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#c79a72" cloth="#d8c8a4" hair="#2c2019" facing={-1.2} scale={0.9} />
      <Person position={miriam} profile="miriam" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#bd8f66" cloth="#b8a078" hair="#3a2a1c" facing={-0.9} scale={0.82} />
      <Person position={jochebed} profile="jochebed" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#a97c52" cloth="#9a7a56" hair="#2c2019" facing={-0.8} scale={0.9} />
      <Person position={moses} profile="moses" interactive={interactive} onProfile={onProfile} onHover={onHover} skin="#b6865c" cloth="#b49c70" hair="#2c2019" facing={0.4} />

      {interactive ? (
        <>
          <Spot position={[basket[0], basket[1] + 1.6, basket[2]]} id="basket" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[princess[0], princess[1] + 2.2, princess[2]]} id="princess" onDiscover={onDiscover} onHover={onHover} />
          <Spot position={[miriam[0], miriam[1] + 2, miriam[2]]} id="hebrew-home" onDiscover={onDiscover} onHover={onHover} />
        </>
      ) : null}

      <Clouds count={8} spread={340} height={62} scale={1.5} color="#d8d0b8" opacity={0.28} speed={0.42} />
      <Birds count={quality.quality === 'spare' ? 4 : 10} radius={58} height={24} center={[-24, 0, -38]} color="#2b2820" size={0.82} />
      <Motes count={quality.dust} spread={110} height={30} size={0.1} color={palette.accent} opacity={0.3} react={0.4} />
      {mood >= 4 ? <Glow position={[-18, 8, -94]} scale={38} color={palette.accent} opacity={0.24} /> : null}
    </>
  )
}
