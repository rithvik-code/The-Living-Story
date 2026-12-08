import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface DustProps {
  count: number
  reduced: boolean
}

/**
 * Floating dust motes caught in the light. One draw call, slow group drift,
 * cheap enough for integrated graphics.
 */
export function Dust({ count, reduced }: DustProps) {
  const group = useRef<THREE.Group>(null)

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 26
      positions[i * 3 + 1] = Math.random() * 11 - 0.4
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22 + 1
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [count])

  useFrame((state, delta) => {
    if (!group.current || reduced) return
    group.current.rotation.y += delta * 0.012
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.12
  })

  return (
    <group ref={group}>
      <points geometry={geometry} frustumCulled={false}>
        <pointsMaterial
          color="#e8d7b6"
          size={0.032}
          sizeAttenuation
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
