import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Glow } from '../../creation/shared/Glow'

interface HeroTreeProps {
  position: [number, number, number]
  kind: 'life' | 'knowledge'
  interactive?: boolean
  onPick?: () => void
  onHover?: (over: boolean) => void
  tint?: number
}

/**
 * The two trees of Genesis 2. They share a build but not a character: the
 * tree of life is broad, heavy with fruit and full of light; the tree of
 * knowledge is taller, quieter, and sparing of leaves.
 */
export function HeroTree({ position, kind, interactive, onPick, onHover, tint = 1 }: HeroTreeProps) {
  const canopy = useRef<THREE.Group>(null)
  const life = kind === 'life'

  const { trunk, branches, canopyGeometry, fruitGeometry } = useMemo(() => {
    const trunkGeo = new THREE.CylinderGeometry(life ? 0.72 : 0.62, life ? 1.15 : 0.95, life ? 7.4 : 8.8, 9)
    trunkGeo.translate(0, life ? 3.7 : 4.4, 0)

    const branchGeo = new THREE.CylinderGeometry(0.16, 0.3, 3.4, 6)
    branchGeo.translate(0, 1.7, 0)

    const canopyGeo = new THREE.IcosahedronGeometry(1, 1)
    const fruitGeo = new THREE.SphereGeometry(0.26, 8, 6)
    return { trunk: trunkGeo, branches: branchGeo, canopyGeometry: canopyGeo, fruitGeometry: fruitGeo }
  }, [life])

  const bark = useMemo(
    () => new THREE.MeshStandardMaterial({ color: life ? '#5b4530' : '#3f3a32', roughness: 1, flatShading: true }),
    [life],
  )
  const leaf = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: life ? '#6b8a46' : '#4a5c40',
        emissive: life ? '#2e3a1c' : '#1e2618',
        emissiveIntensity: 0.5,
        roughness: 0.9,
        flatShading: true,
      }),
    [life],
  )
  const fruit = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: life ? '#f0b45a' : '#8a7c63',
        emissive: life ? '#e8a04a' : '#6c6248',
        emissiveIntensity: life ? 0.85 : 0.25,
        roughness: 0.5,
      }),
    [life],
  )

  const branchList = useMemo(
    () =>
      [
        { rot: 0.6, y: life ? 5.2 : 6.1, s: 1 },
        { rot: 2.2, y: life ? 5.9 : 6.8, s: 0.9 },
        { rot: 4.1, y: life ? 6.4 : 7.4, s: 0.85 },
        { rot: 5.4, y: life ? 6.9 : 8, s: 0.7 },
      ].map((b) => b),
    [life],
  )

  const clusters = useMemo(() => {
    const list: Array<{ p: [number, number, number]; s: number }> = []
    const count = life ? 7 : 5
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + 0.4
      const radius = life ? 2.6 + (i % 3) * 0.5 : 2.2 + (i % 3) * 0.4
      list.push({
        p: [Math.cos(angle) * radius, (life ? 8.4 : 9.8) + (i % 2) * 0.9, Math.sin(angle) * radius],
        s: (life ? 2.5 : 1.9) - (i % 3) * 0.25,
      })
    }
    list.push({ p: [0, life ? 9.6 : 11.2, 0], s: life ? 2.8 : 2.1 })
    return list
  }, [life])

  const fruits = useMemo(() => {
    if (!life) return []
    return Array.from({ length: 26 }, (_, i) => {
      const angle = i * 2.399
      const radius = 1.8 + (i % 4) * 0.55
      return {
        p: [Math.cos(angle) * radius, 7.9 + (i % 7) * 0.42, Math.sin(angle) * radius] as [number, number, number],
        s: 0.8 + (i % 3) * 0.25,
      }
    })
  }, [life])

  useFrame((state) => {
    if (canopy.current) {
      const t = state.clock.elapsedTime
      canopy.current.rotation.z = Math.sin(t * 0.28) * 0.012
      canopy.current.position.x = Math.sin(t * 0.21) * 0.05
    }
  })

  const pick = interactive ? onPick : undefined

  return (
    <group
      position={position}
      onClick={
        pick
          ? (event) => {
              event.stopPropagation()
              pick()
            }
          : undefined
      }
      onPointerOver={
        interactive && onHover
          ? (event) => {
              event.stopPropagation()
              onHover(true)
            }
          : undefined
      }
      onPointerOut={interactive && onHover ? () => onHover(false) : undefined}
    >
      <mesh geometry={trunk} material={bark} castShadow />
      {branchList.map((branch, index) => (
        <mesh
          key={index}
          geometry={branches}
          material={bark}
          position={[Math.cos(branch.rot) * 0.5, branch.y - 1.4, Math.sin(branch.rot) * 0.5]}
          rotation={[Math.cos(branch.rot) * 0.5, 0, Math.sin(branch.rot) * 0.5]}
          scale={[branch.s, branch.s, branch.s]}
        />
      ))}

      <group ref={canopy}>
        {clusters.map((cluster, index) => (
          <mesh key={index} geometry={canopyGeometry} material={leaf} position={cluster.p} scale={cluster.s} />
        ))}
        {fruits.map((item, index) => (
          <mesh key={index} geometry={fruitGeometry} material={fruit} position={item.p} scale={item.s} />
        ))}
        <Glow
          position={[0, life ? 9.4 : 11, 0]}
          scale={life ? 22 : 9}
          color={life ? '#ffe6a8' : '#cfd8c4'}
          opacity={life ? 0.6 : 0.28}
        />
      </group>

      <Glow position={[0, 0.3, 0]} scale={life ? 16 : 9} color={life ? '#ffdd9a' : '#a8b6a0'} opacity={life ? 0.28 : 0.12} />
      <pointLight
        position={[0, life ? 8 : 9.6, 0]}
        color={life ? '#ffe2a4' : '#b9c6b2'}
        intensity={life ? 60 * tint : 22 * tint}
        distance={life ? 40 : 26}
        decay={2}
      />
    </group>
  )
}
