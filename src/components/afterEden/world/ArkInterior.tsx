import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Glow } from '../../creation/shared/Glow'
import { Instanced } from './common'

/**
 * The hold of the ark: three levels suggested by beams and a low ceiling,
 * lantern light, stalls and quiet animal shapes. An artistic reconstruction.
 */
export function ArkInterior() {
  const room = { width: 18, height: 8.5, length: 40 }

  const wood = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#4d3b29', roughness: 1, flatShading: true }),
    [],
  )
  const woodLight = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#6b5238', roughness: 0.95, flatShading: true }),
    [],
  )
  const hay = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#b39a5e', roughness: 1, flatShading: true }),
    [],
  )
  const dark = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#2f2820', roughness: 1, flatShading: true }),
    [],
  )

  const beams = useMemo(() => {
    const list: Array<{ p: [number, number, number]; s: [number, number, number] }> = []
    for (let i = 0; i < 11; i += 1) {
      const z = -room.length / 2 + 2 + i * 3.6
      list.push({ p: [0, room.height - 0.3, z], s: [room.width, 0.55, 0.55] })
      list.push({ p: [-room.width / 2 + 0.3, room.height / 2, z], s: [0.55, room.height, 0.55] })
      list.push({ p: [room.width / 2 - 0.3, room.height / 2, z], s: [0.55, room.height, 0.55] })
    }
    return list
  }, [])

  const stalls = useMemo(() => {
    const list: Array<{ p: [number, number, number]; s: [number, number, number]; rot: number }> = []
    for (let i = 0; i < 4; i += 1) {
      list.push({ p: [-6.2, 1.1, -12 + i * 7], s: [4.2, 0.25, 0.3], rot: 0 })
      list.push({ p: [6.2, 1.1, -12 + i * 7], s: [4.2, 0.25, 0.3], rot: 0 })
    }
    return list
  }, [])

  const animals = useMemo(
    () =>
      [
        { p: [-5.6, 0.9, -8] as [number, number, number], s: 1 },
        { p: [-5.2, 0.8, 2] as [number, number, number], s: 0.8 },
        { p: [5.6, 0.9, -4] as [number, number, number], s: 1.1 },
        { p: [5.2, 0.75, 8] as [number, number, number], s: 0.7 },
        { p: [-2, 0.55, 12] as [number, number, number], s: 0.55 },
      ],
    [],
  )

  const lantern = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    if (!lantern.current) return
    const t = state.clock.elapsedTime
    lantern.current.intensity = 16 + Math.sin(t * 2.1) * 1.6 + Math.sin(t * 7.3) * 0.7
  })

  return (
    <>
      <color attach="background" args={['#221d17']} />
      <fogExp2 attach="fog" args={['#2a231b', 0.022]} />

      <hemisphereLight args={['#d8b98a', '#1a1611', 0.6]} />
      <ambientLight intensity={0.22} color="#c9a878" />
      <pointLight ref={lantern} position={[0, 4.6, 2]} color="#ffc987" intensity={16} distance={24} decay={2} />
      <pointLight position={[0, 4.2, -14]} color="#ffc07a" intensity={9} distance={18} decay={2} />
      <pointLight position={[0, 4.2, 14]} color="#ffc07a" intensity={8} distance={16} decay={2} />

      {/* the room */}
      <mesh position={[0, -0.1, 0]} material={wood}>
        <boxGeometry args={[room.width, 0.3, room.length]} />
      </mesh>
      <mesh position={[0, room.height, 0]} rotation={[Math.PI / 2, 0, 0]} material={woodLight}>
        <planeGeometry args={[room.width, room.length]} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (room.width / 2), room.height / 2, 0]} material={wood}>
          <boxGeometry args={[0.4, room.height, room.length]} />
        </mesh>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[0, room.height / 2, side * (room.length / 2)]} material={wood}>
          <boxGeometry args={[room.width, room.height, 0.4]} />
        </mesh>
      ))}

      <Instanced
        geometry={useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])}
        material={woodLight}
        placements={beams}
      />
      <Instanced
        geometry={useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])}
        material={woodLight}
        placements={stalls}
      />

      {/* hay and feed */}
      {[
        [-7, 0.3, -16],
        [7, 0.3, -2],
        [-7.2, 0.3, 10],
        [7.2, 0.3, 14],
      ].map((p, index) => (
        <mesh key={index} position={p as [number, number, number]} material={hay}>
          <boxGeometry args={[2.4, 0.6, 3.2]} />
        </mesh>
      ))}

      {/* animal shapes in the low light */}
      {animals.map((animal, index) => (
        <group key={index} position={animal.p} rotation={[0, index % 2 === 0 ? 0.4 : -0.5, 0]} scale={animal.s}>
          <mesh position={[0, 0.5, 0]} rotation={[0, 0, Math.PI / 2]} material={dark}>
            <capsuleGeometry args={[0.34, 0.9, 4, 8]} />
          </mesh>
          <mesh position={[0.75, 0.85, 0]} material={dark}>
            <sphereGeometry args={[0.24, 8, 6]} />
          </mesh>
          {[-1, 1].map((side) =>
            [-1, 1].map((end) => (
              <mesh key={`${side}-${end}`} position={[end * 0.3, 0.28, side * 0.2]} material={dark}>
                <cylinderGeometry args={[0.07, 0.06, 0.55, 5]} />
              </mesh>
            )),
          )}
        </group>
      ))}

      {/* the window: a band of daylight high on the wall */}
      <mesh position={[0, room.height - 1.1, -room.length / 2 + 0.28]}>
        <planeGeometry args={[3.4, 0.9]} />
        <meshBasicMaterial color="#ffe0ae" transparent opacity={0.7} />
      </mesh>
      <Glow position={[0, room.height - 1.1, -room.length / 2 + 0.6]} scale={9} color="#ffd9a0" opacity={0.45} />

      {/* lanterns */}
      {[
        [0, 3.9, 6],
        [-4, 3.4, -8],
        [4, 3.4, -20],
      ].map((p, index) => (
        <group key={index} position={p as [number, number, number]}>
          <mesh>
            <sphereGeometry args={[0.22, 8, 6]} />
            <meshBasicMaterial color="#ffd9a0" />
          </mesh>
          <Glow position={[0, 0, 0]} scale={4} color="#ffcf92" opacity={0.6} />
        </group>
      ))}
    </>
  )
}
