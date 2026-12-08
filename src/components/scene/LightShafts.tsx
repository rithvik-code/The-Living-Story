import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uSeed;

  void main() {
    // Soft edges left and right, brightest near the source, long fading tail.
    float edge = smoothstep(0.0, 0.42, vUv.x) * smoothstep(1.0, 0.58, vUv.x);
    float head = 1.0 - smoothstep(0.72, 1.0, vUv.y);
    float tail = smoothstep(0.0, 0.4, vUv.y) * 0.55 + 0.45;
    float shimmer = 0.86 + 0.14 * sin(uTime * 0.35 + uSeed * 2.1);
    float alpha = edge * head * tail * uOpacity * shimmer;
    gl_FragColor = vec4(uColor, alpha);
    #include <colorspace_fragment>
  }
`

interface Shaft {
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  opacity: number
  seed: number
}

const SHAFTS: Shaft[] = [
  { position: [-4.4, 6.4, -1.2], rotation: [0, 0.15, -0.22], scale: [3.1, 15, 1], opacity: 0.26, seed: 0.2 },
  { position: [-1.2, 6.9, -3.4], rotation: [0, -0.1, -0.16], scale: [2.2, 16, 1], opacity: 0.2, seed: 0.7 },
  { position: [3.6, 6.6, 0.4], rotation: [0, -0.2, 0.14], scale: [2.6, 15.5, 1], opacity: 0.18, seed: 0.42 },
  { position: [5.8, 6.2, -4.2], rotation: [0, 0.28, 0.2], scale: [1.8, 14, 1], opacity: 0.12, seed: 0.9 },
]

/**
 * Volumetric light shafts, drawn as additive gradient planes. Much cheaper
 * than raymarched volumetrics and reads the same at this framing.
 */
export function LightShafts({ reduced }: { reduced: boolean }) {
  const materials = useRef<THREE.ShaderMaterial[]>([])

  const shafts = useMemo(
    () =>
      SHAFTS.map((shaft) => ({
        ...shaft,
        uniforms: {
          uColor: { value: new THREE.Color('#f3d9a4') },
          uOpacity: { value: shaft.opacity },
          uTime: { value: 0 },
          uSeed: { value: shaft.seed },
        },
      })),
    [],
  )

  useFrame((state) => {
    if (reduced) return
    const time = state.clock.elapsedTime
    materials.current.forEach((material) => {
      if (material) material.uniforms.uTime.value = time
    })
  })

  return (
    <group>
      {shafts.map((shaft, index) => (
        <mesh
          key={index}
          position={shaft.position}
          rotation={shaft.rotation}
          scale={shaft.scale}
          frustumCulled={false}
        >
          <planeGeometry args={[1, 1]} />
          <shaderMaterial
            ref={(material) => {
              if (material) materials.current[index] = material
            }}
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
            uniforms={shaft.uniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}
