import { useMemo } from 'react'
import * as THREE from 'three'
import { Terrain } from '../../creation/shared/Terrain'
import { Trees } from '../../creation/shared/Trees'
import { SkyDome } from '../../creation/shared/SkyDome'
import { Clouds } from '../../creation/shared/Clouds'
import { Birds } from '../../creation/shared/Birds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { Figure } from '../../eden/world/Figures'
import { makeNoise } from '../../creation/shared/noise'
import { useQuality } from '../../../lib/hooks/useQuality'
import { setHover } from '../../../lib/afterEden/afterEdenStore'
import { Instanced, DryGrass, Rocks, Settlement, Marker } from './common'
import { cainHeight, CAIN_MOODS, CAIN_LEVEL } from './terrain'

interface WorldProps {
  mood: number
  interactive?: boolean
  onDiscover?: (id: string) => void
  onProfile?: (id: 'cain' | 'abel' | 'noah' | 'enoch') => void
  onHover?: (id: string | null) => void
}

/** The plain outside Eden: fields, a settlement, two altars and two brothers. */
export function CainWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: WorldProps) {
  const quality = useQuality()
  const palette = CAIN_MOODS[Math.min(5, Math.max(0, mood))]
  const high = quality.quality === 'high'
  const settlement: [number, number] = [48, -68]
  const cainPos: [number, number, number] = [0.2, cainHeight(0.2, -14), -14]
  const abelPos: [number, number, number] = [3.6, cainHeight(3.6, -16.6), -16.6]
  const altarA: [number, number, number] = [-7.4, cainHeight(-7.4, -19.6), -19.6]
  const altarB: [number, number, number] = [8.2, cainHeight(8.2, -20.2), -20.2]
  const field: [number, number, number] = [-13, cainHeight(-13, -24) + 0.7, -24]

  const materials = useMemo(
    () => ({
      wall: new THREE.MeshStandardMaterial({ color: '#a08d68', roughness: 1, flatShading: true }),
      roof: new THREE.MeshStandardMaterial({ color: '#8a7a58', roughness: 1, flatShading: true }),
      stone: new THREE.MeshStandardMaterial({ color: '#8b8370', roughness: 1, flatShading: true }),
      crop: new THREE.MeshStandardMaterial({ color: '#9d9a56', roughness: 1, flatShading: true }),
      produce: new THREE.MeshStandardMaterial({ color: '#c9a95e', roughness: 0.8 }),
      wool: new THREE.MeshStandardMaterial({ color: '#e2dccb', roughness: 1, flatShading: true }),
      dark: new THREE.MeshStandardMaterial({ color: '#3a3227', roughness: 1 }),
    }),
    [],
  )

  /* Altars: a low cairn of stones, with what each brother brought. */
  const altarStones = useMemo(() => {
    const random = makeNoise(303)
    const list: Array<{ p: [number, number, number]; s: number }> = []
    for (let i = 0; i < 14; i += 1) {
      const angle = (i / 14) * Math.PI * 2
      const r = 1.5 + random(i * 0.6, 2.1) * 0.3
      list.push({
        p: [Math.cos(angle) * r, 0.2 + Math.floor(i / 5) * 0.42, Math.sin(angle) * r * 0.8],
        s: 0.38 + random(i * 1.3, 4.2) * 0.22,
      })
    }
    return list
  }, [])

  const cropRows = useMemo(() => {
    const list: Array<{ p: [number, number, number]; s: [number, number, number]; rot: number }> = []
    for (let row = 0; row < 9; row += 1) {
      for (let col = 0; col < 12; col += 1) {
        const x = -30 + col * 1.7
        const z = -38 + row * 2.4
        list.push({
          p: [x, cainHeight(x, z) + 0.3, z],
          s: [1.5, 0.5, 0.55],
          rot: 0.04,
        })
      }
    }
    return list
  }, [])

  const flock = useMemo(() => {
    const random = makeNoise(515)
    return Array.from({ length: 14 }, (_, i) => {
      const x = 20 + (random(i * 0.7, 3.3) - 0.5) * 16
      const z = -38 + (random(1.9, i * 0.4) - 0.5) * 14
      return { p: [x, cainHeight(x, z), z] as [number, number, number], rot: random(i * 1.1, 8.2) * 6.28 }
    })
  }, [])

  const pick = (id: string) => () => onDiscover?.(id)
  const hover = (id: string) => (over: boolean) => {
    const value = over ? id : null
    setHover(value)
    onHover?.(value)
  }

  return (
    <>
      <color attach="background" args={[palette.fog]} />
      <fogExp2 attach="fog" args={[palette.fog, palette.fogDensity]} />

      <SkyDome
        top={palette.skyTop}
        bottom={palette.skyBottom}
        glow={palette.accent}
        glowDir={[palette.sunPosition[0] / 90, 0.2, -1]}
        glowStrength={mood >= 4 ? 0.5 : 1}
        radius={420}
      />

      <hemisphereLight args={[palette.hemiSky, palette.hemiGround, palette.hemiIntensity]} />
      <directionalLight position={palette.sunPosition} color={palette.sun} intensity={palette.sunIntensity} />
      <ambientLight intensity={mood >= 4 ? 0.14 : 0.2} color={palette.hemiSky} />

      <Glow
        position={[palette.sunPosition[0] * 0.7, 52, palette.sunPosition[2] - 60]}
        scale={palette.glowScale}
        color={palette.accent}
        opacity={mood >= 4 ? 0.2 : 0.32}
      />

      <Terrain
        size={560}
        segments={130}
        heightAt={cainHeight}
        colors={palette.ground}
        waterLevel={CAIN_LEVEL}
      />

      <Trees
        count={high ? 44 : 28}
        spread={300}
        heightAt={cainHeight}
        waterLevel={CAIN_LEVEL}
        scale={1.2}
        canopy={mood >= 4 ? '#4a4a30' : '#5e6236'}
        trunk="#463828"
        seed={17}
        crownScale={1.5}
        avoid={(x, z) => Math.abs(x) < 34 && z > -46 && z < 6}
      />

      <DryGrass
        heightAt={cainHeight}
        count={high ? 900 : 480}
        spread={300}
        color={mood >= 4 ? '#7c7448' : '#a4995d'}
        height={1.05}
        seed={88}
        avoid={(x, z) => (Math.abs(x) < 10 && z > -26 && z < 2) || (x > 30 && z > -54 && z < -44)}
      />

      <Instanced
        geometry={useMemo(() => {
          const geo = new THREE.BoxGeometry(1, 1, 1)
          geo.translate(0, 0.25, 0)
          return geo
        }, [])}
        material={materials.crop}
        placements={cropRows}
      />

      <Rocks
        heightAt={cainHeight}
        count={high ? 48 : 28}
        spread={280}
        seed={221}
        color={mood >= 4 ? '#6a6454' : '#847a62'}
        avoid={(x, z) => Math.abs(x) < 12 && z > -26 && z < 0}
      />

      <Settlement
        count={9}
        center={settlement}
        heightAt={cainHeight}
        materials={{ wall: materials.wall, roof: materials.roof }}
        radius={15}
      />

      {/* livestock: the flock Abel keeps */}
      <group>
        {flock.map((sheep, index) => (
          <group key={index} position={sheep.p} rotation={[0, sheep.rot, 0]} scale={0.85}>
            <mesh position={[0, 0.5, 0]} material={materials.wool}>
              <capsuleGeometry args={[0.34, 0.5, 4, 8]} />
            </mesh>
            <mesh position={[0.44, 0.62, 0]} material={materials.dark}>
              <sphereGeometry args={[0.16, 8, 6]} />
            </mesh>
            {[-1, 1].map((side) =>
              [-1, 1].map((end) => (
                <mesh key={`${side}-${end}`} position={[end * 0.24, 0.22, side * 0.16]} material={materials.dark}>
                  <cylinderGeometry args={[0.05, 0.045, 0.44, 5]} />
                </mesh>
              )),
            )}
          </group>
        ))}
      </group>

      {/* the two altars */}
      {[
        { pos: altarA, produce: true },
        { pos: altarB, produce: false },
      ].map((altar, index) => (
        <group
          key={index}
          position={altar.pos}
          onClick={
            interactive
              ? (event) => {
                  event.stopPropagation()
                  onDiscover?.(altar.produce ? 'altar-cain' : 'altar-abel')
                }
              : undefined
          }
          onPointerOver={interactive ? (event) => event.stopPropagation() : undefined}
        >
          {altarStones.map((stone, i) => (
            <mesh key={i} position={stone.p} scale={stone.s} material={materials.stone} castShadow>
              <dodecahedronGeometry args={[1, 0]} />
            </mesh>
          ))}
          {altar.produce ? (
            <>
              {[
                [0, 1.1, 0],
                [0.4, 1.05, 0.2],
                [-0.35, 1.05, 0.15],
                [0.1, 1.3, -0.3],
              ].map((p, i) => (
                <mesh key={i} position={p as [number, number, number]} material={materials.produce}>
                  <sphereGeometry args={[0.2, 8, 6]} />
                </mesh>
              ))}
            </>
          ) : (
            <group position={[0, 1.1, 0]} rotation={[0, 0.6, 0]}>
              <mesh position={[0, 0.1, 0]} material={materials.wool}>
                <capsuleGeometry args={[0.26, 0.5, 4, 8]} />
              </mesh>
              <mesh position={[0.42, 0.2, 0]} material={materials.dark}>
                <sphereGeometry args={[0.14, 8, 6]} />
              </mesh>
            </group>
          )}
        </group>
      ))}

      {/* Cain */}
      <group
        position={cainPos}
        onClick={
          interactive
            ? (event) => {
                event.stopPropagation()
                onProfile?.('cain')
              }
            : undefined
        }
        onPointerOver={
          interactive
            ? (event) => {
                event.stopPropagation()
                setHover('cain')
                onHover?.('cain')
              }
            : undefined
        }
        onPointerOut={interactive ? () => setHover(null) : undefined}
      >
        <Figure position={[0, 0, 0]} skin="#a97c52" cloth="#7d6141" hair="#2a1c14" facing={-0.5} />
        {mood === 5 ? (
          <group position={[0, 2.15, 0]}>
            <Glow position={[0, 0.1, 0]} scale={2.6} color="#ffe0a0" opacity={0.55} />
            <mesh>
              <sphereGeometry args={[0.09, 8, 6]} />
              <meshBasicMaterial color="#fff2cc" />
            </mesh>
          </group>
        ) : null}
      </group>

      {/* Abel: present until the field (mood 4) */}
      {mood <= 3 ? (
        <group
          position={abelPos}
          onClick={
            interactive
              ? (event) => {
                  event.stopPropagation()
                  onProfile?.('abel')
                }
              : undefined
          }
          onPointerOver={
            interactive
              ? (event) => {
                  event.stopPropagation()
                  setHover('abel')
                  onHover?.('abel')
                }
              : undefined
          }
          onPointerOut={interactive ? () => setHover(null) : undefined}
        >
          <Figure position={[0, 0, 0]} skin="#bb8d63" cloth="#d8c9a6" hair="#4a3421" facing={0.45} />
          <mesh position={[1.1, 0.55, 0.5]} material={materials.wool}>
            <capsuleGeometry args={[0.22, 0.4, 4, 8]} />
          </mesh>
        </group>
      ) : null}

      {/* the raven on the rock, after the field */}
      {mood === 4 ? (
        <group position={[15, cainHeight(15, -26), -26]}>
          <mesh position={[0, 0.7, 0]} material={materials.stone} scale={[1.4, 1, 1.2]}>
            <dodecahedronGeometry args={[1.4, 0]} />
          </mesh>
          <group position={[0.2, 2.15, 0]} rotation={[0, -1.2, 0]}>
            <mesh material={materials.dark}>
              <capsuleGeometry args={[0.1, 0.24, 3, 6]} />
            </mesh>
            <mesh position={[0.13, 0.14, 0]} material={materials.dark}>
              <sphereGeometry args={[0.08, 7, 5]} />
            </mesh>
            <mesh position={[0.24, 0.13, 0]} rotation={[0, 0, -Math.PI / 2]} material={materials.dark}>
              <coneGeometry args={[0.04, 0.16, 4]} />
            </mesh>
          </group>
        </group>
      ) : null}

      {/* a distant light over the horizon: the warning is heard, not seen */}
      {mood === 3 ? (
        <group position={[0, 12, -150]}>
          <Glow position={[0, 0, 0]} scale={46} color="#ffe8c0" opacity={0.28} />
        </group>
      ) : null}

      {/* the fields, the settlement, the brothers, the mark */}
      {interactive ? (
        <>
          <Marker
            position={[field[0], field[1], field[2]]}
            onPick={pick('field')}
            onHover={hover('field')}
          />
          <Marker
            position={[settlement[0], cainHeight(settlement[0], settlement[1]) + 3, settlement[1]]}
            onPick={pick('settlement')}
            onHover={hover('settlement')}
          />
          <Marker
            position={[altarA[0], altarA[1] + 2.2, altarA[2]]}
            onPick={pick('altar-cain')}
            onHover={hover('altar-cain')}
          />
          <Marker
            position={[altarB[0], altarB[1] + 2.2, altarB[2]]}
            onPick={pick('altar-abel')}
            onHover={hover('altar-abel')}
          />
          {mood === 5 ? (
            <Marker
              position={[cainPos[0], cainPos[1] + 3.2, cainPos[2]]}
              onPick={pick('mark')}
              onHover={hover('mark')}
            />
          ) : null}
        </>
      ) : null}

      <Clouds
        count={mood >= 3 ? 12 : 7}
        spread={360}
        height={mood >= 3 ? 62 : 78}
        scale={1.8}
        color={mood >= 3 ? '#6d6b62' : '#efe0c2'}
        opacity={mood >= 3 ? 0.5 : 0.32}
        speed={0.6}
      />

      <Birds
        count={quality.quality === 'spare' ? 6 : 12}
        radius={70}
        height={34}
        center={[0, 0, -40]}
        color="#2b2820"
        size={0.9}
      />

      <Motes
        count={quality.dust}
        spread={120}
        height={40}
        size={0.13}
        color={palette.accent}
        opacity={0.45}
        react={0.5}
      />
    </>
  )
}
