import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SkyDome } from '../shared/SkyDome'
import { Starfield } from '../shared/Starfield'
import { Glow } from '../shared/Glow'
import { Shafts, type ShaftConfig } from '../shared/Shafts'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import { useReducedMotion } from '../../../lib/hooks/useReducedMotion'
import { worldState } from '../../../lib/creation/uiStore'
import { inspect } from '../../../lib/creation/inspectStore'
import { setCursor, resetCursor } from '../../../lib/interaction/cursorStore'
import { creationAudio } from '../../../lib/audio/creationAudio'
import { CREATION_DAYS } from '../../../data/creation'
import type { Shot } from '../../../lib/camera/sample'

const SHOTS: Shot[] = [
  { at: 0, position: [0, 4, 62], target: [0, 12, -10], fov: 54 },
  { at: 0.55, position: [-6, 7, 46], target: [0, 14, -20], fov: 48 },
  { at: 1, position: [4, 10, 34], target: [-2, 20, -30], fov: 44 },
]

const SHAFTS: ShaftConfig[] = [
  { position: [-20, 26, -50], rotation: [0, 0.3, -0.35], scale: [12, 56, 1], opacity: 0.1, seed: 0.2 },
  { position: [24, 24, -60], rotation: [0, -0.3, 0.3], scale: [10, 50, 1], opacity: 0.08, seed: 0.7 },
]

const SUN = {
  id: 'sun',
  title: 'The greater light',
  reference: 'Genesis 1:16',
  body: 'The sun is a creature. Genesis gives it a task — to rule the day, to mark seasons, days and years — and never a claim on worship. The lamp is not the light it carries.',
}

const MOON = {
  id: 'moon',
  title: 'The lesser light',
  reference: 'Genesis 1:16',
  body: 'The moon and the stars are named together, as created lights. Ancient peoples read the heavens as fate. Here the heavens are a calendar and a sign, held in the hand of God.',
}

/** Day Four: sun, moon and stars take their places — and bow to their Maker. */
export function CelestialScene() {
  const reduced = useReducedMotion()
  const sky = useRef<THREE.Mesh>(null)
  const stars = useRef<THREE.Points>(null)
  const sun = useRef<THREE.Group>(null)
  const moon = useRef<THREE.Group>(null)
  const key = useRef<THREE.DirectionalLight>(null)
  const palette = CREATION_DAYS[4].palette

  const colors = useMemo(
    () => ({
      dayTop: new THREE.Color('#12224a'),
      dayBottom: new THREE.Color('#f0bd7c'),
      nightTop: new THREE.Color('#03030f'),
      nightBottom: new THREE.Color('#1a1738'),
      glow: new THREE.Color('#ffe0a8'),
    }),
    [],
  )

  useCinematicCamera(SHOTS, { parallax: 0.35, drift: 0.18 })

  useFrame(() => {
    const p = reduced ? 0.4 : worldState.local

    if (sky.current) {
      const material = sky.current.material as THREE.ShaderMaterial
      material.uniforms.uTop.value.copy(colors.dayTop).lerp(colors.nightTop, p)
      material.uniforms.uBottom.value.copy(colors.dayBottom).lerp(colors.nightBottom, p)
      material.uniforms.uGlowStrength.value = 1.6 * (1 - p * 0.7)
      material.uniforms.uGlowDir.value.set(-0.4, 0.35 - p * 0.5, -1)
    }

    if (sun.current) {
      sun.current.position.y = 22 - p * 30
      sun.current.position.x = -34 + p * 22
    }
    if (moon.current) {
      moon.current.position.y = -8 + p * 34
      moon.current.position.x = 26 - p * 10
    }

    if (key.current) {
      key.current.intensity = 3.1 - p * 2.7
      key.current.color.set('#ffd9a0').lerp(new THREE.Color('#7f93d6'), p)
      key.current.position.set(-30 + p * 30, 30 - p * 12, 10)
    }

    if (stars.current) {
      const material = stars.current.material as THREE.PointsMaterial
      material.opacity = Math.max(0, (p - 0.35) / 0.65) * 0.95
    }
  })

  const touch = (item: typeof SUN) => {
    inspect(item)
    creationAudio.cue('reveal')
  }

  return (
    <>
      <color attach="background" args={[palette.skyTop]} />
      <fogExp2 attach="fog" args={[palette.fog, 0.004]} />

      <SkyDome
        ref={sky}
        top={palette.skyTop}
        bottom="#e8b87a"
        glow="#ffe2ae"
        glowDir={[-0.4, 0.35, -1]}
        glowStrength={1.6}
        radius={300}
      />

      <Starfield ref={stars} count={950} radius={190} size={1.7} opacity={0} />

      <ambientLight intensity={0.42} color="#8b90bb" />
      <directionalLight ref={key} position={[-30, 30, 10]} intensity={3} color="#ffd9a0" />
      <pointLight color="#c9b7ff" intensity={14} distance={90} position={[24, 18, -40]} />

      {/* Sun */}
      <group
        ref={sun}
        position={[-34, 22, -70]}
        onPointerOver={(event) => {
          event.stopPropagation()
          setCursor('hover', 'Touch the greater light', 'scene')
        }}
        onPointerOut={() => resetCursor('scene')}
        onClick={(event) => {
          event.stopPropagation()
          touch(SUN)
        }}
      >
        <mesh>
          <sphereGeometry args={[4.2, 32, 24]} />
          <meshBasicMaterial color="#fff6de" />
        </mesh>
        <mesh scale={1.08}>
          <sphereGeometry args={[4.2, 32, 24]} />
          <meshBasicMaterial color="#ffdf9e" transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <Glow position={[0, 0, 0]} scale={26} color="#ffe2a8" opacity={0.8} />
      </group>

      {/* Moon */}
      <group
        ref={moon}
        position={[26, -8, -58]}
        onPointerOver={(event) => {
          event.stopPropagation()
          setCursor('hover', 'Touch the lesser light', 'scene')
        }}
        onPointerOut={() => resetCursor('scene')}
        onClick={(event) => {
          event.stopPropagation()
          touch(MOON)
        }}
      >
        <mesh>
          <sphereGeometry args={[3.2, 28, 20]} />
          <meshStandardMaterial color="#eef1f9" emissive="#c3cdf0" emissiveIntensity={1.35} roughness={0.85} />
        </mesh>
        <Glow position={[0, 0, 0]} scale={18} color="#d6dfff" opacity={0.5} />
      </group>

      <Shafts shafts={SHAFTS} color="#ffe9c0" reduced={reduced} />

      {/* A dark horizon so the sky has weight */}
      <mesh position={[0, -12, -60]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[220, 48]} />
        <meshStandardMaterial color="#07070d" roughness={1} />
      </mesh>
    </>
  )
}
