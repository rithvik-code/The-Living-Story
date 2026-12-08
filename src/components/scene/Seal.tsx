import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { setCursor, resetCursor } from '../../lib/interaction/cursorStore'
import { openDiscovery } from '../../lib/interaction/discoveryStore'
import { audioBridge } from '../../lib/audio/audioBridge'

const REVEAL = {
  eyebrow: 'A seal in the threshold',
  verse: '“Ask, and it shall be given you: seek, and you shall find: knock, and it shall be opened to you.”',
  cite: 'Matthew 7:7 · Douay–Rheims',
  body: 'The threshold is not a wall. It is a door that remembers every hand that has ever knocked. Part One prepares the ground; the stories will follow.',
}

interface SealProps {
  reduced: boolean
}

/**
 * The first interactive relic. Hover changes the cursor and the object,
 * a click answers with light, sound and a small discovery.
 */
export function Seal({ reduced }: SealProps) {
  const group = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const hoveredOnce = useRef(false)

  useEffect(() => {
    if (!group.current) return
    const tween = gsap.to(group.current.scale, {
      x: hovered ? 1.1 : 1,
      y: hovered ? 1.1 : 1,
      z: hovered ? 1.1 : 1,
      duration: 0.7,
      ease: 'power3.out',
    })
    return () => {
      tween.kill()
    }
  }, [hovered])

  useFrame((_state, delta) => {
    if (reduced) return
    if (group.current) group.current.rotation.z += delta * (hovered ? 0.42 : 0.14)
  })

  const handleClick = (event: { stopPropagation: () => void }) => {
    event.stopPropagation()
    if (group.current) {
      gsap.fromTo(
        group.current.rotation,
        { z: group.current.rotation.z - 0.5 },
        { z: group.current.rotation.z, duration: 1.4, ease: 'elastic.out(1, 0.45)' },
      )
      gsap.fromTo(
        group.current.position,
        { y: -0.06 },
        { y: 0, duration: 1.1, ease: 'power3.out' },
      )
    }
    openDiscovery(REVEAL)
    audioBridge.get().play('discover')
  }

  return (
    <Float speed={reduced ? 0 : 1.1} rotationIntensity={0} floatIntensity={reduced ? 0 : 0.35} floatingRange={[-0.05, 0.08]}>
      <group position={[0, 0.16, 3.6]} scale={0.7}>
        <group
          ref={group}
          onPointerOver={(event) => {
            event.stopPropagation()
            setHovered(true)
            setCursor('hover', 'Touch the seal', 'scene')
            if (!hoveredOnce.current) {
              hoveredOnce.current = true
              audioBridge.get().play('hover')
            }
          }}
          onPointerOut={() => {
            setHovered(false)
            resetCursor('scene')
          }}
          onClick={handleClick}
        >
          {/* Invisible hit area: a thin torus is impossible to click */}
          <mesh>
            <circleGeometry args={[0.46, 32]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>

          <mesh>
            <torusGeometry args={[0.34, 0.018, 12, 64]} />
            <meshStandardMaterial
              color="#e3c98f"
              metalness={1}
              roughness={0.24}
              emissive="#b07b3a"
              emissiveIntensity={hovered ? 1.8 : 0.85}
            />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 4]}>
            <torusGeometry args={[0.24, 0.008, 8, 48]} />
            <meshStandardMaterial color="#c8a154" metalness={1} roughness={0.32} />
          </mesh>

          {/* A quiet cross at the centre of the seal */}
          <mesh>
            <boxGeometry args={[0.016, 0.2, 0.014]} />
            <meshStandardMaterial
              color="#fdfbf4"
              emissive="#e3c98f"
              emissiveIntensity={hovered ? 3.2 : 1.8}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.11, 0.014, 0.014]} />
            <meshStandardMaterial color="#fdfbf4" emissive="#e3c98f" emissiveIntensity={1.2} />
          </mesh>

          <pointLight color="#f0cf9a" intensity={hovered ? 2.4 : 1.1} distance={2.2} decay={2} />
        </group>
      </group>
    </Float>
  )
}
