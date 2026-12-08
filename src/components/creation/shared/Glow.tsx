import * as THREE from 'three'
import { useGlowTexture } from './textures'

interface GlowProps {
  position: [number, number, number]
  scale: number
  color?: string
  opacity?: number
  inner?: string
  mid?: string
}

/** A camera-facing halo. Used for the sun, the moon and the first light. */
export function Glow({
  position,
  scale,
  color = '#ffe7bd',
  opacity = 0.9,
  inner = 'rgba(255,255,255,1)',
  mid = 'rgba(255,236,196,0.55)',
}: GlowProps) {
  const texture = useGlowTexture(inner, mid)

  return (
    <sprite position={position} scale={[scale, scale, 1]} frustumCulled={false}>
      <spriteMaterial
        map={texture ?? undefined}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        fog={false}
      />
    </sprite>
  )
}
