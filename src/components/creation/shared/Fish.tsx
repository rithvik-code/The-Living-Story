import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface FishProps {
  count?: number
  center?: [number, number, number]
  radius?: number
  color?: string
  scale?: number
}

/**
 * A school of fish. Instanced simple bodies on curved paths, with a gentle
 * sway. One draw call, no skinning.
 */
export function Fish({
  count = 48,
  center = [0, -2, -6],
  radius = 12,
  color = '#c9d8cf',
  scale = 1,
}: FishProps) {
  const mesh = useRef<THREE.InstancedMesh>(null)

  const { geometry, material, seeds } = useMemo(() => {
    const geo = new THREE.CapsuleGeometry(0.12, 0.5, 3, 6)
    geo.rotateZ(Math.PI / 2)
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.45,
      metalness: 0.35,
      emissive: '#1a3230',
      emissiveIntensity: 0.4,
    })
    const list = Array.from({ length: count }, () => ({
      offset: Math.random() * Math.PI * 2,
      speed: 0.05 + Math.random() * 0.08,
      radius: radius * (0.5 + Math.random() * 0.7),
      height: (Math.random() - 0.5) * 5,
      scale: scale * (0.6 + Math.random() * 1.1),
      phase: Math.random() * Math.PI * 2,
    }))
    return { geometry: geo, material: mat, seeds: list }
  }, [count, radius, color, scale])

  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  useFrame((state) => {
    if (!mesh.current) return
    const matrix = new THREE.Matrix4()
    const quaternion = new THREE.Quaternion()
    const position = new THREE.Vector3()
    const scaleVector = new THREE.Vector3()
    const euler = new THREE.Euler()
    const time = state.clock.elapsedTime

    seeds.forEach((fish, index) => {
      const angle = fish.offset + time * fish.speed
      position.set(
        center[0] + Math.cos(angle) * fish.radius,
        center[1] + fish.height + Math.sin(time * 0.6 + fish.phase) * 0.5,
        center[2] + Math.sin(angle) * fish.radius,
      )
      euler.set(0, -angle + Math.PI / 2, Math.sin(time * 0.8 + fish.phase) * 0.15)
      quaternion.setFromEuler(euler)
      scaleVector.set(fish.scale, fish.scale, fish.scale)
      matrix.compose(position, quaternion, scaleVector)
      mesh.current!.setMatrixAt(index, matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return <instancedMesh ref={mesh} args={[geometry, material, seeds.length]} frustumCulled={false} />
}
