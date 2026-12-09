import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertex = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.x += sin(uv.y * 14.0 + uTime * 2.4) * 0.14;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const fragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform vec3 uFoam;
  varying vec2 vUv;

  void main() {
    float streaks = sin(vUv.y * 42.0 - uTime * 6.0 + sin(vUv.x * 12.0) * 0.8) * 0.5 + 0.5;
    float edge = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
    float top = smoothstep(0.0, 0.12, vUv.y);
    float alpha = edge * top * (0.34 + streaks * 0.32);
    vec3 col = mix(uColor, uFoam, streaks * 0.75);
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`

interface FallingWaterProps {
  position: [number, number, number]
  width: number
  height: number
  color?: string
  foam?: string
  rotation?: [number, number, number]
}

/** A sheet of falling water, cheaper than a particle system and reads well. */
export function FallingWater({
  position,
  width,
  height,
  color = '#9fd0c4',
  foam = '#f4f7ea',
  rotation = [0, 0, 0],
}: FallingWaterProps) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uFoam: { value: new THREE.Color(foam) },
    }),
    [color, foam],
  )

  useFrame((state) => {
    if (material.current) material.current.uniforms.uTime.value = state.clock.elapsedTime
  })

  return (
    <mesh position={position} rotation={rotation} frustumCulled={false}>
      <planeGeometry args={[width, height, 12, 24]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.NormalBlending}
      />
    </mesh>
  )
}
