import { useCallback, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Terrain } from '../shared/Terrain'
import { Trees } from '../shared/Trees'
import { SkyDome } from '../shared/SkyDome'
import { Clouds } from '../shared/Clouds'
import { Birds } from '../shared/Birds'
import { Shafts, type ShaftConfig } from '../shared/Shafts'
import { Motes } from '../shared/Motes'
import { Glow } from '../shared/Glow'
import { makeNoise, fbm } from '../shared/noise'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import { useReducedMotion } from '../../../lib/hooks/useReducedMotion'
import { worldState } from '../../../lib/creation/uiStore'
import { inspect } from '../../../lib/creation/inspectStore'
import { setCursor, resetCursor } from '../../../lib/interaction/cursorStore'
import { creationAudio } from '../../../lib/audio/creationAudio'
import { CREATION_DAYS } from '../../../data/creation'
import type { Shot } from '../../../lib/camera/sample'

const SHOTS: Shot[] = [
  { at: 0, position: [16, 8, 38], target: [-2, 6, -8], fov: 50 },
  { at: 0.55, position: [5, 6, 20], target: [-1, 5, -8], fov: 46 },
  { at: 1, position: [0, 4.6, 9], target: [-1, 4.2, -7], fov: 42 },
]

const SHAFTS: ShaftConfig[] = [
  { position: [-20, 22, -34], rotation: [0, 0.35, -0.3], scale: [14, 48, 1], opacity: 0.2, seed: 0.3 },
  { position: [18, 20, -44], rotation: [0, -0.3, 0.26], scale: [11, 44, 1], opacity: 0.15, seed: 0.8 },
]

const HUMAN = {
  id: 'human',
  title: 'In the image and likeness of God',
  reference: 'Genesis 1:27 · CCC 355',
  body: 'The human person is the only creature God wills for its own sake, able to know and love him. This dignity belongs equally to man and woman, and it is not earned by strength or usefulness. It is given.',
}

const noise = makeNoise(43)

/** Day Six: living creatures, and the human person in the image of God. */
export function HumanityScene() {
  const reduced = useReducedMotion()
  const pair = useRef<THREE.Group>(null)
  const palette = CREATION_DAYS[6].palette

  const heightAt = useCallback((x: number, z: number) => {
    const base = fbm(noise, x * 0.017 + 5, z * 0.017 + 9, 4)
    const ridge = Math.pow(Math.max(0, 1 - Math.abs(x + 4) / 60), 2) * Math.pow(Math.max(0, 1 - Math.abs(z + 40) / 80), 1.4)
    return (base - 0.4) * 14 + ridge * 20 - 2
  }, [])

  const pairHeight = useMemo(() => heightAt(-1.2, -6), [heightAt])

  useCinematicCamera(SHOTS, { parallax: 0.4, drift: 0.16 })

  useFrame((state) => {
    const p = reduced ? 0.4 : worldState.local
    if (pair.current) {
      pair.current.position.y = pairHeight + Math.sin(state.clock.elapsedTime * 0.5) * 0.015
      pair.current.rotation.y = -0.15 + p * 0.04
    }
  })

  return (
    <>
      <color attach="background" args={[palette.skyBottom]} />
      <fogExp2 attach="fog" args={[palette.fog, 0.0085]} />

      <SkyDome
        top={palette.skyTop}
        bottom={palette.skyBottom}
        glow="#ffe4b0"
        glowDir={[-0.4, 0.18, -1]}
        glowStrength={1.7}
      />

      <hemisphereLight args={['#ffe1b4', '#2a2418', 1.0]} />
      <directionalLight position={[-30, 18, -20]} intensity={3.2} color="#ffd9a2" />
      <pointLight position={[0, 4, 8]} intensity={14} color="#ffcf94" distance={40} decay={2} />

      <Terrain
        size={440}
        segments={120}
        heightAt={heightAt}
        colors={{ low: '#8f7a55', mid: '#6a6b3c', high: '#8d8255', rock: '#6b6055' }}
      />
      <Trees count={90} spread={190} heightAt={heightAt} waterLevel={-4} scale={1.05} canopy="#55693a" trunk="#4c3a28" seed={17} />
      <Trees count={40} spread={130} heightAt={heightAt} waterLevel={-4} scale={0.7} canopy="#6a7a40" trunk="#57412c" seed={44} />

      {/* Two human figures, abstract and dignified, facing the horizon */}
      <group
        ref={pair}
        position={[-1.2, pairHeight, -6]}
        onPointerOver={(event) => {
          event.stopPropagation()
          setCursor('hover', 'Inspect the human person', 'scene')
        }}
        onPointerOut={() => resetCursor('scene')}
        onClick={(event) => {
          event.stopPropagation()
          inspect(HUMAN)
          creationAudio.cue('reveal')
        }}
      >
        <Figure x={-0.7} height={2.3} robe="#e0cbaa" />
        <Figure x={0.72} height={2.12} robe="#cdb798" />
        <pointLight position={[0, 2.4, 2]} intensity={2.2} color="#ffe2b0" distance={7} decay={2} />
      </group>

      <Animals heightAt={heightAt} />
      <Birds count={20} radius={40} height={20} color="#2d2a1f" size={0.75} center={[-4, 0, -26]} />
      <Clouds count={20} spread={230} height={38} scale={2.2} color="#f0e3cc" opacity={0.42} speed={0.35} />


      <Shafts shafts={SHAFTS} color="#ffe6b6" reduced={reduced} />
      <Motes count={200} spread={50} height={20} size={0.08} color="#ffeeca" opacity={0.5} react={0.5} />
      <Glow position={[-36, 10, -100]} scale={120} color="#ffdca6" opacity={0.5} mid="rgba(255,220,170,0.3)" />
    </>
  )
}

function Figure({ x, height, robe }: { x: number; height: number; robe: string }) {
  const scale = height / 2.1
  return (
    <group position={[x, 0, 0]} scale={scale}>
      <mesh position={[0, 0.62, 0]}>
        <coneGeometry args={[0.36, 1.24, 12]} />
        <meshStandardMaterial color={robe} roughness={0.95} />
      </mesh>
      <mesh position={[0, 1.28, 0]}>
        <capsuleGeometry args={[0.19, 0.32, 4, 10]} />
        <meshStandardMaterial color={robe} roughness={0.95} />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <sphereGeometry args={[0.15, 16, 12]} />
        <meshStandardMaterial color="#c8a98a" roughness={0.9} />
      </mesh>
    </group>
  )
}

/** A few grazing creatures, far enough to read as silhouettes. */
function Animals({ heightAt }: { heightAt: (x: number, z: number) => number }) {
  const group = useRef<THREE.Group>(null)
  const spots = useMemo(
    () => [
      { x: -12, z: -22, rot: 0.6, s: 1.2 },
      { x: -16, z: -17, rot: 1.1, s: 0.95 },
      { x: 10, z: -24, rot: -0.5, s: 1.05 },
      { x: 15, z: -18, rot: -1.2, s: 0.85 },
    ],
    [],
  )

  useFrame((state) => {
    if (!group.current) return
    group.current.children.forEach((child, index) => {
      child.position.y = heightAt(child.position.x, child.position.z) + Math.sin(state.clock.elapsedTime * 0.4 + index) * 0.02
      child.rotation.z = Math.sin(state.clock.elapsedTime * 0.3 + index) * 0.02
    })
  })

  return (
    <group ref={group}>
      {spots.map((spot, index) => (
        <group key={index} position={[spot.x, heightAt(spot.x, spot.z), spot.z]} rotation={[0, spot.rot, 0]} scale={spot.s}>
          <mesh position={[0, 1.05, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1.6, 1]}>
            <capsuleGeometry args={[0.32, 0.85, 4, 8]} />
            <meshStandardMaterial color="#5c4a34" roughness={1} />
          </mesh>
          <mesh position={[0.95, 1.35, 0]}>
            <sphereGeometry args={[0.2, 10, 8]} />
            <meshStandardMaterial color="#5c4a34" roughness={1} />
          </mesh>
          {[-0.35, 0.35].map((dz) =>
            [-0.5, 0.5].map((dx) => (
              <mesh key={`${dz}-${dx}`} position={[dx, 0.4, dz]}>
                <cylinderGeometry args={[0.07, 0.06, 0.85, 5]} />
                <meshStandardMaterial color="#4a3b2a" roughness={1} />
              </mesh>
            )),
          )}
        </group>
      ))}
    </group>
  )
}
