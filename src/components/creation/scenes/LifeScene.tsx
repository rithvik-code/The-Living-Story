import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SkyDome } from '../shared/SkyDome'
import { WaterPlane } from '../shared/WaterPlane'
import { Fish } from '../shared/Fish'
import { Birds } from '../shared/Birds'
import { Clouds } from '../shared/Clouds'
import { Shafts, type ShaftConfig } from '../shared/Shafts'
import { Motes } from '../shared/Motes'
import { Glow } from '../shared/Glow'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import { useReducedMotion } from '../../../lib/hooks/useReducedMotion'
import { worldState } from '../../../lib/creation/uiStore'
import { inspect } from '../../../lib/creation/inspectStore'
import { setCursor, resetCursor } from '../../../lib/interaction/cursorStore'
import { creationAudio } from '../../../lib/audio/creationAudio'
import type { Shot } from '../../../lib/camera/sample'

const SHOTS: Shot[] = [
  { at: 0, position: [2, -4.5, 24], target: [0, -2, -18], fov: 58 },
  { at: 0.52, position: [-8, -1.4, 18], target: [0, 2, -22], fov: 52 },
  { at: 1, position: [-2, 6.5, 16], target: [0, 9, -30], fov: 48 },
]

const SHAFTS: ShaftConfig[] = [
  { position: [-8, 12, -26], rotation: [0, 0.3, -0.22], scale: [8, 52, 1], opacity: 0.2, seed: 0.2 },
  { position: [10, 12, -34], rotation: [0, -0.28, 0.2], scale: [7, 48, 1], opacity: 0.16, seed: 0.6 },
  { position: [0, -2, -14], rotation: [0, 0, 0.1], scale: [16, 26, 1], opacity: 0.08, seed: 0.9 },
]

const WHALE = {
  id: 'whale',
  title: 'The great whales',
  reference: 'Genesis 1:21',
  body: 'The sea monsters of the old stories are named among the works of God. Nothing in the deep is outside his hand. The first blessing in Scripture is given to the creatures of water and air.',
}

/** Day Five: the waters swarm with life, and the sky is filled with wings. */
export function LifeScene() {
  const reduced = useReducedMotion()
  const fog = useRef<THREE.FogExp2>(null)
  const whale = useRef<THREE.Group>(null)

  const colors = useMemo(
    () => ({ below: new THREE.Color('#0a5a63'), above: new THREE.Color('#bcd6d2') }),
    [],
  )

  useCinematicCamera(SHOTS, { parallax: 0.5, drift: 0.22 })

  useFrame((state) => {
    const p = reduced ? 0.45 : worldState.local
    if (fog.current) {
      fog.current.density = THREE.MathUtils.lerp(0.055, 0.007, THREE.MathUtils.smoothstep(p, 0.4, 0.75))
      fog.current.color.lerpColors(colors.below, colors.above, p)
    }
    if (whale.current) {
      const angle = state.clock.elapsedTime * 0.045
      whale.current.position.set(Math.cos(angle) * 32, -7 + Math.sin(angle * 2) * 0.6, -30 + Math.sin(angle) * 12)
      whale.current.rotation.y = -angle + Math.PI / 2
    }
  })

  return (
    <>
      <color attach="background" args={['#0b4b56']} />
      <fogExp2 ref={fog} attach="fog" args={['#0a5a63', 0.055]} />

      <SkyDome top="#123a52" bottom="#e7b98d" glow="#ffe3b0" glowDir={[0.2, 0.16, -1]} glowStrength={1.2} radius={260} />

      <hemisphereLight args={['#bfe6e2', '#062028', 1.1]} />
      <directionalLight position={[10, 26, -20]} intensity={2.4} color="#ffe4bd" />
      <pointLight position={[0, -2, -10]} intensity={20} color="#7fe0d4" distance={50} decay={2} />

      <WaterPlane size={420} y={0} deep="#04222b" shallow="#0d7a80" sky="#cfe6df" wave={1.1} opacity={0.72} />

      <Fish count={54} center={[0, -3, -16]} radius={13} color="#eaf0e8" scale={1.1} />
      <Fish count={34} center={[-16, -6, -26]} radius={9} color="#c9ded6" scale={0.8} />

      {/* The great whale, a silhouette in the deep */}
      <group
        ref={whale}
        onPointerOver={(event) => {
          event.stopPropagation()
          setCursor('hover', 'Inspect the great whale', 'scene')
        }}
        onPointerOut={() => resetCursor('scene')}
        onClick={(event) => {
          event.stopPropagation()
          inspect(WHALE)
          creationAudio.cue('reveal')
        }}
      >
        <mesh scale={[2, 0.85, 1.1]}>
          <capsuleGeometry args={[0.95, 3.8, 5, 10]} />
          <meshStandardMaterial color="#1d4a52" roughness={0.7} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0, -4.4]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1.4, 1]}>
          <coneGeometry args={[1.1, 2, 4]} />
          <meshStandardMaterial color="#163d45" roughness={0.8} />
        </mesh>
      </group>

      <Birds count={26} radius={40} height={16} color="#2b3438" size={0.7} center={[0, 0, -26]} />

      <Clouds count={22} spread={200} height={34} scale={1.4} color="#e7ede8" opacity={0.4} speed={0.4} />

      <Glow position={[0, 8, -90]} scale={100} color="#ffe2b0" opacity={0.5} mid="rgba(255,225,180,0.3)" />

      <Shafts shafts={SHAFTS} color="#b8f0e4" reduced={reduced} />
      <Motes count={220} spread={44} height={26} size={0.11} color="#bdf4ea" opacity={0.5} react={0.7} />
    </>
  )
}
