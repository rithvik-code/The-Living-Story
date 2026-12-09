import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * The dove of Genesis 8. It leaves the window, circles and returns with an
 * olive leaf. Nothing is added to the text: one bird, one branch.
 */
export function Dove({
  center,
  radius = 18,
  height = 14,
  withLeaf = true,
}: {
  center: [number, number, number]
  radius?: number
  height?: number
  withLeaf?: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const wingL = useRef<THREE.Mesh>(null)
  const wingR = useRef<THREE.Mesh>(null)

  const materials = useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({ color: '#f2ecdf', roughness: 0.85, emissive: '#3a3830', emissiveIntensity: 0.25 }),
      leaf: new THREE.MeshStandardMaterial({ color: '#7d9a58', roughness: 0.8, side: THREE.DoubleSide }),
      beak: new THREE.MeshStandardMaterial({ color: '#c9a56a', roughness: 0.8 }),
    }),
    [],
  )

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime * 0.34
    group.current.position.set(
      center[0] + Math.cos(t) * radius,
      center[1] + Math.sin(t * 0.7) * 2.4,
      center[2] + Math.sin(t) * radius * 0.65,
    )
    group.current.rotation.y = -t + Math.PI / 2
    const flap = Math.sin(state.clock.elapsedTime * 8) * 0.5
    if (wingL.current) wingL.current.rotation.z = 0.3 + flap
    if (wingR.current) wingR.current.rotation.z = -0.3 - flap
  })

  return (
    <group ref={group} scale={1.4}>
      <mesh material={materials.body}>
        <capsuleGeometry args={[0.2, 0.44, 4, 8]} />
      </mesh>
      <mesh position={[0.34, 0.16, 0]} material={materials.body}>
        <sphereGeometry args={[0.15, 10, 8]} />
      </mesh>
      <mesh position={[0.5, 0.13, 0]} rotation={[0, 0, -Math.PI / 2]} material={materials.beak}>
        <coneGeometry args={[0.05, 0.2, 5]} />
      </mesh>
      <mesh ref={wingL} position={[0, 0.12, 0.18]} rotation={[0, 0, 0.3]} material={materials.body}>
        <boxGeometry args={[0.5, 0.04, 0.6]} />
      </mesh>
      <mesh ref={wingR} position={[0, 0.12, -0.18]} rotation={[0, 0, -0.3]} material={materials.body}>
        <boxGeometry args={[0.5, 0.04, 0.6]} />
      </mesh>
      {withLeaf ? (
        <mesh position={[0.48, 0.08, 0]} rotation={[0, 0.4, 0.2]} material={materials.leaf}>
          <planeGeometry args={[0.42, 0.16]} />
        </mesh>
      ) : null}
    </group>
  )
}
