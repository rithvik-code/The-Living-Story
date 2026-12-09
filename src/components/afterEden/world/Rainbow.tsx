import { useMemo } from 'react'
import * as THREE from 'three'

/** The bow in the cloud: six bands of light, additive, fading at the horizon. */
export function Rainbow({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const bands = useMemo(
    () => [
      { color: '#ff7a6a', radius: 210, tube: 2.6 },
      { color: '#ffb36a', radius: 204, tube: 2.4 },
      { color: '#ffe98a', radius: 198.4, tube: 2.2 },
      { color: '#8fe39a', radius: 193.2, tube: 2.1 },
      { color: '#8ec9f0', radius: 188.2, tube: 2 },
      { color: '#b79cf0', radius: 183.4, tube: 1.9 },
    ],
    [],
  )

  return (
    <group position={position} scale={scale}>
      {bands.map((band) => (
        <mesh key={band.color} rotation={[0, 0, 0]}>
          <torusGeometry args={[band.radius, band.tube, 6, 90, Math.PI]} />
          <meshBasicMaterial
            color={band.color}
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}
