import { useMemo } from 'react'
import * as THREE from 'three'
import { Glow } from '../../creation/shared/Glow'

/**
 * The ark of Genesis 6, built in the proportions the text gives
 * (300 × 50 × 30 cubits) and then enlarged in height for the interior.
 * This is an artistic reconstruction, not a verified design.
 */
export function Ark({
  position,
  scale = 1,
  lit = true,
}: {
  position: [number, number, number]
  scale?: number
  lit?: boolean
}) {
  const L = 66
  const W = 14
  const H = 12

  const wood = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#5e4831', roughness: 0.95, flatShading: true }),
    [],
  )
  const woodDark = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#4a3826', roughness: 1, flatShading: true }),
    [],
  )
  const woodLight = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#7a5f3f', roughness: 0.9, flatShading: true }),
    [],
  )
  const windowMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#ffd9a0',
        transparent: true,
        opacity: 0.85,
      }),
    [],
  )

  const planks = useMemo(() => {
    const list: Array<{ p: [number, number, number]; s: [number, number, number] }> = []
    for (let row = 0; row < 7; row += 1) {
      for (let side = -1; side <= 1; side += 2) {
        list.push({
          p: [side * (W / 2 - 0.1), 1.2 + row * 1.1, 0],
          s: [0.22, 0.12, L - 6],
        })
      }
    }
    return list
  }, [])

  return (
    <group position={position} scale={scale}>
      {/* hull, stepped so it reads as a ship and not a barn */}
      <mesh position={[0, H * 0.34, 0]} material={wood} castShadow>
        <boxGeometry args={[W, H * 0.68, L]} />
      </mesh>
      <mesh position={[0, H * 0.13, 0]} material={woodDark}>
        <boxGeometry args={[W * 1.05, H * 0.26, L * 0.97]} />
      </mesh>
      <mesh position={[0, H * 0.71, 0]} material={woodLight} castShadow>
        <boxGeometry args={[W * 0.92, H * 0.16, L * 0.96]} />
      </mesh>

      {/* rounded ends */}
      <mesh position={[0, H * 0.36, L / 2]} rotation={[0, 0, 0]} material={wood}>
        <cylinderGeometry args={[W / 2, W / 2, H * 0.68, 12, 1, false, 0, Math.PI]} />
      </mesh>
      <mesh position={[0, H * 0.36, -L / 2]} material={wood}>
        <cylinderGeometry args={[W / 2, W / 2, H * 0.68, 12, 1, false, Math.PI, Math.PI]} />
      </mesh>

      {/* plank lines */}
      {planks.map((plank, index) => (
        <mesh key={index} position={plank.p} material={woodDark}>
          <boxGeometry args={plank.s} />
        </mesh>
      ))}

      {/* deck house and roof */}
      <mesh position={[0, H * 0.87, 0]} material={woodLight} castShadow>
        <boxGeometry args={[W * 0.7, 3.4, L * 0.62]} />
      </mesh>
      <mesh position={[0, H * 0.87 + 2.4, 0]} rotation={[0, 0, 0]} material={woodDark}>
        <boxGeometry args={[W * 0.78, 0.6, L * 0.66]} />
      </mesh>
      <mesh position={[0, H * 0.87 + 3.4, 0]} material={woodLight}>
        <boxGeometry args={[W * 0.4, 1.6, L * 0.58]} />
      </mesh>

      {/* window band and the side door */}
      {[-1, 1].map((side) =>
        Array.from({ length: 8 }, (_, i) => (
          <mesh
            key={`${side}-${i}`}
            position={[side * (W * 0.46), H * 0.95, -L * 0.26 + i * (L * 0.074)]}
            material={windowMaterial}
          >
            <boxGeometry args={[0.12, 0.7, 1.4]} />
          </mesh>
        )),
      )}
      <mesh position={[W * 0.5 - 0.05, H * 0.45, -L * 0.18]} material={woodDark}>
        <boxGeometry args={[0.3, 3.6, 3.2]} />
      </mesh>

      {/* the door light */}
      {lit ? (
        <>
          <Glow position={[W * 0.52, H * 0.46, -L * 0.18]} scale={7} color="#ffd8a0" opacity={0.5} />
          <pointLight
            position={[W * 0.7, H * 0.5, -L * 0.18]}
            color="#ffcf92"
            intensity={18}
            distance={26}
            decay={2}
          />
        </>
      ) : null}
    </group>
  )
}
