import { useMemo } from 'react'
import * as THREE from 'three'

interface TerrainProps {
  size?: number
  segments?: number
  heightAt: (x: number, z: number) => number
  colors: { low: string; mid: string; high: string; rock: string }
  waterLevel?: number
  roughness?: number
}

/**
 * Vertex-coloured terrain. The height comes from a shared function so trees,
 * water and creatures all agree on where the ground is.
 */
export function Terrain({
  size = 160,
  segments = 110,
  heightAt,
  colors,
  waterLevel = 0,
  roughness = 0.96,
}: TerrainProps) {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(size, size, segments, segments)
    geo.rotateX(-Math.PI / 2)

    const position = geo.attributes.position as THREE.BufferAttribute
    const palette = {
      low: new THREE.Color(colors.low),
      mid: new THREE.Color(colors.mid),
      high: new THREE.Color(colors.high),
      rock: new THREE.Color(colors.rock),
    }
    const colourArray = new Float32Array(position.count * 3)
    const colour = new THREE.Color()

    for (let i = 0; i < position.count; i += 1) {
      const x = position.getX(i)
      const z = position.getZ(i)
      const y = heightAt(x, z)
      position.setY(i, y)

      const above = Math.max(0, y - waterLevel)
      const heightMix = THREE.MathUtils.clamp(above / 9, 0, 1)
      const slope = Math.abs(heightAt(x + 1.2, z) - y) + Math.abs(heightAt(x, z + 1.2) - y)

      if (y < waterLevel + 0.35) {
        colour.copy(palette.low)
      } else if (slope > 1.15) {
        colour.copy(palette.rock)
      } else if (heightMix < 0.55) {
        colour.copy(palette.mid).lerp(palette.low, 1 - heightMix / 0.55)
      } else {
        colour.copy(palette.high).lerp(palette.mid, Math.max(0, 1 - (heightMix - 0.55) / 0.45))
      }

      const tint = 0.92 + Math.random() * 0.16
      colourArray[i * 3] = colour.r * tint
      colourArray[i * 3 + 1] = colour.g * tint
      colourArray[i * 3 + 2] = colour.b * tint
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colourArray, 3))
    geo.computeVertexNormals()
    return geo
  }, [size, segments, heightAt, colors, waterLevel])

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial vertexColors roughness={roughness} metalness={0.02} />
    </mesh>
  )
}
