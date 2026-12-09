import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SkyDome } from '../shared/SkyDome'
import { WaterPlane } from '../shared/WaterPlane'
import { Clouds } from '../shared/Clouds'
import { Glow } from '../shared/Glow'
import { Shafts, type ShaftConfig } from '../shared/Shafts'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import { useReducedMotion } from '../../../lib/hooks/useReducedMotion'
import { worldState } from '../../../lib/creation/uiStore'
import { CREATION_DAYS } from '../../../data/creation'
import type { Shot } from '../../../lib/camera/sample'

const SHOTS: Shot[] = [
  { at: 0, position: [0, 2.5, 34], target: [0, 8, -30], fov: 52 },
  { at: 0.5, position: [6, 5, 26], target: [0, 9, -30], fov: 48 },
  { at: 1, position: [-4, 8.5, 16], target: [0, 10, -34], fov: 44 },
]

const SHAFTS: ShaftConfig[] = [
  { position: [-14, 16, -26], rotation: [0, 0.5, -0.3], scale: [10, 46, 1], opacity: 0.16, seed: 0.3 },
  { position: [16, 15, -34], rotation: [0, -0.45, 0.26], scale: [9, 44, 1], opacity: 0.13, seed: 0.8 },
  { position: [0, 20, -50], rotation: [0, 0, 0], scale: [30, 50, 1], opacity: 0.08, seed: 0.5 },
]

/** Day Two: the waters above and below are divided, and the sky is named. */
export function SkyScene() {
  const reduced = useReducedMotion()
  const veil = useRef<THREE.Mesh>(null)
  const palette = CREATION_DAYS[2].palette

  useCinematicCamera(SHOTS, { parallax: 0.5, drift: 0.2 })

  useFrame(() => {
    if (!veil.current) return
    const p = reduced ? 0.5 : worldState.local
    veil.current.position.y = 26 + p * 14
    const material = veil.current.material as THREE.MeshBasicMaterial
    material.opacity = 0.16 - p * 0.06
  })

  return (
    <>
      <color attach="background" args={['#0b2233']} />
      <fogExp2 attach="fog" args={[palette.fog, 0.0125]} />

      <SkyDome
        top={palette.skyTop}
        bottom={palette.skyBottom}
        glow="#ffe8c4"
        glowDir={[0.2, 0.18, -1]}
        glowStrength={1.1}
      />

      <hemisphereLight args={['#9fd6e4', '#08131a', 1.1]} />
      <directionalLight position={[14, 22, -18]} intensity={2.4} color="#ffe4bb" />
      <pointLight position={[0, 12, -20]} intensity={26} color="#a8e6ef" distance={70} decay={2} />

      <WaterPlane size={420} y={-1.2} deep="#03141d" shallow="#0c5666" sky="#9fd3da" wave={1.35} opacity={0.97} />

      {/* A far sheet of water above, softened by fog — the separation of the waters */}
      <mesh ref={veil} position={[0, 28, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[420, 420]} />
        <meshBasicMaterial color="#a9d8e0" transparent opacity={0.14} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>

      <Clouds count={30} spread={300} height={46} scale={1.1} color="#eff4f1" opacity={0.4} speed={0.4} />
      <Clouds count={14} spread={200} height={26} scale={0.8} color="#f4f6f0" opacity={0.24} speed={0.8} />

      <Glow position={[0, 5, -110]} scale={80} color="#ffe4bb" opacity={0.45} />
      <Glow position={[-16, 20, -70]} scale={16} color="#fff2d8" opacity={0.35} />

      <Shafts shafts={SHAFTS} color="#d6f0f4" reduced={reduced} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]}>
        <circleGeometry args={[120, 48]} />
        <meshBasicMaterial color="#0a2c38" transparent opacity={0.25} />
      </mesh>
    </>
  )
}
