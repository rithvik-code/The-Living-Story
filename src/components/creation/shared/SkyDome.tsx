import { forwardRef, useMemo } from 'react'
import * as THREE from 'three'

const vertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragment = /* glsl */ `
  varying vec3 vDir;
  uniform vec3 uTop;
  uniform vec3 uBottom;
  uniform vec3 uGlow;
  uniform vec3 uGlowDir;
  uniform float uGlowStrength;
  uniform float uOpacity;

  void main() {
    vec3 dir = normalize(vDir);
    float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 col = mix(uBottom, uTop, smoothstep(0.38, 1.0, h));
    float glow = pow(max(dot(dir, normalize(uGlowDir)), 0.0), 9.0) * uGlowStrength;
    float horizon = pow(1.0 - abs(dir.y), 6.0) * 0.35;
    col += uGlow * (glow + horizon * 0.25);
    gl_FragColor = vec4(col, uOpacity);
    #include <colorspace_fragment>
  }
`

interface SkyDomeProps {
  top: string
  bottom: string
  glow?: string
  glowDir?: [number, number, number]
  glowStrength?: number
  radius?: number
  opacity?: number
}

/** A gradient sky. Cheaper than an HDRI and easier to art-direct. */
export const SkyDome = forwardRef<THREE.Mesh, SkyDomeProps>(function SkyDome(
  {
    top,
    bottom,
    glow = '#fff0c0',
    glowDir = [0.3, 0.35, -1],
    glowStrength = 1.2,
    radius = 240,
    opacity = 1,
  },
  ref,
) {
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color(top) },
      uBottom: { value: new THREE.Color(bottom) },
      uGlow: { value: new THREE.Color(glow) },
      uGlowDir: { value: new THREE.Vector3(...glowDir) },
      uGlowStrength: { value: glowStrength },
      uOpacity: { value: opacity },
    }),
    [top, bottom, glow, glowDir, glowStrength, opacity],
  )

  return (
    <mesh ref={ref} scale={[radius, radius, radius]} frustumCulled={false}>
      <sphereGeometry args={[1, 32, 20]} />
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
        transparent={opacity < 1}
        fog={false}
      />
    </mesh>
  )
})
