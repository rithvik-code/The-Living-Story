import { useMemo } from 'react'
import * as THREE from 'three'
import { Starfield } from '../shared/Starfield'
import { Motes } from '../shared/Motes'
import { Glow } from '../shared/Glow'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import type { Shot } from '../../../lib/camera/sample'

const SHOTS: Shot[] = [
  { at: 0, position: [0, 3, 62], target: [0, 1, 0], fov: 56 },
  { at: 0.55, position: [2.4, 2, 38], target: [0, 2, 0], fov: 52 },
  { at: 1, position: [-0.5, 2.6, 24], target: [0, 3, 0], fov: 48 },
]

/** Before the days: a void, a breath of light, and a slow approach. */
export function OpeningScene() {
  const camera = useMemo(() => SHOTS, [])
  useCinematicCamera(camera, { parallax: 0.5, drift: 0.18 })

  return (
    <>
      <color attach="background" args={['#010104']} />
      <fogExp2 attach="fog" args={['#03030a', 0.012]} />

      <ambientLight intensity={0.08} color="#5a5a8a" />

      <Starfield count={1100} radius={150} size={1.9} opacity={0.8} />

      <Glow position={[0, 3, -12]} scale={46} color="#8fa4d8" opacity={0.35} mid="rgba(160,180,255,0.28)" />
      <Glow position={[0, 3, -12]} scale={9} color="#e9eeff" opacity={0.6} mid="rgba(230,240,255,0.4)" />

      <Motes count={160} spread={60} height={30} size={0.14} color="#cfd8ff" opacity={0.4} react={0.9} />

      <mesh position={[0, 3, -12]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshBasicMaterial color="#eef2ff" />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array([0, 0, 0, 12, 4, -20, -18, -6, -30, 22, 9, -36]), 3]}
          />
        </bufferGeometry>
        <pointsMaterial color="#ffffff" size={0.04} transparent opacity={0.05} depthWrite={false} />
      </points>

      <directionalLight position={[6, 8, 10]} intensity={0.5} color="#9fb3ff" />
      <pointLight position={[0, 3, -8]} intensity={2.2} color="#dfe8ff" distance={40} />
      <primitive object={new THREE.Object3D()} visible={false} />
    </>
  )
}
