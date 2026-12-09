import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * The serpent of Genesis 3: a creature coiled at the tree, never grotesque.
 * Present, quiet, and only visible once the story reaches it.
 */
export function Serpent({ position, visible }: { position: [number, number, number]; visible: boolean }) {
  const group = useRef<THREE.Group>(null)
  const head = useRef<THREE.Mesh>(null)

  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = []
    for (let i = 0; i <= 60; i += 1) {
      const t = i / 60
      const angle = t * Math.PI * 4.4
      const radius = 1.05 - t * 0.28
      points.push(new THREE.Vector3(Math.cos(angle) * radius, t * 6.4, Math.sin(angle) * radius))
    }
    const curve = new THREE.CatmullRomCurve3(points)
    return new THREE.TubeGeometry(curve, 90, 0.14, 6, false)
  }, [])

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#4b5a3a',
        roughness: 0.55,
        metalness: 0.15,
        emissive: '#2b3320',
        emissiveIntensity: 0.5,
        flatShading: true,
      }),
    [],
  )

  useFrame((state) => {
    if (!group.current || !visible) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = Math.sin(t * 0.22) * 0.05
    if (head.current) head.current.position.y = 6.4 + Math.sin(t * 0.5) * 0.06
  })

  if (!visible) return null

  return (
    <group ref={group} position={position}>
      <mesh geometry={geometry} material={material} />
      <mesh ref={head} position={[0.55, 6.4, 0.2]} scale={[1, 0.8, 1.35]}>
        <sphereGeometry args={[0.34, 10, 8]} />
        <meshStandardMaterial color="#55643f" roughness={0.5} emissive="#39422a" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0.72, 6.46, 0.42]} scale={0.08}>
        <sphereGeometry args={[1, 6, 4]} />
        <meshBasicMaterial color="#e6d18a" />
      </mesh>
    </group>
  )
}
