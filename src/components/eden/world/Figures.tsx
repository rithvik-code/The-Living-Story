import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface FigureProps {
  position: [number, number, number]
  scale?: number
  skin: string
  cloth: string
  hair: string
  facing?: number
}

/**
 * Adam and Eve, as the text is honoured and the face is withheld: a symbolic
 * figure with a simple garment, a still posture, and no portrait of a person.
 */
export function Figure({ position, scale = 1, skin, cloth, hair, facing = 0 }: FigureProps) {
  const group = useRef<THREE.Group>(null)

  const materials = useMemo(
    () => ({
      skin: new THREE.MeshStandardMaterial({ color: skin, roughness: 0.82 }),
      cloth: new THREE.MeshStandardMaterial({ color: cloth, roughness: 0.95, flatShading: true }),
      hair: new THREE.MeshStandardMaterial({ color: hair, roughness: 1 }),
    }),
    [skin, cloth, hair],
  )

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.position.y = position[1] + Math.sin(t * 0.6) * 0.01
  })

  return (
    <group ref={group} position={position} rotation={[0, facing, 0]} scale={scale}>
      {/* Robe */}
      <mesh position={[0, 0.62, 0]} material={materials.cloth}>
        <cylinderGeometry args={[0.26, 0.42, 1.24, 8]} />
      </mesh>
      {/* Waist band */}
      <mesh position={[0, 1.12, 0]} material={materials.skin}>
        <cylinderGeometry args={[0.235, 0.25, 0.18, 8]} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 1.38, 0]} material={materials.skin}>
        <capsuleGeometry args={[0.21, 0.3, 4, 8]} />
      </mesh>
      {/* Arms, resting at the sides */}
      <mesh position={[-0.25, 1.12, 0]} rotation={[0, 0, 0.1]} material={materials.skin}>
        <capsuleGeometry args={[0.06, 0.44, 3, 6]} />
      </mesh>
      <mesh position={[0.25, 1.12, 0]} rotation={[0, 0, -0.1]} material={materials.skin}>
        <capsuleGeometry args={[0.06, 0.44, 3, 6]} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.78, 0]} material={materials.skin}>
        <sphereGeometry args={[0.165, 14, 12]} />
      </mesh>
      {/* Hair */}
      <mesh position={[0, 1.82, -0.03]} material={materials.hair}>
        <sphereGeometry args={[0.176, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
      </mesh>
    </group>
  )
}

interface PairProps {
  height: number
  interactive?: boolean
  onPick?: (who: 'adam' | 'eve') => void
  onHover?: (who: 'adam' | 'eve' | null) => void
}

/** The two of them, side by side, looking toward the trees. */
export function FirstPair({ height, interactive, onPick, onHover }: PairProps) {
  return (
    <group position={[-0.9, 0, 0]}>
      <group
        position={[0, height, -12.5]}
        onClick={
          interactive && onPick
            ? (event) => {
                event.stopPropagation()
                onPick('adam')
              }
            : undefined
        }
        onPointerOver={
          interactive && onHover
            ? (event) => {
                event.stopPropagation()
                onHover('adam')
              }
            : undefined
        }
        onPointerOut={interactive && onHover ? () => onHover(null) : undefined}
      >
        <Figure position={[0, 0, 0]} skin="#b98a63" cloth="#d9c5a1" hair="#2c2019" facing={0.06} />
      </group>

      <group
        position={[1.45, height, -12.4]}
        onClick={
          interactive && onPick
            ? (event) => {
                event.stopPropagation()
                onPick('eve')
              }
            : undefined
        }
        onPointerOver={
          interactive && onHover
            ? (event) => {
                event.stopPropagation()
                onHover('eve')
              }
            : undefined
        }
        onPointerOut={interactive && onHover ? () => onHover(null) : undefined}
      >
        <Figure
          position={[0, 0, 0]}
          scale={0.94}
          skin="#c79a72"
          cloth="#cdb08a"
          hair="#4a3324"
          facing={-0.08}
        />
      </group>

      <pointLight position={[0.6, height + 2.4, -10]} color="#ffe7bd" intensity={16} distance={14} decay={2} />
    </group>
  )
}
