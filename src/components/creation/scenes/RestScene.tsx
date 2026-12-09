import { useCallback, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Terrain } from '../shared/Terrain'
import { Trees } from '../shared/Trees'
import { WaterPlane } from '../shared/WaterPlane'
import { SkyDome } from '../shared/SkyDome'
import { Clouds } from '../shared/Clouds'
import { Shafts } from '../shared/Shafts'
import { Motes } from '../shared/Motes'
import { Glow } from '../shared/Glow'
import { Birds } from '../shared/Birds'
import { makeNoise, fbm } from '../shared/noise'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import { useReducedMotion } from '../../../lib/hooks/useReducedMotion'
import type { Shot } from '../../../lib/camera/sample'

const SHOTS: Shot[] = [
  { at: 0, position: [0, 7, 34], target: [0, 5, -20], fov: 48 },
  { at: 0.6, position: [-5, 5.4, 24], target: [1, 4.4, -26], fov: 44 },
  { at: 1, position: [3, 6.2, 30], target: [0, 6, -40], fov: 40 },
]

const noise = makeNoise(71)

/** Day Seven: the work is complete, and the world is given rest. */
export function RestScene() {
  const reduced = useReducedMotion()
  const glow = useRef<THREE.Group>(null)

  const heightAt = useCallback((x: number, z: number) => {
    const base = fbm(noise, x * 0.018 + 2, z * 0.018 + 7, 4)
    const knoll = Math.exp(-((x + 6) ** 2 + (z + 26) ** 2) / 420) * 5.5
    return (base - 0.5) * 10 + knoll - 2.4
  }, [])

  useCinematicCamera(SHOTS, { parallax: 0.25, drift: 0.1 })

  useFrame((state) => {
    if (glow.current) {
      glow.current.position.y = 9 + Math.sin(state.clock.elapsedTime * 0.16) * 0.35
    }
  })

  return (
    <>
      <color attach="background" args={['#f0d3a4']} />
      <fogExp2 attach="fog" args={['#dfba8c', 0.0085]} />

      <SkyDome top="#a89a86" bottom="#fbe7bb" glow="#ffedc8" glowDir={[-0.2, 0.1, -1]} glowStrength={2} />

      <hemisphereLight args={['#ffe7c0', '#3a2f1c', 1.15]} />
      <directionalLight position={[-20, 14, -26]} intensity={2.6} color="#ffdfab" />
      <pointLight position={[0, 6, 2]} intensity={10} color="#ffe3b6" distance={40} decay={2} />

      <WaterPlane size={360} y={-1.4} deep="#3b4a3f" shallow="#8fa38a" sky="#f2e2bd" wave={0.35} opacity={0.85} />

      <Terrain
        size={420}
        segments={110}
        heightAt={heightAt}
        colors={{ low: '#9a8760', mid: '#6f7448', high: '#948a63', rock: '#736754' }}
      />
      <Trees count={60} spread={170} heightAt={heightAt} waterLevel={-1} scale={1} canopy="#5f6b3c" trunk="#4b3a28" seed={53} />
      <Trees count={24} spread={110} heightAt={heightAt} waterLevel={-1} scale={0.7} canopy="#727a45" trunk="#57422d" seed={77} />

      <Clouds count={14} spread={300} height={50} scale={1.3} color="#f7ecd8" opacity={0.3} speed={0.2} />
      <Birds count={9} radius={46} height={24} color="#3a3527" size={0.6} center={[-4, 0, -30]} />

      <group ref={glow}>
        <Glow position={[0, 0, -96]} scale={110} color="#ffe8bd" opacity={0.6} mid="rgba(255,235,200,0.3)" />
        <mesh position={[0, 1, -95]}>
          <sphereGeometry args={[4.6, 24, 18]} />
          <meshBasicMaterial color="#fff3d6" />
        </mesh>
      </group>

      <Shafts
        shafts={[
          { position: [-14, 18, -30], rotation: [0, 0.3, -0.24], scale: [12, 44, 1], opacity: 0.14, seed: 0.3 },
          { position: [16, 17, -40], rotation: [0, -0.3, 0.2], scale: [10, 40, 1], opacity: 0.1, seed: 0.7 },
        ]}
        color="#ffe9c4"
        reduced={reduced}
      />
      <Motes count={140} spread={44} height={18} size={0.07} color="#fff0cd" opacity={0.4} react={0.3} />
    </>
  )
}
