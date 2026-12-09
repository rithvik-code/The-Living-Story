import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

type Kind = 'deer' | 'lion' | 'rabbit'

interface AnimalProps {
  position: [number, number, number]
  kind: Kind
  scale?: number
  facing?: number
}

/** Low-poly creatures: enough to read as living company, never a zoo. */
export function Animal({ position, kind, scale = 1, facing = 0 }: AnimalProps) {
  const group = useRef<THREE.Group>(null)
  const palette: Record<Kind, { body: string; dark: string }> = {
    deer: { body: '#8a6a45', dark: '#5b4229' },
    lion: { body: '#b08a55', dark: '#7d5c33' },
    rabbit: { body: '#a89a83', dark: '#7a6e5b' },
  }
  const color = palette[kind]
  const materials = useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({ color: color.body, roughness: 0.9, flatShading: true }),
      dark: new THREE.MeshStandardMaterial({ color: color.dark, roughness: 1, flatShading: true }),
    }),
    [color.body, color.dark],
  )

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = facing + Math.sin(t * 0.18 + position[0]) * 0.05
  })

  const bodyY = kind === 'rabbit' ? 0.32 : kind === 'lion' ? 0.82 : 1.05
  const bodyLength = kind === 'rabbit' ? 0.34 : kind === 'lion' ? 0.9 : 0.78

  return (
    <group ref={group} position={position} scale={scale} rotation={[0, facing, 0]}>
      <mesh position={[0, bodyY, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.body}>
        <capsuleGeometry args={[kind === 'rabbit' ? 0.16 : 0.28, bodyLength, 4, 8]} />
      </mesh>
      <mesh position={[bodyLength * 0.62 + 0.1, bodyY + 0.3, 0]} material={materials.body}>
        <sphereGeometry args={[kind === 'rabbit' ? 0.14 : 0.19, 10, 8]} />
      </mesh>
      {kind === 'deer' ? (
        <mesh position={[bodyLength * 0.62 + 0.1, bodyY + 0.58, 0]} material={materials.dark}>
          <coneGeometry args={[0.05, 0.42, 4]} />
        </mesh>
      ) : null}
      {kind === 'lion' ? (
        <mesh position={[bodyLength * 0.62 + 0.08, bodyY + 0.28, 0]} material={materials.dark}>
          <sphereGeometry args={[0.26, 10, 8]} />
        </mesh>
      ) : null}
      {kind !== 'rabbit' ? (
        <>
          {[-1, 1].map((side) =>
            [-1, 1].map((end) => (
              <mesh
                key={`${side}-${end}`}
                position={[end * bodyLength * 0.34, bodyY * 0.5, side * 0.16]}
                material={materials.dark}
              >
                <cylinderGeometry args={[0.052, 0.045, bodyY * 0.98, 5]} />
              </mesh>
            )),
          )}
        </>
      ) : null}
    </group>
  )
}
