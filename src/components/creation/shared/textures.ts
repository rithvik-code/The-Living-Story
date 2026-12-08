import { useMemo } from 'react'
import * as THREE from 'three'

/** A soft radial glow, generated at runtime. No image assets needed. */
export function useGlowTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(255,236,196,0.55)') {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 128
    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    gradient.addColorStop(0, inner)
    gradient.addColorStop(0.22, mid)
    gradient.addColorStop(0.55, 'rgba(255,220,150,0.12)')
    gradient.addColorStop(1, 'rgba(255,210,140,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 128, 128)

    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.needsUpdate = true
    return texture
  }, [inner, mid])
}

/** Fine particle sprite. */
export function useMoteTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 64
    canvas.height = 64
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    gradient.addColorStop(0, 'rgba(255,250,235,1)')
    gradient.addColorStop(0.4, 'rgba(255,238,200,0.5)')
    gradient.addColorStop(1, 'rgba(255,230,180,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 64, 64)
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }, [])
}
