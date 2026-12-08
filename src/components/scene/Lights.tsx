import { useMemo } from 'react'
import * as THREE from 'three'

interface LightsProps {
  shadows: boolean
}

/**
 * Warm key light raking from the east, cold ambient fill, bronze bounce
 * from the floor. The palette is the art direction, not a default rig.
 */
export function Lights({ shadows }: LightsProps) {
  const keyTarget = useMemo(() => new THREE.Object3D(), [])

  return (
    <>
      <hemisphereLight args={['#3a3650', '#140e08', 1.05]} />
      <ambientLight color="#4a3f46" intensity={0.75} />

      <directionalLight
        color="#ffd8a3"
        intensity={3.1}
        position={[6.5, 9.5, 4.5]}
        castShadow={shadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={30}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0012}
      >
        <primitive object={keyTarget} attach="target" position={[0, 2, 0]} />
      </directionalLight>

      {/* Rim from behind the colonnade — separates stone from obsidian. */}
      <directionalLight color="#8ea2d6" intensity={1.35} position={[-7, 6.5, -8]} />

      {/* Bronze bounce at the altar steps. */}
      <pointLight color="#c8863f" intensity={22} distance={16} decay={2} position={[0, 1.1, 3.2]} />

      {/* High sanctuary glow. */}
      <pointLight color="#f0cf9a" intensity={52} distance={26} decay={2} position={[0, 7.4, -1.5]} />
    </>
  )
}
