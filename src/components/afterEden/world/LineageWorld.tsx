import { useMemo } from 'react'
import * as THREE from 'three'
import { Terrain } from '../../creation/shared/Terrain'
import { Trees } from '../../creation/shared/Trees'
import { SkyDome } from '../../creation/shared/SkyDome'
import { Clouds } from '../../creation/shared/Clouds'
import { Motes } from '../../creation/shared/Motes'
import { Glow } from '../../creation/shared/Glow'
import { useQuality } from '../../../lib/hooks/useQuality'
import { setHover } from '../../../lib/afterEden/afterEdenStore'
import { Instanced, DryGrass, Rocks, Marker, Monolith } from './common'
import { lineageHeight, LINEAGE_MOODS, LINEAGE_LEVEL } from './terrain'
import { GENEALOGY } from '../../../data/afterEden'

interface WorldProps {
  mood: number
  interactive?: boolean
  onDiscover?: (id: string) => void
  onProfile?: (id: 'cain' | 'abel' | 'noah' | 'enoch') => void
  onHover?: (id: string | null) => void
}

/** A road into the distance, with a standing stone for each generation. */
export function LineageWorld({ mood, interactive = false, onDiscover, onProfile, onHover }: WorldProps) {
  const quality = useQuality()
  const palette = LINEAGE_MOODS[Math.min(1, Math.max(0, mood))]
  const high = quality.quality === 'high'

  const stones = useMemo(
    () =>
      GENEALOGY.map((node, index) => {
        const z = -8 - index * 15
        const x = index % 2 === 0 ? -6.5 : 6.5
        return { node, p: [x, lineageHeight(x, z), z] as [number, number, number], index }
      }),
    [],
  )

  const stars = useMemo(() => {
    const list: Array<{ p: [number, number, number]; s: number }> = []
    for (let i = 0; i < 90; i += 1) {
      const a = (i / 90) * Math.PI * 2
      list.push({
        p: [Math.cos(a) * (120 + (i % 9) * 14), 60 + (i % 7) * 16, Math.sin(a) * (120 + (i % 11) * 12) - 60],
        s: 0.7 + (i % 3) * 0.3,
      })
    }
    return list
  }, [])

  const starGeometry = useMemo(() => new THREE.SphereGeometry(0.34, 5, 4), [])
  const starMaterial = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#ffeec4', transparent: true, opacity: 0.8 }),
    [],
  )

  const road = useMemo(() => {
    const geo = new THREE.PlaneGeometry(7.5, 420, 1, 84)
    geo.rotateX(-Math.PI / 2)
    const position = geo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < position.count; i += 1) {
      const x = position.getX(i)
      const z = position.getZ(i) - 120
      position.setZ(i, z)
      position.setY(i, lineageHeight(x * 0.4, z) + 0.08)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  const roadMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: mood === 1 ? '#9d8d6a' : '#a89a76', roughness: 1 }),
    [mood],
  )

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
        glowDir={[0.2, 0.18, -1]}
        glowStrength={mood === 1 ? 1.1 : 1.5}
        radius={520}
      />

      <hemisphereLight args={[palette.hemiSky, palette.hemiGround, palette.hemiIntensity]} />
      <directionalLight position={palette.sunPosition} color={palette.sun} intensity={palette.sunIntensity} />
      <ambientLight intensity={mood === 1 ? 0.16 : 0.2} color={palette.hemiSky} />

      <Glow
        position={[palette.sunPosition[0] * 0.14, 34, -310]}
        scale={palette.glowScale}
        color={palette.accent}
        opacity={0.55}
      />

      <Terrain
        size={760}
        segments={130}
        heightAt={lineageHeight}
        colors={palette.ground}
        waterLevel={LINEAGE_LEVEL}
      />

      <mesh geometry={road} material={roadMaterial} />

      <Trees
        count={high ? 40 : 26}
        spread={380}
        heightAt={lineageHeight}
        waterLevel={LINEAGE_LEVEL}
        scale={1.1}
        canopy={mood === 1 ? '#5a5c3a' : '#79764a'}
        trunk="#4c3e2c"
        seed={29}
        avoid={(x, z) => Math.abs(x) < 16}
      />

      <DryGrass
        heightAt={lineageHeight}
        count={high ? 700 : 380}
        spread={380}
        color={mood === 1 ? '#8b7f52' : '#a89a63'}
        seed={93}
        avoid={(x, z) => Math.abs(x) < 5}
      />

      <Rocks
        heightAt={lineageHeight}
        count={high ? 40 : 24}
        spread={320}
        seed={157}
        color="#7d745e"
      />

      {stones.map(({ node, p, index }) => (
        <group
          key={node.id}
          onClick={
            interactive
              ? (event) => {
                  event.stopPropagation()
                  if (node.id === 'enoch') onProfile?.('enoch')
                  else if (node.id === 'noah') onProfile?.('noah')
                  else onDiscover?.('generations')
                }
              : undefined
          }
          onPointerOver={
            interactive
              ? (event) => {
                  event.stopPropagation()
                  setHover(node.id === 'enoch' ? 'enoch' : node.id === 'noah' ? 'noah' : 'generations')
                  onHover?.(node.id === 'enoch' ? 'enoch' : node.id === 'noah' ? 'noah' : 'generations')
                }
              : undefined
          }
          onPointerOut={interactive ? () => setHover(null) : undefined}
        >
          <Monolith
            position={p}
            height={node.emphasis ? 5.4 : 2.8 + index * 0.12}
            color={node.emphasis ? '#a99a74' : '#8a8168'}
            glow={Boolean(node.emphasis)}
            highlight={node.id === 'enoch'}
            glowColor={node.id === 'enoch' ? '#ffe9c0' : '#cfe0c8'}
          />
        </group>
      ))}

      {/* Noah's ark, waiting in the distance */}
      <group position={[0, lineageHeight(0, -168) + 2, -168]} rotation={[0, 0.2, 0]} scale={0.55}>
        <mesh position={[0, 3, 0]}>
          <boxGeometry args={[13, 6, 52]} />
          <meshStandardMaterial color="#5a4630" roughness={1} flatShading />
        </mesh>
        <mesh position={[0, 7.4, 0]}>
          <boxGeometry args={[9, 3, 34]} />
          <meshStandardMaterial color="#6a5238" roughness={1} flatShading />
        </mesh>
        <mesh position={[0, 9.4, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[10, 0.7, 36]} />
          <meshStandardMaterial color="#7a6042" roughness={1} flatShading />
        </mesh>
      </group>

      <Glow position={[0, 15, -172]} scale={20} color="#ffe6b8" opacity={0.3} />

      {/* the road's end */}
      <Glow position={[0, 8, -260]} scale={52} color={palette.accent} opacity={0.4} />

      {interactive ? (
        <>
          <Marker
            position={[0, lineageHeight(0, -40) + 0.9, -40]}
            onPick={pick('generations')}
            onHover={hover('generations')}
          />
          <Marker
            position={[-6.5, lineageHeight(-6.5, -98) + 6.4, -98]}
            onPick={pick('enoch')}
            onHover={hover('enoch')}
          />
        </>
      ) : null}

      <Clouds
        count={mood === 1 ? 9 : 6}
        spread={480}
        height={96}
        scale={2.6}
        color={mood === 1 ? '#8a7f6a' : '#f0dcb6'}
        opacity={mood === 1 ? 0.36 : 0.26}
        speed={0.35}
      />

      <Motes
        count={quality.dust}
        spread={160}
        height={50}
        size={0.14}
        color={palette.accent}
        opacity={0.4}
        react={0.4}
      />

      {mood === 1 ? (
        <Instanced geometry={starGeometry} material={starMaterial} placements={stars} />
      ) : null}
    </>
  )
}
