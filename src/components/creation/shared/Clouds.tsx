import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface CloudsProps {
  count?: number
  spread?: number
  height?: number
  scale?: number
  color?: string
  opacity?: number
  speed?: number
}

/**
 * Drifting cloud banks built from instanced low-poly lumps. With fog and
 * soft light they read as vapour, not as geometry.
 */
export function Clouds({
  count = 26,
  spread = 260,
  height = 54,
  scale = 0.9,
  color = '#eef2f2',
  opacity = 0.36,
  speed = 0.5,
}: CloudsProps) {
  const group = useRef<THREE.Group>(null)
  const mesh = useRef<THREE.InstancedMesh>(null)

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1, 1), [])
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 1,
        metalness: 0,
        emissive: new THREE.Color(color),
        emissiveIntensity: 0.45,
        transparent: true,
        opacity,
        depthWrite: false,
        flatShading: true,
        fog: true,
      }),
    [color, opacity],
  )

  const placements = useMemo(() => {
    const list: Array<{ x: number; y: number; z: number; sx: number; sy: number; sz: number }> = []
    for (let i = 0; i < count; i += 1) {
      const cluster = Math.floor(i / 4)
      list.push({
        x: (Math.random() - 0.5) * spread,
        y: height + (Math.random() - 0.5) * 7 + cluster * 0.4,
        z: (Math.random() - 0.5) * spread,
        sx: (5 + Math.random() * 9) * scale,
        sy: (1.6 + Math.random() * 2.6) * scale,
        sz: (4 + Math.random() * 7) * scale,
      })
    }
    return list
  }, [count, spread, height, scale])

  useEffect(() => {
    if (!mesh.current) return
    const matrix = new THREE.Matrix4()
    const quaternion = new THREE.Quaternion()
    const position = new THREE.Vector3()
    const scaleVector = new THREE.Vector3()
    placements.forEach((item, index) => {
      position.set(item.x, item.y, item.z)
      scaleVector.set(item.sx, item.sy, item.sz)
      matrix.compose(position, quaternion, scaleVector)
      mesh.current!.setMatrixAt(index, matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  }, [placements])

  useFrame((_state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.006 * speed
  })

  return (
    <group ref={group}>
      <instancedMesh ref={mesh} args={[geometry, material, placements.length]} frustumCulled={false} />
    </group>
  )
}
