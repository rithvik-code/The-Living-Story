import { makeNoise, fbm } from '../../creation/shared/noise'

/** Deterministic ground for the whole garden. */
const noise = makeNoise(613)

export const WATER_LEVEL = -2.6
export const RIVER_Z = -18

export function riverZ(x: number): number {
  return RIVER_Z + Math.sin(x * 0.035) * 5 + Math.cos(x * 0.09) * 1.6
}

export function gardenHeight(x: number, z: number): number {
  const base = (fbm(noise, x * 0.014 + 4.1, z * 0.014 + 7.3, 4) - 0.5) * 13
  const d = Math.abs(z - riverZ(x))
  const channel = -6.8 * Math.exp(-(d * d) / 84)
  const bank = 1.1 * Math.exp(-((d - 14) ** 2) / 120)
  const clearing = Math.exp(-(x * x + (z + 22) ** 2) / 1100) * 0.9
  const ridge = Math.max(0, Math.abs(x) - 66) * 0.3 + Math.max(0, -z - 66) * 0.28
  const knollLife = 1.3 * Math.exp(-(((x + 8) ** 2 + (z + 30) ** 2) / 55))
  const knollKnow = 1.7 * Math.exp(-(((x - 9) ** 2 + (z + 34) ** 2) / 60))
  const cliff = 11 * Math.exp(-(((x + 36) ** 2 + (z + 62) ** 2) / 420))
  return base * 0.52 + channel * 0.55 + bank * 0.5 + clearing + ridge + knollLife + knollKnow + cliff - 0.9
}

export interface Mood {
  skyTop: string
  skyBottom: string
  fog: string
  fogDensity: number
  sun: string
  sunIntensity: number
  sunPosition: [number, number, number]
  hemiSky: string
  hemiGround: string
  hemiIntensity: number
  ground: { low: string; mid: string; high: string; rock: string }
  accent: string
  glowScale: number
}

const GREEN = { low: '#3f5731', mid: '#51663a', high: '#6d7a47', rock: '#6b6552' }

export const MOODS: Mood[] = [
  {
    skyTop: '#67795f',
    skyBottom: '#f6dfae',
    fog: '#d6cba4',
    fogDensity: 0.009,
    sun: '#ffe8bc',
    sunIntensity: 2.9,
    sunPosition: [58, 44, -52],
    hemiSky: '#ffeccb',
    hemiGround: '#3b472f',
    hemiIntensity: 1.45,
    ground: { low: '#445a33', mid: '#5a6c3c', high: '#7d8450', rock: '#6f6a56' },
    accent: '#ffe9b8',
    glowScale: 30,
  },
  {
    skyTop: '#5f7a63',
    skyBottom: '#f8e3b4',
    fog: '#cfd5a6',
    fogDensity: 0.009,
    sun: '#ffeec6',
    sunIntensity: 3.1,
    sunPosition: [40, 38, -60],
    hemiSky: '#f4ecc4',
    hemiGround: '#39472f',
    hemiIntensity: 1.45,
    ground: { low: '#3f5730', mid: '#556a38', high: '#7a8548', rock: '#6b6752' },
    accent: '#cdeee0',
    glowScale: 40,
  },
  {
    skyTop: '#5a745c',
    skyBottom: '#f7ddb0',
    fog: '#d2cfa2',
    fogDensity: 0.0095,
    sun: '#ffe6b6',
    sunIntensity: 2.8,
    sunPosition: [26, 34, -54],
    hemiSky: '#ffeac6',
    hemiGround: '#3d4a31',
    hemiIntensity: 1.5,
    ground: GREEN,
    accent: '#ffe4b5',
    glowScale: 36,
  },
  {
    skyTop: '#67705e',
    skyBottom: '#f6dcc4',
    fog: '#d6c8ac',
    fogDensity: 0.0095,
    sun: '#ffdfc2',
    sunIntensity: 2.7,
    sunPosition: [-24, 32, -52],
    hemiSky: '#ffe4d0',
    hemiGround: '#424733',
    hemiIntensity: 1.45,
    ground: { low: '#455a33', mid: '#5c6c3b', high: '#81864f', rock: '#6d6852' },
    accent: '#ffd9c2',
    glowScale: 34,
  },
  {
    skyTop: '#60785a',
    skyBottom: '#f2d79c',
    fog: '#ccc79a',
    fogDensity: 0.0095,
    sun: '#ffedc4',
    sunIntensity: 3,
    sunPosition: [10, 36, -60],
    hemiSky: '#ffefc9',
    hemiGround: '#3b472f',
    hemiIntensity: 1.4,
    ground: GREEN,
    accent: '#ffedc4',
    glowScale: 30,
  },
  {
    skyTop: '#3d4a45',
    skyBottom: '#c8b98a',
    fog: '#a8a284',
    fogDensity: 0.011,
    sun: '#e8d3a6',
    sunIntensity: 2.1,
    sunPosition: [-46, 22, -58],
    hemiSky: '#c9c6a4',
    hemiGround: '#2c3427',
    hemiIntensity: 0.95,
    ground: { low: '#3a4a2d', mid: '#4d5c36', high: '#6b7046', rock: '#5f5c49' },
    accent: '#d9d2a5',
    glowScale: 26,
  },
  {
    skyTop: '#2b3231',
    skyBottom: '#8b8368',
    fog: '#6f6f5b',
    fogDensity: 0.013,
    sun: '#b9b394',
    sunIntensity: 1.25,
    sunPosition: [46, 26, -62],
    hemiSky: '#9aa08a',
    hemiGround: '#222a20',
    hemiIntensity: 0.8,
    ground: { low: '#2e3a26', mid: '#3f4b2e', high: '#575c3a', rock: '#565243' },
    accent: '#b9ae8b',
    glowScale: 18,
  },
  {
    skyTop: '#1f2a35',
    skyBottom: '#66675a',
    fog: '#535850',
    fogDensity: 0.014,
    sun: '#9fb0b5',
    sunIntensity: 0.85,
    sunPosition: [-58, 30, -70],
    hemiSky: '#7f9098',
    hemiGround: '#1b241c',
    hemiIntensity: 0.7,
    ground: { low: '#28321f', mid: '#39452a', high: '#4d5338', rock: '#4b4a3e' },
    accent: '#cbbd94',
    glowScale: 14,
  },
  {
    skyTop: '#44565c',
    skyBottom: '#fbe4b6',
    fog: '#c0b394',
    fogDensity: 0.0105,
    sun: '#ffe9bc',
    sunIntensity: 2.6,
    sunPosition: [16, 26, -78],
    hemiSky: '#ffecc9',
    hemiGround: '#303b26',
    hemiIntensity: 1,
    ground: { low: '#3c4a2c', mid: '#51603a', high: '#727a45', rock: '#66614c' },
    accent: '#ffeec8',
    glowScale: 52,
  },
]
