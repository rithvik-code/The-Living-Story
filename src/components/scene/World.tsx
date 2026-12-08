import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import { CameraRig } from '../../lib/camera/CameraRig'
import { useQuality } from '../../lib/hooks/useQuality'
import { useReducedMotion } from '../../lib/hooks/useReducedMotion'
import { Lights } from './Lights'
import { Architecture } from './Architecture'
import { Dust } from './Dust'
import { LightShafts } from './LightShafts'
import { Seal } from './Seal'

/**
 * The living world. One fixed canvas behind the document; the camera is the
 * storyteller. Geometry is deliberately low-poly — the atmosphere does the work.
 */
export function World() {
  const { dpr, dust, shadows, shafts, fogDensity } = useQuality()
  const reduced = useReducedMotion()

  return (
    <Canvas
      dpr={dpr}
      gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}
      camera={{ position: [0, 1.5, 17.5], fov: 42, near: 0.1, far: 90 }}
      onCreated={(state) => {
        state.gl.setClearColor('#05050a', 1)
        state.gl.toneMappingExposure = 1.05
      }}
      performance={{ min: 0.5 }}
    >
      <fogExp2 attach="fog" args={['#08080d', fogDensity]} />

      <CameraRig reduced={reduced} />
      <Lights shadows={shadows && !reduced} />
      <Architecture shadows={shadows && !reduced} />
      <LightShafts reduced={reduced} />
      <Dust count={reduced ? 60 : dust} reduced={reduced} />
      <Seal reduced={reduced} />
      {shafts && <AdaptiveDpr pixelated={false} />}
    </Canvas>
  )
}
