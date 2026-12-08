import { forwardRef, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMoteTexture } from './textures'

interface StarfieldProps {
  count?: number
  radius?: number
  size?: number
  color?: string
  opacity?: number
  rotate?: number
}

/** A dome of stars. One draw call, additively blended. */
export const Starfield = forwardRef<THREE.Points, StarfieldProps>(function Starfield(
  { count = 900, radius = 160, size = 1.5, color = '#fdf6e6', opacity = 0.9, rotate = 0.004 },
  forwarded,
) {
  const local = useRef<THREE.Points>(null)
  const points = (forwarded as React.RefObject<THREE.Points>) ?? local
  const texture = useMoteTexture()

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const u = Math.random() * Math.PI * 2
      const v = Math.random() * 0.9 + 0.02
      const r = radius * (0.6 + Math.random() * 0.4)
      const phi = Math.acos(1 - 2 * v) * 0.5
      positions[i * 3] = Math.cos(u) * Math.sin(phi) * r
      positions[i * 3 + 1] = Math.cos(phi) * r + 12
      positions[i * 3 + 2] = Math.sin(u) * Math.sin(phi) * r
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [count, radius])

  useFrame((state, delta) => {
    const target = (points as React.RefObject<THREE.Points>).current
    if (target) {
      target.rotation.y += delta * rotate
      target.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.02
    }
  })

  return (
    <points
      ref={(node) => {
        local.current = node
        if (typeof forwarded === 'function') forwarded(node)
        else if (forwarded) (forwarded as React.MutableRefObject<THREE.Points | null>).current = node
      }}
      geometry={geometry}
      frustumCulled={false}
    >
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
