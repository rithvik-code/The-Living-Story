import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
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
  uniform float uTime;
  uniform float uSeed;

  void main() {
    float edge = smoothstep(0.0, 0.45, vUv.x) * smoothstep(1.0, 0.55, vUv.x);
    float head = 1.0 - smoothstep(0.7, 1.0, vUv.y);
    float tail = smoothstep(0.0, 0.42, vUv.y) * 0.55 + 0.45;
    float shimmer = 0.84 + 0.16 * sin(uTime * 0.32 + uSeed * 3.1);
    gl_FragColor = vec4(uColor, edge * head * tail * uOpacity * shimmer);
    #include <colorspace_fragment>
  }
`

export interface ShaftConfig {
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  opacity: number
  seed?: number
}

interface ShaftsProps {
  shafts: ShaftConfig[]
  color?: string
  reduced?: boolean
}

/** Additive volumetric beams. Geometry-cheap, reads as light in air. */
export function Shafts({ shafts, color = '#ffe6b8', reduced = false }: ShaftsProps) {
  const materials = useRef<THREE.ShaderMaterial[]>([])

  const list = useMemo(
    () =>
      shafts.map((shaft) => ({
        ...shaft,
        uniforms: {
          uColor: { value: new THREE.Color(color) },
          uOpacity: { value: shaft.opacity },
          uTime: { value: 0 },
          uSeed: { value: shaft.seed ?? Math.random() },
        },
      })),
    [shafts, color],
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
      {list.map((shaft, index) => (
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
            vertexShader={vertex}
            fragmentShader={fragment}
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
