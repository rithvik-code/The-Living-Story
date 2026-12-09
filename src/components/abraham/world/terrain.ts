import { makeNoise, fbm } from '../../creation/shared/noise'

/**
 * Deterministic ground and light for the eight worlds of Genesis 12–25.
 * Heights are composed for the camera; they are not survey data.
 */

export interface WorldMood {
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

interface MoodOptions {
  fogDensity?: number
  sun?: string
  sunIntensity?: number
  sunPosition?: [number, number, number]
  hemiSky?: string
  hemiGround?: string
  hemiIntensity?: number
  glowScale?: number
}

/** A compact mood builder: four colours in, a full light rig out. */
function mood(
  skyTop: string,
  skyBottom: string,
  fog: string,
  ground: { low: string; mid: string; high: string; rock: string },
  accent: string,
  options: MoodOptions = {},
): WorldMood {
  return {
    skyTop,
    skyBottom,
    fog,
    fogDensity: options.fogDensity ?? 0.0072,
    sun: options.sun ?? '#ffe6b4',
    sunIntensity: options.sunIntensity ?? 2.6,
    sunPosition: options.sunPosition ?? [-58, 40, -74],
    hemiSky: options.hemiSky ?? '#ffe9c4',
    hemiGround: options.hemiGround ?? '#4a4430',
    hemiIntensity: options.hemiIntensity ?? 1.25,
    ground,
    accent,
    glowScale: options.glowScale ?? 40,
  }
}

/* ---------------- Mesopotamia: a river plain and a town ---------------- */

const mesopotamiaNoise = makeNoise(2203)

export function mesopotamiaHeight(x: number, z: number): number {
  const base = (fbm(mesopotamiaNoise, x * 0.011 + 1.3, z * 0.011 + 4.7, 4) - 0.5) * 7
  const river = -2.4 * Math.exp(-((x - 46) ** 2) / 300)
  const tell = 3.2 * Math.exp(-(((x + 6) ** 2 + (z + 26) ** 2) / 900))
  const ridge = Math.max(0, Math.abs(x) - 130) * 0.14 + Math.max(0, -z - 150) * 0.2
  return base * 0.5 + river + tell + ridge - 0.5
}

export const MESOPOTAMIA_LEVEL = -2.6

export const MESOPOTAMIA_MOODS: WorldMood[] = [
  mood('#0b1220', '#2b3446', '#1b2230', { low: '#2f2c22', mid: '#3a3527', high: '#4a4433', rock: '#3d3a30' }, '#ffe6b4', {
    fogDensity: 0.009,
    sun: '#c9d4e8',
    sunIntensity: 0.55,
    sunPosition: [-40, 52, -90],
    hemiSky: '#5a6a86',
    hemiGround: '#1a1a18',
    hemiIntensity: 0.7,
    glowScale: 26,
  }),
  mood('#101a2a', '#3d4356', '#232a38', { low: '#33301f', mid: '#3d3829', high: '#4d4634', rock: '#403c30' }, '#ffe8bc', {
    fogDensity: 0.0086,
    sun: '#d8dcea',
    sunIntensity: 0.8,
    sunPosition: [46, 48, -86],
    hemiSky: '#6a7890',
    hemiGround: '#1e1e1a',
    hemiIntensity: 0.8,
    glowScale: 30,
  }),
  mood('#6a6a58', '#e8cfa2', '#c3b18c', { low: '#7d6f4c', mid: '#8a7a55', high: '#9c8a60', rock: '#8a7d60' }, '#ffe2ac', {
    fogDensity: 0.0074,
    sunPosition: [-62, 38, -70],
  }),
  mood('#4a4a52', '#d8b98c', '#a08e72', { low: '#5f5439', mid: '#6e6042', high: '#7f7049', rock: '#6e6450' }, '#ffe3b0', {
    fogDensity: 0.0082,
    sunIntensity: 2.2,
    sunPosition: [54, 30, -78],
  }),
  mood('#7a6a52', '#f0d6a4', '#cbb58c', { low: '#7d6a48', mid: '#8a7550', high: '#9b855a', rock: '#877a5c' }, '#ffe6b2', {
    fogDensity: 0.007,
    sunPosition: [-48, 34, -72],
  }),
]

/* ---------------- Canaan: hills, paths and altars ---------------- */

const canaanNoise = makeNoise(2411)

export function canaanHeight(x: number, z: number): number {
  const base = (fbm(canaanNoise, x * 0.014 + 5.1, z * 0.014 + 2.2, 4) - 0.5) * 16
  const valley = -3.4 * Math.exp(-((x - 8) ** 2) / 700)
  const hill = 7 * Math.exp(-(((x + 62) ** 2 + (z + 40) ** 2) / 5200))
  const ridge = Math.max(0, Math.abs(x) - 120) * 0.22 + Math.max(0, -z - 140) * 0.24
  return base * 0.55 + valley + hill + ridge - 0.8
}

export const CANAAN_LEVEL = -3.4

export const CANAAN_MOODS: WorldMood[] = [
  mood('#5c6a6a', '#efd6a6', '#c2b48f', { low: '#5f5c3c', mid: '#6f6a45', high: '#847a50', rock: '#736b52' }, '#ffe4b0', {
    sunPosition: [-60, 42, -66],
  }),
  mood('#5a6a72', '#f2d8a8', '#c6b590', { low: '#5e5c3b', mid: '#6d6844', high: '#827a4f', rock: '#726a51' }, '#ffe6b4', {
    sunPosition: [58, 40, -70],
  }),
  mood('#4f6470', '#f6dcaa', '#c9b78f', { low: '#5b5a3a', mid: '#6a6743', high: '#807a4e', rock: '#706a52' }, '#ffe8b8', {
    sunPosition: [-40, 46, -80],
    glowScale: 52,
  }),
  mood('#6b6a52', '#e6c894', '#bfae86', { low: '#6a5f3c', mid: '#7d7048', high: '#8d7f52', rock: '#776c4e' }, '#ffdda4', {
    sunPosition: [50, 34, -74],
  }),
  mood('#5f6a5c', '#e8cd9c', '#b9ac86', { low: '#635a3a', mid: '#746a44', high: '#857a4e', rock: '#726a4e' }, '#ffe0aa', {
    sunPosition: [-52, 32, -70],
  }),
  mood('#4f6068', '#f2d6a4', '#c2b28c', { low: '#5c5738', mid: '#6b6442', high: '#7e754b', rock: '#6f684e' }, '#ffe6b4', {
    sunPosition: [44, 44, -84],
    glowScale: 48,
  }),
  mood('#4f6068', '#f0d4a2', '#c0ae88', { low: '#5c5738', mid: '#6b6442', high: '#7e754b', rock: '#6f684e' }, '#ffe6b4', {
    sunPosition: [-46, 30, -78],
  }),
  mood('#3f4d58', '#f6dfb2', '#c2b090', { low: '#5a5436', mid: '#6b6042', high: '#7f7350', rock: '#6d654c' }, '#fff0c8', {
    fogDensity: 0.0066,
    sunIntensity: 2.9,
    sunPosition: [20, 26, -110],
    glowScale: 60,
  }),
]

/* ---------------- Egypt: the Nile and its fields ---------------- */

const egyptNoise = makeNoise(2609)

export function egyptHeight(x: number, z: number): number {
  const base = (fbm(egyptNoise, x * 0.01 + 7.4, z * 0.01 + 1.9, 3) - 0.5) * 4
  const nile = -3.6 * Math.exp(-((x + 30) ** 2) / 900)
  const bank = 1.2 * Math.exp(-((x + 14) ** 2) / 260)
  const dune = 4 * Math.exp(-(((x - 80) ** 2 + (z + 30) ** 2) / 6000))
  return base * 0.4 + nile + bank + dune - 0.4
}

export const EGYPT_LEVEL = -3.6

export const EGYPT_MOODS: WorldMood[] = [
  mood('#8a7a5e', '#e8c894', '#c9ae80', { low: '#8f7c52', mid: '#a08a5e', high: '#b09a68', rock: '#9a8862' }, '#ffe0a8', {
    fogDensity: 0.0078,
    sunPosition: [-66, 36, -70],
  }),
  mood('#7d8a86', '#f0d6a2', '#c9b98f', { low: '#8a7a4e', mid: '#9a8a58', high: '#ab9a64', rock: '#94845c' }, '#ffe2a8', {
    fogDensity: 0.0072,
    sunPosition: [60, 40, -76],
  }),
]

/* ---------------- Wilderness: dunes and a spring ---------------- */

const wildernessNoise = makeNoise(2801)

export function wildernessHeight(x: number, z: number): number {
  const base = (fbm(wildernessNoise, x * 0.012 + 3.6, z * 0.012 + 6.1, 4) - 0.5) * 9
  const dune = 2.6 * Math.sin(x * 0.045 + z * 0.02) * Math.exp(-((x * x + z * z) / 30000))
  const hollow = -1.8 * Math.exp(-(((x - 4) ** 2 + (z + 18) ** 2) / 500))
  const ridge = Math.max(0, Math.abs(x) - 120) * 0.18 + Math.max(0, -z - 140) * 0.2
  return base * 0.45 + dune + hollow + ridge - 0.6
}

export const WILDERNESS_LEVEL = -99

export const WILDERNESS_MOODS: WorldMood[] = [
  mood('#8a7a5e', '#e6c690', '#c2a878', { low: '#9c8256', mid: '#b09464', high: '#bfa470', rock: '#a68e62' }, '#ffe0a4', {
    fogDensity: 0.0068,
    sunPosition: [-70, 44, -64],
    glowScale: 48,
  }),
  mood('#7a6c54', '#e2c28e', '#bda578', { low: '#94794f', mid: '#a98e60', high: '#b89e6c', rock: '#9f875c' }, '#ffdda0', {
    fogDensity: 0.007,
    sunPosition: [64, 38, -70],
  }),
  mood('#8a7a5c', '#e8c894', '#c4a97a', { low: '#9a8054', mid: '#b09464', high: '#bfa470', rock: '#a48c60' }, '#ffe2a6', {
    fogDensity: 0.0074,
    sunPosition: [-56, 30, -74],
  }),
]

/* ---------------- Mamre: oaks, a tent and a wide valley ---------------- */

const mamreNoise = makeNoise(3001)

export function mamreHeight(x: number, z: number): number {
  const base = (fbm(mamreNoise, x * 0.013 + 2.8, z * 0.013 + 5.5, 4) - 0.5) * 8
  const vale = -1.6 * Math.exp(-((x * x) / 1400))
  const knoll = 2.4 * Math.exp(-(((x + 26) ** 2 + (z + 34) ** 2) / 1600))
  const ridge = Math.max(0, Math.abs(x) - 120) * 0.2 + Math.max(0, -z - 140) * 0.22
  return base * 0.5 + vale + knoll + ridge - 0.6
}

export const MAMRE_LEVEL = -99

export const MAMRE_MOODS: WorldMood[] = [
  mood('#4a5a5c', '#f0d4a2', '#c0ad88', { low: '#5c5a3a', mid: '#6a6442', high: '#7d744a', rock: '#6f684e' }, '#ffe6b4', {
    sunPosition: [-58, 42, -68],
  }),
  mood('#4d5c5c', '#ecd0a0', '#bcaa86', { low: '#5a5838', mid: '#676140', high: '#7a7148', rock: '#6d664c' }, '#ffe2ae', {
    sunPosition: [46, 42, 46],
    hemiIntensity: 1.45,
  }),
  mood('#5f6a58', '#f4d8a4', '#c6b28a', { low: '#5f5c3a', mid: '#6f6844', high: '#827a4e', rock: '#726a4e' }, '#ffe8b8', {
    sunPosition: [34, 46, 52],
    hemiIntensity: 1.5,
    glowScale: 48,
  }),
  mood('#5c6a5c', '#f2d6a2', '#c3b088', { low: '#5d5a39', mid: '#6c6542', high: '#7f764b', rock: '#716a4e' }, '#ffe6b2', {
    sunPosition: [40, 42, 40],
    hemiIntensity: 1.45,
  }),
  mood('#3d4652', '#c9a87c', '#8a7d66', { low: '#4f4a32', mid: '#5c5438', high: '#6b6242', rock: '#5f5844' }, '#ffdca6', {
    fogDensity: 0.0084,
    sunIntensity: 1.8,
    sunPosition: [-62, 26, -80],
  }),
  mood('#2a2320', '#8a5a3a', '#5a4436', { low: '#3d3326', mid: '#4a3c2c', high: '#574634', rock: '#4e4232' }, '#ffb070', {
    fogDensity: 0.0096,
    sun: '#e8a878',
    sunIntensity: 1.4,
    sunPosition: [66, 20, -84],
    hemiSky: '#a87a58',
    hemiGround: '#241c16',
    hemiIntensity: 0.9,
    glowScale: 34,
  }),
  mood('#5a6a62', '#f6dcaa', '#c9b58c', { low: '#5e5a3a', mid: '#6f6744', high: '#82794e', rock: '#726a4e' }, '#ffe8b8', {
    fogDensity: 0.0068,
    sunIntensity: 2.9,
    sunPosition: [22, 28, -104],
    glowScale: 56,
  }),
  mood('#3f4a52', '#c9ad84', '#8d8068', { low: '#4f4a32', mid: '#5c5438', high: '#6b6242', rock: '#5f5844' }, '#ffdca6', {
    fogDensity: 0.0086,
    sunIntensity: 1.9,
    sunPosition: [-54, 28, -78],
  }),
]

/* ---------------- Salem: a low hill and a quiet city ---------------- */

const salemNoise = makeNoise(3203)

export function salemHeight(x: number, z: number): number {
  const base = (fbm(salemNoise, x * 0.012 + 4.4, z * 0.012 + 1.2, 3) - 0.5) * 6
  const hill = 3.4 * Math.exp(-(((x + 4) ** 2 + (z + 30) ** 2) / 1500))
  const ridge = Math.max(0, Math.abs(x) - 110) * 0.18 + Math.max(0, -z - 130) * 0.2
  return base * 0.45 + hill + ridge - 0.5
}

export const SALEM_LEVEL = -99

export const SALEM_MOODS: WorldMood[] = [
  mood('#2b3346', '#c9a878', '#6f6a58', { low: '#3f3c2c', mid: '#4e4a36', high: '#5d5840', rock: '#524d3c' }, '#ffe0a8', {
    fogDensity: 0.0088,
    sun: '#ffd9a2',
    sunIntensity: 1.5,
    sunPosition: [-64, 22, -76],
    hemiSky: '#b9a888',
    hemiGround: '#241f18',
    hemiIntensity: 0.95,
    glowScale: 30,
  }),
  mood('#232b3c', '#b99a70', '#5f5a4a', { low: '#38352a', mid: '#46422f', high: '#544f39', rock: '#4a4636' }, '#ffe4b0', {
    fogDensity: 0.0092,
    sun: '#f0cf9c',
    sunIntensity: 1.2,
    sunPosition: [58, 18, -80],
    hemiSky: '#a89a80',
    hemiGround: '#1e1a15',
    hemiIntensity: 0.85,
    glowScale: 26,
  }),
]

/* ---------------- Stars: a flat place under an enormous sky ---------------- */

const starsNoise = makeNoise(3407)

export function starsHeight(x: number, z: number): number {
  const base = (fbm(starsNoise, x * 0.009 + 6.6, z * 0.009 + 3.3, 3) - 0.5) * 5
  const knoll = 1.4 * Math.exp(-((x * x + (z + 20) ** 2) / 2600))
  const ridge = Math.max(0, Math.abs(x) - 110) * 0.16 + Math.max(0, -z - 130) * 0.18
  return base * 0.4 + knoll + ridge - 0.5
}

export const STARS_LEVEL = -99

export const STARS_MOODS: WorldMood[] = [
  mood('#050a18', '#1b2438', '#0d1320', { low: '#1c1a14', mid: '#241f18', high: '#2c261c', rock: '#26221a' }, '#ffeec8', {
    fogDensity: 0.0062,
    sun: '#c9d6f0',
    sunIntensity: 0.4,
    sunPosition: [-30, 60, -90],
    hemiSky: '#3a4a6a',
    hemiGround: '#12100c',
    hemiIntensity: 0.55,
    glowScale: 22,
  }),
  mood('#0a0f1c', '#3a2f28', '#1c1a18', { low: '#241f18', mid: '#2a241c', high: '#332b20', rock: '#2b251c' }, '#ffd9a0', {
    fogDensity: 0.0074,
    sun: '#e8b98a',
    sunIntensity: 0.9,
    sunPosition: [40, 22, -80],
    hemiSky: '#5a4a44',
    hemiGround: '#16120e',
    hemiIntensity: 0.7,
    glowScale: 30,
  }),
]

/* ---------------- Moriah: a mountain road ---------------- */

const moriahNoise = makeNoise(3607)

export function moriahHeight(x: number, z: number): number {
  const base = (fbm(moriahNoise, x * 0.016 + 2.1, z * 0.016 + 7.7, 4) - 0.5) * 20
  const road = -1.2 * Math.exp(-((x - 6) ** 2) / 90)
  const summit = 12 * Math.exp(-(((x + 10) ** 2 + (z + 62) ** 2) / 2600))
  const ridge = Math.max(0, Math.abs(x) - 90) * 0.34 + Math.max(0, -z - 110) * 0.3
  return base * 0.5 + road + summit + ridge - 1.2
}

export const MORIAH_LEVEL = -99

export const MORIAH_MOODS: WorldMood[] = [
  mood('#4a5560', '#d8bc90', '#a3937a', { low: '#5a5138', mid: '#6a5f45', high: '#7a6d4e', rock: '#6b6250' }, '#ffe2ae', {
    fogDensity: 0.008,
    sunPosition: [-64, 36, -72],
  }),
  mood('#3c4652', '#c9a878', '#8a7c64', { low: '#4c4632', mid: '#5c5238', high: '#6b6042', rock: '#5e5744' }, '#ffe0a8', {
    fogDensity: 0.0086,
    sunIntensity: 1.9,
    sunPosition: [54, 26, -78],
  }),
  mood('#4a5a66', '#f4dcaa', '#c0ae88', { low: '#585336', mid: '#6a6242', high: '#7d744a', rock: '#6d664c' }, '#ffe8b8', {
    fogDensity: 0.0068,
    sunIntensity: 2.9,
    sunPosition: [24, 30, -108],
    glowScale: 58,
  }),
]

export const WORLD_MOODS = {
  mesopotamia: MESOPOTAMIA_MOODS,
  canaan: CANAAN_MOODS,
  egypt: EGYPT_MOODS,
  wilderness: WILDERNESS_MOODS,
  mamre: MAMRE_MOODS,
  salem: SALEM_MOODS,
  stars: STARS_MOODS,
  moriah: MORIAH_MOODS,
} as const

export const WORLD_HEIGHT = {
  mesopotamia: mesopotamiaHeight,
  canaan: canaanHeight,
  egypt: egyptHeight,
  wilderness: wildernessHeight,
  mamre: mamreHeight,
  salem: salemHeight,
  stars: starsHeight,
  moriah: moriahHeight,
} as const

export const WORLD_WATER = {
  mesopotamia: MESOPOTAMIA_LEVEL,
  canaan: CANAAN_LEVEL,
  egypt: EGYPT_LEVEL,
  wilderness: WILDERNESS_LEVEL,
  mamre: MAMRE_LEVEL,
  salem: SALEM_LEVEL,
  stars: STARS_LEVEL,
  moriah: MORIAH_LEVEL,
} as const
