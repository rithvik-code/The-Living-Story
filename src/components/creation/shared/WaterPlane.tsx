import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uWave;
  varying vec3 vWorld;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float w = sin(pos.x * 0.18 + uTime * 0.55) * 0.42
            + sin(pos.y * 0.23 - uTime * 0.42) * 0.32
            + sin((pos.x + pos.y) * 0.09 + uTime * 0.3) * 0.5;
    pos.z += w * uWave;
    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const fragment = /* glsl */ `
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uSky;
  uniform float uOpacity;
  varying vec3 vWorld;
  varying vec2 vUv;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorld);
    float fresnel = pow(1.0 - max(viewDir.y, 0.0), 2.6);
    float bands = smoothstep(0.4, 0.9, sin(vWorld.x * 0.4 + vWorld.z * 0.25) * 0.5 + 0.5);
    vec3 col = mix(uDeep, uShallow, fresnel * 0.8 + bands * 0.12);
    col = mix(col, uSky, fresnel * 0.55);
    float edge = smoothstep(1.0, 0.86, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));
    gl_FragColor = vec4(col, uOpacity * edge);
    #include <colorspace_fragment>
  }
`

interface WaterPlaneProps {
  size?: number
  y?: number
  deep?: string
  shallow?: string
  sky?: string
  wave?: number
  opacity?: number
}

/** A large animated water surface with a soft fresnel sky mix. */
export function WaterPlane({
  size = 320,
  y = 0,
  deep = '#06202a',
  shallow = '#0f6a74',
  sky = '#a8d8dd',
  wave = 1,
  opacity = 0.96,
}: WaterPlaneProps) {
  const material = useRef<THREE.ShaderMaterial>(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uWave: { value: wave },
      uDeep: { value: new THREE.Color(deep) },
      uShallow: { value: new THREE.Color(shallow) },
      uSky: { value: new THREE.Color(sky) },
      uOpacity: { value: opacity },
    }),
    [wave, deep, shallow, sky, opacity],
  )

  useFrame((state) => {
    if (material.current) material.current.uniforms.uTime.value = state.clock.elapsedTime
  })

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}>
      <planeGeometry args={[size, size, 72, 72]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}
