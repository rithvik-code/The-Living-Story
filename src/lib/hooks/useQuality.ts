import { useSyncExternalStore } from 'react'
import { createStore } from '../store'

export type Quality = 'high' | 'balanced' | 'spare'

export interface QualityReading {
  quality: Quality
  dpr: [number, number]
  dust: number
  shadows: boolean
  shafts: boolean
  fogDensity: number
}

function readQuality(): QualityReading {
  if (typeof window === 'undefined') {
    return { quality: 'balanced', dpr: [1, 1.4], dust: 240, shadows: false, shafts: true, fogDensity: 0.055 }
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const cores = navigator.hardwareConcurrency ?? 4
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
  const narrow = window.innerWidth < 820
  const smallViewport = window.innerWidth * window.innerHeight < 900_000

  // Integrated graphics class machines (the i7-13620H target) get 'balanced'.
  let quality: Quality = 'high'
  if (reduced || narrow || smallViewport || memory <= 4) quality = 'spare'
  if (quality === 'high' && (coarse || cores <= 8)) quality = 'balanced'

  // A high-quality machine that returns 'spare' is still capped at a sane DPR.
  const dpr: [number, number] = quality === 'high' ? [1, 1.75] : quality === 'balanced' ? [1, 1.4] : [1, 1.15]

  return {
    quality,
    dpr,
    dust: quality === 'high' ? 520 : quality === 'balanced' ? 320 : 140,
    shadows: quality === 'high',
    shafts: quality !== 'spare',
    fogDensity: quality === 'spare' ? 0.062 : 0.052,
  }
}

export const qualityStore = createStore<QualityReading>(readQuality())

export function useQuality(): QualityReading {
  return useSyncExternalStore(qualityStore.subscribe, qualityStore.get, qualityStore.get)
}
