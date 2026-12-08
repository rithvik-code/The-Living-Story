import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMoteTexture } from './textures'

interface MotesProps {
  count?: number
  spread?: number
  height?: number
  size?: number
  color?: string
  opacity?: number
  /** Cursor response strength, 0 disables. */
  react?: number
}

/**
 * Atmospheric motes. A single additive point cloud that leans subtly toward
 * the cursor, so the air feels alive under the hand.
 */
export function Motes({
  count = 320,
  spread = 40,
  height = 20,
  size = 0.09,
  color = '#ffe6bd',
  opacity = 0.55,
  react = 0.6,
}: MotesProps) {
  const points = useRef<THREE.Points>(null)
  const texture = useMoteTexture()

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * spread
      positions[i * 3 + 1] = (Math.random() - 0.2) * height
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [count, spread, height])

  useFrame((state, delta) => {
    if (!points.current) return
    points.current.rotation.y += delta * 0.01
    points.current.position.x = THREE.MathUtils.damp(
      points.current.position.x,
      state.pointer.x * react,
      2.2,
      delta,
    )
    points.current.position.y = THREE.MathUtils.damp(
      points.current.position.y,
      state.pointer.y * react * 0.6,
      2.2,
      delta,
    )
  })

  return (
    <points ref={points} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        map={texture ?? undefined}
        color={color}
        size={size}
        sizeAttenuation
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
