import { useMemo } from 'react'
import { Billboard } from '@react-three/drei'
import * as THREE from 'three'

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragment = /* glsl */ `
  varying vec2 vUv;
  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    float d = distance(vUv, vec2(0.5));
    float core = smoothstep(0.5, 0.0, d);
    float glow = pow(core, 3.2);
    float halo = pow(core, 1.4) * 0.45;
    float alpha = (glow + halo) * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
    #include <colorspace_fragment>
  }
`

interface GlowProps {
  position: [number, number, number]
  scale: number
  color?: string
  opacity?: number
  inner?: string
  mid?: string
}

/**
 * A camera-facing halo, drawn as a shader plane. No texture, no sorting
 * surprises — one quad that always reads as light.
 */
export function Glow({ position, scale, color = '#ffe7bd', opacity = 0.9 }: GlowProps) {
  const uniforms = useMemo(
    () => ({ uColor: { value: new THREE.Color(color) }, uOpacity: { value: opacity } }),
    [color, opacity],
  )

  return (
    <Billboard position={position} follow>
      <mesh scale={[scale, scale, 1]} frustumCulled={false}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </Billboard>
  )
}
