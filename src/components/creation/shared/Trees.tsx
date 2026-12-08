import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { makeNoise } from './noise'

interface TreesProps {
  count?: number
  spread?: number
  heightAt: (x: number, z: number) => number
  waterLevel?: number
  scale?: number
  trunk?: string
  canopy?: string
  seed?: number
}

/**
 * Instanced low-poly trees. Two draw calls for a whole forest, with per-tree
 * colour and scale variation so the canopy does not read as a pattern.
 */
export function Trees({
  count = 140,
  spread = 110,
  heightAt,
  waterLevel = 0,
  scale = 1,
  trunk = '#4a3524',
  canopy = '#4f6b38',
  seed = 7,
}: TreesProps) {
  const trunks = useRef<THREE.InstancedMesh>(null)
  const crowns = useRef<THREE.InstancedMesh>(null)

  const geometry = useMemo(() => {
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.3, 2.2, 5)
    trunkGeo.translate(0, 1.1, 0)
    const crownGeo = new THREE.ConeGeometry(1.5, 4.6, 6)
    crownGeo.translate(0, 2.3, 0)
    return { trunkGeo, crownGeo }
  }, [])

  const materials = useMemo(
    () => ({
      trunk: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1 }),
      canopy: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.88, flatShading: true }),
    }),
    [],
  )

  const placements = useMemo(() => {
    const random = makeNoise(seed + 31)
    const list: Array<{ x: number; y: number; z: number; s: number; rot: number; tint: number }> = []
    let attempts = 0
    while (list.length < count && attempts < count * 24) {
      attempts += 1
      const x = (random(attempts * 0.37, 12.1) - 0.5) * spread
      const z = (random(3.3, attempts * 0.21) - 0.5) * spread
      const y = heightAt(x, z)
      if (y < waterLevel + 0.6) continue
      const s = scale * (0.55 + Math.random() * 0.9)
      list.push({
        x,
        y,
        z,
        s,
        rot: Math.random() * Math.PI * 2,
        tint: 0.78 + Math.random() * 0.4,
      })
    }
    return list
  }, [count, spread, heightAt, waterLevel, scale, seed])

  useEffect(() => {
    if (!trunks.current || !crowns.current) return
    const matrix = new THREE.Matrix4()
    const quaternion = new THREE.Quaternion()
    const position = new THREE.Vector3()
    const scaleVector = new THREE.Vector3()
    const base = new THREE.Color(canopy)
    const trunkColor = new THREE.Color(trunk)
    const tinted = new THREE.Color()

    placements.forEach((tree, index) => {
      quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), tree.rot)

      position.set(tree.x, tree.y, tree.z)
      scaleVector.set(tree.s, tree.s, tree.s)
      matrix.compose(position, quaternion, scaleVector)
      trunks.current!.setMatrixAt(index, matrix)
      trunks.current!.setColorAt(index, tinted.copy(trunkColor).multiplyScalar(tree.tint))

      position.set(tree.x, tree.y + 1.9 * tree.s, tree.z)
      scaleVector.set(tree.s * 1.05, tree.s * (0.9 + (tree.tint - 0.78) * 0.4), tree.s * 1.05)
      matrix.compose(position, quaternion, scaleVector)
      crowns.current!.setMatrixAt(index, matrix)
      crowns.current!.setColorAt(index, tinted.copy(base).multiplyScalar(tree.tint))
    })

    trunks.current.instanceMatrix.needsUpdate = true
    crowns.current.instanceMatrix.needsUpdate = true
    if (trunks.current.instanceColor) trunks.current.instanceColor.needsUpdate = true
    if (crowns.current.instanceColor) crowns.current.instanceColor.needsUpdate = true
  }, [placements, canopy, trunk])

  return (
    <group>
      <instancedMesh
        ref={trunks}
        args={[geometry.trunkGeo, materials.trunk, placements.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={crowns}
        args={[geometry.crownGeo, materials.canopy, placements.length]}
        frustumCulled={false}
      />
    </group>
  )
}
