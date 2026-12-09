import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Glow } from '../shared/Glow'
import { Motes } from '../shared/Motes'
import { Shafts, type ShaftConfig } from '../shared/Shafts'
import { Starfield } from '../shared/Starfield'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import { useReducedMotion } from '../../../lib/hooks/useReducedMotion'
import { worldState } from '../../../lib/creation/uiStore'
import type { Shot } from '../../../lib/camera/sample'

const SHOTS: Shot[] = [
  { at: 0, position: [0, 4, 34], target: [0, 9, -16], fov: 50 },
  { at: 0.5, position: [-3, 3.2, 22], target: [0, 10, -20], fov: 46 },
  { at: 1, position: [2, 2.2, 12], target: [0, 9, -26], fov: 42 },
]

const SHAFTS: ShaftConfig[] = [
  { position: [0, 5, -8], rotation: [0, 0, 0], scale: [40, 46, 1], opacity: 0.28, seed: 0.2 },
  { position: [-9, 5, -4], rotation: [0, 0.35, -0.12], scale: [16, 34, 1], opacity: 0.2, seed: 0.6 },
  { position: [10, 5, -6], rotation: [0, -0.3, 0.1], scale: [14, 34, 1], opacity: 0.16, seed: 0.4 },
]

/** Day One: the first light, and the first separation from the dark. */
export function LightScene() {
  const reduced = useReducedMotion()
  const lightGroup = useRef<THREE.Group>(null)
  const key = useRef<THREE.PointLight>(null)
  const ring = useRef<THREE.Mesh>(null)
  const darkVeil = useRef<THREE.Mesh>(null)

  useCinematicCamera(SHOTS, { parallax: 0.55, drift: 0.12 })

  useFrame((state) => {
    const p = reduced ? 0.6 : worldState.local
    const grow = 0.35 + p * 1.15
    if (lightGroup.current) lightGroup.current.scale.setScalar(grow)
    if (key.current) key.current.intensity = 12 + p * 90
    if (ring.current) {
      const s = 0.6 + p * 3.4
      ring.current.scale.setScalar(s)
      const material = ring.current.material as THREE.MeshBasicMaterial
      material.opacity = Math.max(0, 0.35 - p * 0.3)
    }
    if (darkVeil.current) {
      darkVeil.current.position.z = -30 + p * 16
      const material = darkVeil.current.material as THREE.MeshBasicMaterial
      material.opacity = 0.9 - p * 0.5
    }
    if (key.current) key.current.position.y = 11 + Math.sin(state.clock.elapsedTime * 0.3) * 0.2
  })

  return (
    <>
      <color attach="background" args={['#030309']} />
      <fogExp2 attach="fog" args={['#08060d', 0.016]} />

      <ambientLight intensity={0.28} color="#6b6488" />
      <directionalLight position={[4, 12, 8]} intensity={1.1} color="#8f86b8" />

      <Starfield count={800} radius={140} size={1.6} opacity={0.5} />

      {/* The light itself */}
      <group ref={lightGroup} position={[0, 12.5, -24]}>
        <Glow position={[0, 0, 0]} scale={20} color="#ffe2ad" opacity={0.8} />
        <Glow position={[0, 0, 0]} scale={5.5} color="#fffdf4" opacity={0.95} />
        <mesh>
          <sphereGeometry args={[0.85, 20, 20]} />
          <meshBasicMaterial color="#fffdf1" />
        </mesh>
      </group>

      <pointLight ref={key} position={[0, 11, -22]} color="#ffdfae" intensity={900} distance={140} decay={2} />
      <pointLight position={[0, 1, 14]} color="#5b5fa8" intensity={40} distance={60} decay={2} />

      {/* Expanding ring of first light */}
      <mesh ref={ring} position={[0, 12.5, -23.5]} rotation={[0, 0, 0]}>
        <ringGeometry args={[3.05, 3.2, 96]} />
        <meshBasicMaterial
          color="#ffe7bd"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Darkness that gives way */}
      <mesh ref={darkVeil} position={[0, 8, -26]}>
        <circleGeometry args={[22, 48]} />
        <meshBasicMaterial color="#010103" transparent opacity={0.9} depthWrite={false} />
      </mesh>

      {/* The deep, still waters below */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[220, 220]} />
        <meshStandardMaterial color="#14141f" roughness={0.72} metalness={0.28} />
      </mesh>

      <Shafts shafts={SHAFTS} color="#ffe6b8" reduced={reduced} />
      <Motes count={340} spread={46} height={26} size={0.1} opacity={0.65} react={0.7} />
    </>
  )
}
