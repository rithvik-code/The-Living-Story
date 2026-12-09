import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Rain as one instanced mesh of thin streaks. The drop positions live in a
 * typed array and are written to instance matrices each frame; the count is
 * kept modest so an integrated GPU stays smooth.
 */
export function Rain({
  count = 520,
  area = 220,
  height = 60,
  opacity = 0.5,
  color = '#cddbe0',
  speed = 26,
}: {
  count?: number
  area?: number
  height?: number
  opacity?: number
  color?: string
  speed?: number
}) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const drops = useMemo(() => {
    const list: Array<{ x: number; y: number; z: number; v: number; l: number }> = []
    for (let i = 0; i < count; i += 1) {
      list.push({
        x: (Math.random() - 0.5) * area,
        y: Math.random() * height,
        z: (Math.random() - 0.5) * area,
        v: 0.75 + Math.random() * 0.6,
        l: 0.7 + Math.random() * 1.3,
      })
    }
    return list
  }, [count, area, height])

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(0.035, 1)
    return geo
  }, [])

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    [color, opacity],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  useFrame((_state, delta) => {
    if (!mesh.current) return
    const step = Math.min(delta, 0.05)
    drops.forEach((drop, index) => {
      drop.y -= speed * drop.v * step
      if (drop.y < -4) {
        drop.y = height
        drop.x = (Math.random() - 0.5) * area
        drop.z = (Math.random() - 0.5) * area
      }
      dummy.position.set(drop.x, drop.y, drop.z)
      dummy.rotation.set(0.12, 0, 0)
      dummy.scale.set(1, drop.l, 1)
      dummy.updateMatrix()
      mesh.current!.setMatrixAt(index, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return <instancedMesh ref={mesh} args={[geometry, material, drops.length]} frustumCulled={false} />
}
