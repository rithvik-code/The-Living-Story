import { forwardRef, useImperativeHandle, useMemo, useRef } from 'react'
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
  ref,
) {
  const points = useRef<THREE.Points>(null)
  const texture = useMoteTexture()
  useImperativeHandle(ref, () => points.current as THREE.Points, [])

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const u = Math.random() * Math.PI * 2
      const v = Math.random() * 0.92 + 0.02
      const r = radius * (0.65 + Math.random() * 0.35)
      const phi = Math.acos(1 - 2 * v) * 0.5
      positions[i * 3] = Math.cos(u) * Math.sin(phi) * r
      positions[i * 3 + 1] = Math.cos(phi) * r + 10
      positions[i * 3 + 2] = Math.sin(u) * Math.sin(phi) * r
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [count, radius])

  useFrame((state, delta) => {
    if (!points.current) return
    points.current.rotation.y += delta * rotate
    points.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.02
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
})
