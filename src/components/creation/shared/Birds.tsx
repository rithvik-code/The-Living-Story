import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface BirdsProps {
  count?: number
  radius?: number
  height?: number
  color?: string
  size?: number
  center?: [number, number, number]
}

/**
 * A flock moving on long, slow arcs. Instanced chevrons — one draw call,
 * animated in place. Read as birds at distance, never as shapes up close.
 */
export function Birds({
  count = 26,
  radius = 34,
  height = 18,
  color = '#1d1a17',
  size = 0.55,
  center = [0, 0, 0],
}: BirdsProps) {
  const mesh = useRef<THREE.InstancedMesh>(null)

  const { geometry, material, seeds } = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const vertices = new Float32Array([
      0, 0, 0,
      1, 0.12, -0.45,
      1, 0, 0.35,
      0, 0, 0,
      -1, 0.12, -0.45,
      -1, 0, 0.35,
    ])
    geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
    geo.computeVertexNormals()
    const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    const list = Array.from({ length: count }, (_, index) => ({
      offset: Math.random() * Math.PI * 2,
      speed: 0.06 + Math.random() * 0.07,
      radius: radius * (0.55 + Math.random() * 0.7),
      height: height + Math.random() * 8 - index * 0.04,
      scale: size * (0.7 + Math.random() * 0.8),
      phase: Math.random() * Math.PI * 2,
    }))
    return { geometry: geo, material: mat, seeds: list }
  }, [count, radius, height, color, size])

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
    const scale = new THREE.Vector3()
    const time = state.clock.elapsedTime

    seeds.forEach((bird, index) => {
      const angle = bird.offset + time * bird.speed
      position.set(
        center[0] + Math.cos(angle) * bird.radius,
        center[1] + bird.height + Math.sin(time * 0.7 + bird.phase) * 0.9,
        center[2] + Math.sin(angle) * bird.radius,
      )
      quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -angle + Math.PI)
      scale.set(bird.scale, bird.scale, bird.scale)
      matrix.compose(position, quaternion, scale)
      mesh.current!.setMatrixAt(index, matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return <instancedMesh ref={mesh} args={[geometry, material, seeds.length]} frustumCulled={false} />
}
