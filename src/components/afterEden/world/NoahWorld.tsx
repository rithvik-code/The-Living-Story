import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Terrain } from '../../creation/shared/Terrain'
import { Trees } from '../../creation/shared/Trees'
import { WaterPlane } from '../../creation/shared/WaterPlane'
import { SkyDome } from '../../creation/shared/SkyDome'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { useQuality } from '../../../lib/hooks/useQuality'
import { setHover } from '../../../lib/afterEden/afterEdenStore'
import { Animal } from '../../eden/world/Animals'
import { Ark } from './Ark'
import { ArkInterior } from './ArkInterior'
import { Rain } from './Rain'
import { Rainbow } from './Rainbow'
import { Dove } from './Dove'
import { Instanced, DryGrass, Rocks, Settlement, Marker } from './common'
import { noahHeight, NOAH_MOODS, NOAH_WATER, NOAH_LEVEL } from './terrain'

interface WorldProps {
  mood: number
  interior?: boolean
  interactive?: boolean
  onDiscover?: (id: string) => void
  onProfile?: (id: 'cain' | 'abel' | 'noah' | 'enoch') => void
  onHover?: (id: string | null) => void
}

const ARK_SITE: [number, number] = [0, -34]

/** The world of Genesis 6–9: a wide basin, an ark, and a great deal of water. */
export function NoahWorld({
  mood,
  interior = false,
  interactive = false,
  onDiscover,
  onProfile,
  onHover,
}: WorldProps) {
  const quality = useQuality()
  const palette = NOAH_MOODS[Math.min(7, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const water = NOAH_WATER[Math.min(7, Math.max(0, mood))]
  const flooding = mood >= 4
  const groundY = noahHeight(ARK_SITE[0], ARK_SITE[1])
  const arkY = flooding ? water - 1.6 : groundY

  const materials = useMemo(
    () => ({
      wall: new THREE.MeshStandardMaterial({ color: '#8e8065', roughness: 1, flatShading: true }),
      roof: new THREE.MeshStandardMaterial({ color: '#786c53', roughness: 1, flatShading: true }),
      smoke: new THREE.MeshBasicMaterial({ color: '#4a4640', transparent: true, opacity: 0.32, depthWrite: false }),
    }),
    [],
  )

  const smoke = useMemo(
    () =>
      [
        [58, -96],
        [-74, -84],
        [34, -140],
      ] as Array<[number, number]>,
    [],
  )

  const pick = (id: string) => () => onDiscover?.(id)
  const hover = (id: string) => (over: boolean) => {
    const value = over ? id : null
    setHover(value)
    onHover?.(value)
  }

  const lightning = useRef<THREE.PointLight>(null)

  const flockGeometry = useMemo(() => new THREE.CapsuleGeometry(0.16, 0.34, 3, 6), [])
  const flockPlacements = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        p: [
          (i % 6) * 1.7 - 4,
          Math.round(i / 6) * 0.7 + (i % 2) * 0.1,
          Math.round(i / 6) * 0.4,
        ] as [number, number, number],
        s: 1,
      })),
    [],
  )

  useFrame((state) => {
    if (!lightning.current) return
    const t = state.clock.elapsedTime
    const flash = Math.max(0, Math.sin(t * 0.7) ** 12) + Math.max(0, Math.sin(t * 1.9 + 1.4) ** 24)
    lightning.current.intensity = 40 + flash * 260
  })

  if (interior) return <ArkInterior />

  return (
    <>
      <color attach="background" args={[palette.fog]} />
      <fogExp2 attach="fog" args={[palette.fog, palette.fogDensity]} />

      <SkyDome
        top={palette.skyTop}
        bottom={palette.skyBottom}
        glow={palette.accent}
        glowDir={[palette.sunPosition[0] / 90, 0.18, -1]}
        glowStrength={mood >= 4 && mood <= 5 ? 0.4 : mood === 7 ? 2.1 : 1.2}
        radius={620}
      />

      <hemisphereLight args={[palette.hemiSky, palette.hemiGround, palette.hemiIntensity]} />
      <directionalLight position={palette.sunPosition} color={palette.sun} intensity={palette.sunIntensity} />
      <ambientLight intensity={mood >= 4 && mood <= 5 ? 0.12 : 0.2} color={palette.hemiSky} />

      <Glow
        position={[palette.sunPosition[0] * 0.5, 48, palette.sunPosition[2] - 90]}
        scale={palette.glowScale}
        color={palette.accent}
        opacity={mood >= 4 && mood <= 5 ? 0.2 : 0.55}
      />

      {mood === 4 ? (
        <pointLight ref={lightning} position={[0, 76, -70]} color="#cfe0ff" intensity={60} distance={320} decay={1.6} />
      ) : null}

      <Terrain
        size={860}
        segments={140}
        heightAt={noahHeight}
        colors={palette.ground}
        waterLevel={flooding ? water : NOAH_LEVEL}
      />

      <WaterPlane
        size={1100}
        y={water}
        deep={flooding ? '#12262c' : '#1d4a44'}
        shallow={flooding ? '#3d5b60' : '#3f7d70'}
        sky={palette.skyBottom}
        wave={flooding ? 1.7 : 0.4}
        opacity={flooding ? 0.97 : 0.9}
      />

      <Trees
        count={high ? 54 : 32}
        spread={420}
        heightAt={noahHeight}
        waterLevel={water + 0.8}
        scale={1.1}
        canopy={mood >= 4 ? '#4a5134' : '#62683c'}
        trunk="#463a2b"
        seed={53}
        avoid={(x, z) => Math.hypot(x - ARK_SITE[0], z - ARK_SITE[1]) < 52}
      />

      <DryGrass
        heightAt={noahHeight}
        count={high ? 620 : 320}
        spread={420}
        color={mood >= 4 ? '#77744a' : '#9c935c'}
        seed={31}
        avoid={(x, z) => Math.hypot(x - ARK_SITE[0], z - ARK_SITE[1]) < 48 || noahHeight(x, z) < water + 0.4}
      />

      <Rocks
        heightAt={noahHeight}
        count={high ? 46 : 26}
        spread={380}
        seed={211}
        color="#77705c"
      />

      {/* settlements of the world before the flood */}
      <Settlement count={8} center={[62, -96]} heightAt={noahHeight} materials={materials} radius={17} seed={9} />
      <Settlement count={6} center={[-76, -88]} heightAt={noahHeight} materials={materials} radius={13} seed={14} />

      {smoke.map(([x, z], index) => (
        <group key={index} position={[x, noahHeight(x, z) + 1, z]}>
          <mesh position={[0, 9, 0]} material={materials.smoke}>
            <cylinderGeometry args={[1.4, 3.2, 20, 6, 1, true]} />
          </mesh>
          <mesh position={[2, 15, 1]} material={materials.smoke}>
            <cylinderGeometry args={[2.6, 1.2, 16, 6, 1, true]} />
          </mesh>
        </group>
      ))}

      {/* The ark */}
      <group
        position={[ARK_SITE[0], arkY, ARK_SITE[1]]}
        onClick={
          interactive
            ? (event) => {
                event.stopPropagation()
                onDiscover?.('ark')
              }
            : undefined
        }
        onPointerOver={
          interactive
            ? (event) => {
                event.stopPropagation()
                setHover('ark')
                onHover?.('ark')
              }
            : undefined
        }
        onPointerOut={interactive ? () => setHover(null) : undefined}
      >
        <Ark position={[0, 0, 0]} />
      </group>

      {/* the animals, waiting or aboard */}
      {mood <= 3 ? (
        <group>
          <Animal position={[13, noahHeight(13, -24), -24]} kind="deer" scale={1.1} facing={-1} />
          <Animal position={[-12, noahHeight(-12, -26), -26]} kind="lion" scale={1.15} facing={1.4} />
          <Animal position={[9, noahHeight(9, -18), -18]} kind="rabbit" scale={0.9} facing={0.2} />
          <Animal position={[-7, noahHeight(-7, -20), -20]} kind="deer" scale={0.9} facing={2.4} />
          <group position={[-18, noahHeight(-18, -44) + 1.6, -44]}>
            <Instanced geometry={flockGeometry} material={materials.wall} placements={flockPlacements} />
          </group>
        </group>
      ) : null}

      {/* rain: heavy in the storm, light as the waters recede */}
      {mood === 4 ? <Rain count={high ? 620 : 360} area={260} height={70} opacity={0.55} /> : null}
      {mood === 6 ? <Rain count={high ? 220 : 120} area={260} height={60} opacity={0.28} speed={18} /> : null}

      <Clouds
        count={mood >= 4 ? 16 : 9}
        spread={620}
        height={mood >= 4 ? 54 : 96}
        scale={mood >= 4 ? 3.2 : 2.4}
        color={mood >= 4 ? '#5d6166' : '#e8dcc0'}
        opacity={mood >= 4 ? 0.62 : 0.3}
        speed={mood >= 4 ? 1.2 : 0.5}
      />

      {/* the dove, after the rain */}
      {mood === 6 ? (
        <>
          <Dove center={[0, 16, -34]} radius={24} height={16} />
          <Glow position={[0, 12, -78]} scale={44} color="#ffe6b8" opacity={0.4} />
        </>
      ) : null}

      {/* the covenant */}
      {mood === 7 ? (
        <>
          <Rainbow position={[0, -26, -330]} scale={1.5} />
          <Glow position={[16, 26, -220]} scale={90} color="#fff0cc" opacity={0.5} />
          <Dove center={[6, 22, -40]} radius={30} height={22} withLeaf={false} />
        </>
      ) : null}

      <Birds
        count={mood >= 4 ? 6 : quality.quality === 'spare' ? 8 : 16}
        radius={90}
        height={44}
        center={[0, 0, -40]}
        color="#2c2b25"
        size={0.85}
      />

      <Motes
        count={quality.dust}
        spread={180}
        height={50}
        size={0.14}
        color={palette.accent}
        opacity={mood >= 4 && mood <= 5 ? 0.2 : 0.42}
        react={0.4}
      />

      {interactive ? (
        <>
          <Marker
            position={[ARK_SITE[0], arkY + 15, ARK_SITE[1]]}
            onPick={pick('ark')}
            onHover={hover('ark')}
          />
          <Marker
            position={[12, noahHeight(12, -22) + 1.2, -22]}
            onPick={pick('animals')}
            onHover={hover('animals')}
          />
          {mood === 7 ? (
            <Marker position={[0, 20, -70]} onPick={pick('rainbow')} onHover={hover('rainbow')} />
          ) : null}
        </>
      ) : null}

      {/* Noah, on the ground before the flood */}
      {mood <= 3 ? (
        <group
          position={[6, noahHeight(6, -16), -16]}
          onClick={
            interactive
              ? (event) => {
                  event.stopPropagation()
                  onProfile?.('noah')
                }
              : undefined
          }
          onPointerOver={
            interactive
              ? (event) => {
                  event.stopPropagation()
                  setHover('noah')
                  onHover?.('noah')
                }
              : undefined
          }
          onPointerOut={interactive ? () => setHover(null) : undefined}
        >
          <mesh position={[0, 0.62, 0]}>
            <cylinderGeometry args={[0.26, 0.42, 1.24, 8]} />
            <meshStandardMaterial color="#6f5a3f" roughness={0.95} flatShading />
          </mesh>
          <mesh position={[0, 1.38, 0]}>
            <capsuleGeometry args={[0.21, 0.3, 4, 8]} />
            <meshStandardMaterial color="#a8815a" roughness={0.85} />
          </mesh>
          <mesh position={[0, 1.78, 0]}>
            <sphereGeometry args={[0.165, 14, 12]} />
            <meshStandardMaterial color="#a8815a" roughness={0.85} />
          </mesh>
          <mesh position={[0, 1.82, -0.03]}>
            <sphereGeometry args={[0.176, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color="#d8d2c4" roughness={1} />
          </mesh>
        </group>
      ) : null}
    </>
  )
}
