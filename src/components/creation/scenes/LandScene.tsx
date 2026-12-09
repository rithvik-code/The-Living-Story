import { useCallback, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Terrain } from '../shared/Terrain'
import { Trees } from '../shared/Trees'
import { WaterPlane } from '../shared/WaterPlane'
import { SkyDome } from '../shared/SkyDome'
import { Clouds } from '../shared/Clouds'
import { Glow } from '../shared/Glow'
import { Shafts, type ShaftConfig } from '../shared/Shafts'
import { Birds } from '../shared/Birds'
import { Motes } from '../shared/Motes'
import { makeNoise, fbm } from '../shared/noise'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import { useReducedMotion } from '../../../lib/hooks/useReducedMotion'
import { worldState } from '../../../lib/creation/uiStore'
import { CREATION_DAYS } from '../../../data/creation'
import type { Shot } from '../../../lib/camera/sample'

const SHOTS: Shot[] = [
  { at: 0, position: [0, 22, 56], target: [0, 2, -10], fov: 52 },
  { at: 0.5, position: [18, 10, 34], target: [-4, 3, -20], fov: 46 },
  { at: 1, position: [4, 4.5, 18], target: [-8, 4, -34], fov: 44 },
]

const SHAFTS: ShaftConfig[] = [
  { position: [-24, 18, -30], rotation: [0, 0.4, -0.3], scale: [16, 44, 1], opacity: 0.16, seed: 0.3 },
  { position: [20, 16, -40], rotation: [0, -0.35, 0.24], scale: [12, 40, 1], opacity: 0.13, seed: 0.7 },
]

const noise = makeNoise(19)

/** Day Three: the waters gather, the dry land appears, and the earth brings forth. */
export function LandScene() {
  const reduced = useReducedMotion()
  const land = useRef<THREE.Group>(null)
  const palette = CREATION_DAYS[3].palette

  const heightAt = useCallback((x: number, z: number) => {
    const base = fbm(noise, x * 0.016 + 12, z * 0.016 + 4, 4)
    const ridge = Math.pow(Math.max(0, 1 - Math.abs(x + 30) / 55), 2) *
      Math.pow(Math.max(0, 1 - Math.abs(z + 44) / 70), 1.5)
    const hills = Math.max(0, fbm(noise, x * 0.06, z * 0.06, 3) - 0.45) * 9
    return (base - 0.42) * 16 + ridge * 34 + hills - 3
  }, [])

  useCinematicCamera(SHOTS, { parallax: 0.45, drift: 0.25 })

  useFrame(() => {
    const p = reduced ? 1 : worldState.local
    const emerge = Math.min(1, Math.max(0, p / 0.55))
    const eased = 1 - Math.pow(1 - emerge, 3)
    if (land.current) {
      land.current.position.y = -14 * (1 - eased)
    }
  })

  return (
    <>
      <color attach="background" args={[palette.skyBottom]} />
      <fogExp2 attach="fog" args={[palette.fog, 0.0075]} />

      <SkyDome
        top={palette.skyTop}
        bottom={palette.skyBottom}
        glow="#ffe7b8"
        glowDir={[-0.35, 0.22, -1]}
        glowStrength={1.35}
      />

      <hemisphereLight args={['#cfe3d6', '#1b2418', 1.0]} />
      <directionalLight position={[-26, 26, -14]} intensity={2.9} color="#ffe0ac" />
      <ambientLight intensity={0.35} color="#6d7f5f" />

      <WaterPlane size={460} y={0} deep="#0a2f36" shallow="#1b6b6a" sky="#b7cfc2" wave={0.9} opacity={0.94} />

      <group ref={land}>
        <Terrain
          size={440}
          segments={120}
          heightAt={heightAt}
          colors={{ low: '#8a7954', mid: '#4c6238', high: '#7b8467', rock: '#5a5a52' }}
        />
        <Trees
          count={120}
          spread={190}
          heightAt={heightAt}
          waterLevel={0.4}
          scale={1.05}
          canopy="#3f6a3a"
          trunk="#4a3927"
          seed={12}
        />
        <Trees
          count={60}
          spread={120}
          heightAt={heightAt}
          waterLevel={0.8}
          scale={0.72}
          canopy="#5d7a3c"
          trunk="#5a4430"
          seed={31}
        />
      </group>

      <Clouds count={22} spread={300} height={52} scale={1.2} color="#eef3ea" opacity={0.34} speed={0.4} />
      <Birds count={18} radius={44} height={22} color="#2b3328" size={0.8} center={[-6, 0, -20]} />

      <Glow position={[-34, 16, -90]} scale={110} color="#ffe4b0" opacity={0.55} mid="rgba(255,225,180,0.3)" />

      <Shafts shafts={SHAFTS} color="#ffecc8" reduced={reduced} />
      <Motes count={180} spread={60} height={24} size={0.08} color="#f6e8c4" opacity={0.4} react={0.4} />
    </>
  )
}
