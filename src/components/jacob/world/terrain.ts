import { makeNoise, fbm } from '../../creation/shared/noise'

/**
 * Deterministic ground and light for the eight worlds of Genesis 25–36.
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

/* ---------------- Canaan: grazing land, tents and a settlement ---------------- */

const canaanNoise = makeNoise(4103)

export function canaanHeight(x: number, z: number): number {
  const base = (fbm(canaanNoise, x * 0.013 + 1.7, z * 0.013 + 3.4, 4) - 0.5) * 12
  const vale = -2.2 * Math.exp(-((x - 6) ** 2) / 900)
  const tell = 3.4 * Math.exp(-(((x + 44) ** 2 + (z + 52) ** 2) / 2600))
  const ridge = Math.max(0, Math.abs(x) - 118) * 0.22 + Math.max(0, -z - 138) * 0.24
  return base * 0.55 + vale + tell + ridge - 0.7
}

export const CANAAN_LEVEL = -99

export const CANAAN_MOODS: WorldMood[] = [
  mood('#4a5a66', '#f6dcaa', '#c6b48e', { low: '#5e5a38', mid: '#6e6743', high: '#82794e', rock: '#726a50' }, '#ffe8b8', {
    sunPosition: [-58, 30, -78],
    glowScale: 54,
  }),
  mood('#5a6a70', '#f2d8a6', '#c8b690', { low: '#5f5c3a', mid: '#6f6a45', high: '#847a50', rock: '#736b52' }, '#ffe6b4', {
    sunPosition: [56, 40, -70],
  }),
  mood('#5c6a6a', '#efd6a6', '#c2b48f', { low: '#5f5c3c', mid: '#6f6a45', high: '#847a50', rock: '#736b52' }, '#ffe4b0', {
    sunPosition: [-40, 44, -66],
  }),
  mood('#7a7a68', '#e8d0a2', '#c9b78f', { low: '#6a6440', mid: '#7a7248', high: '#8c8254', rock: '#7a7256' }, '#ffe2ac', {
    fogDensity: 0.0078,
    sunIntensity: 2.4,
    sunPosition: [62, 34, -66],
  }),
  mood('#6b6a52', '#e6c894', '#bfae86', { low: '#6a5f3c', mid: '#7d7048', high: '#8d7f52', rock: '#776c4e' }, '#ffdda4', {
    sunPosition: [50, 34, -74],
  }),
  mood('#3f4d58', '#f6dfb2', '#c2b090', { low: '#5a5436', mid: '#6b6042', high: '#7f7350', rock: '#6d654c' }, '#fff0c8', {
    fogDensity: 0.0066,
    sunIntensity: 2.9,
    sunPosition: [20, 26, -110],
    glowScale: 60,
  }),
  mood('#8a8a76', '#e2c894', '#c4b28a', { low: '#6f6844', mid: '#80764a', high: '#928656', rock: '#7e7658' }, '#ffe4b0', {
    fogDensity: 0.0076,
    sunIntensity: 2.7,
    sunPosition: [30, 58, -60],
  }),
  mood('#4a5a66', '#f6dcaa', '#c6b48e', { low: '#5e5a38', mid: '#6e6743', high: '#82794e', rock: '#726a50' }, '#ffe8b8', {
    fogDensity: 0.0068,
    sunIntensity: 2.9,
    sunPosition: [22, 28, -104],
    glowScale: 56,
  }),
]

/* ---------------- The hunt: rocky scrub and dry ridges ---------------- */

const huntNoise = makeNoise(4211)

export function huntHeight(x: number, z: number): number {
  const base = (fbm(huntNoise, x * 0.016 + 4.2, z * 0.016 + 1.1, 4) - 0.5) * 18
  const gully = -2.8 * Math.exp(-((x + 18) ** 2) / 420)
  const crag = 6 * Math.exp(-(((x - 52) ** 2 + (z + 40) ** 2) / 2200))
  const ridge = Math.max(0, Math.abs(x) - 100) * 0.3 + Math.max(0, -z - 120) * 0.28
  return base * 0.6 + gully + crag + ridge - 1
}

export const HUNT_LEVEL = -99

export const HUNT_MOODS: WorldMood[] = [
  mood('#5c6a62', '#e8cd9c', '#b9ac86', { low: '#635a3a', mid: '#746a44', high: '#857a4e', rock: '#726a4e' }, '#ffe0aa', {
    sunPosition: [-52, 32, -70],
  }),
  mood('#4f6068', '#f2d6a4', '#c2b28c', { low: '#5c5738', mid: '#6b6442', high: '#7e754b', rock: '#6f684e' }, '#ffe6b4', {
    sunPosition: [44, 44, -84],
    glowScale: 48,
  }),
]

/* ---------------- The house of Isaac: a courtyard and low hills ---------------- */

const houseNoise = makeNoise(4327)

export function houseHeight(x: number, z: number): number {
  const base = (fbm(houseNoise, x * 0.012 + 2.4, z * 0.012 + 6.2, 3) - 0.5) * 6
  const yard = -0.8 * Math.exp(-((x * x + (z + 18) ** 2) / 1400))
  const knoll = 2.2 * Math.exp(-(((x + 34) ** 2 + (z + 40) ** 2) / 2000))
  const ridge = Math.max(0, Math.abs(x) - 110) * 0.18 + Math.max(0, -z - 130) * 0.2
  return base * 0.45 + yard + knoll + ridge - 0.5
}

export const HOUSE_LEVEL = -99

export const HOUSE_MOODS: WorldMood[] = [
  mood('#5a6a70', '#f2d8a6', '#c6b48e', { low: '#5f5c3a', mid: '#6f6a45', high: '#847a50', rock: '#736b52' }, '#ffe6b4', {
    sunPosition: [52, 42, -68],
  }),
  mood('#4a4a52', '#d8b98c', '#a08e72', { low: '#5f5439', mid: '#6e6042', high: '#7f7049', rock: '#6e6450' }, '#ffe3b0', {
    fogDensity: 0.0082,
    sunIntensity: 2.2,
    sunPosition: [54, 30, -78],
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
]

/* ---------------- The road: a long descent toward distant mountains ---------------- */

const roadNoise = makeNoise(4441)

export function roadHeight(x: number, z: number): number {
  const base = (fbm(roadNoise, x * 0.01 + 5.6, z * 0.01 + 2.8, 4) - 0.5) * 10
  const road = -1.4 * Math.exp(-((x - 4) ** 2) / 160)
  const rise = Math.max(0, -z - 40) * 0.16
  const ridge = Math.max(0, Math.abs(x) - 96) * 0.26 + Math.max(0, -z - 150) * 0.3
  return base * 0.5 + road + rise + ridge - 0.8
}

export const ROAD_LEVEL = -99

export const ROAD_MOODS: WorldMood[] = [
  mood('#3d4652', '#c9a87c', '#8a7d66', { low: '#4f4a32', mid: '#5c5438', high: '#6b6242', rock: '#5f5844' }, '#ffdca6', {
    fogDensity: 0.0084,
    sunIntensity: 1.8,
    sunPosition: [-62, 26, -80],
  }),
  mood('#0d1522', '#2b3446', '#1b2230', { low: '#2f2c22', mid: '#3a3527', high: '#4a4433', rock: '#3d3a30' }, '#ffe6b4', {
    fogDensity: 0.009,
    sun: '#c9d4e8',
    sunIntensity: 0.55,
    sunPosition: [-40, 52, -90],
    hemiSky: '#5a6a86',
    hemiGround: '#1a1a18',
    hemiIntensity: 0.7,
    glowScale: 26,
  }),
  mood('#4a5a66', '#f6dcaa', '#c6b48e', { low: '#5e5a38', mid: '#6e6743', high: '#82794e', rock: '#726a50' }, '#ffe8b8', {
    fogDensity: 0.0068,
    sunIntensity: 2.9,
    sunPosition: [22, 28, -104],
    glowScale: 56,
  }),
]

/* ---------------- Bethel: a flat place under an enormous sky ---------------- */

const bethelNoise = makeNoise(4567)

export function bethelHeight(x: number, z: number): number {
  const base = (fbm(bethelNoise, x * 0.009 + 6.6, z * 0.009 + 3.3, 3) - 0.5) * 5
  const knoll = 1.6 * Math.exp(-((x * x + (z + 22) ** 2) / 2400))
  const ridge = Math.max(0, Math.abs(x) - 108) * 0.16 + Math.max(0, -z - 128) * 0.18
  return base * 0.4 + knoll + ridge - 0.5
}

export const BETHEL_LEVEL = -99

export const BETHEL_MOODS: WorldMood[] = [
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
  mood('#5a6a70', '#f2d8a6', '#c6b48e', { low: '#5f5c3a', mid: '#6f6a45', high: '#847a50', rock: '#736b52' }, '#ffe6b4', {
    fogDensity: 0.0068,
    sunIntensity: 2.8,
    sunPosition: [48, 40, -72],
  }),
]

/* ---------------- Haran: a plain, a well and a town ---------------- */

const haranNoise = makeNoise(4681)

export function haranHeight(x: number, z: number): number {
  const base = (fbm(haranNoise, x * 0.011 + 3.1, z * 0.011 + 7.4, 4) - 0.5) * 7
  const hollow = -1.2 * Math.exp(-(((x - 8) ** 2 + (z + 24) ** 2) / 500))
  const tell = 2.8 * Math.exp(-(((x + 46) ** 2 + (z + 46) ** 2) / 2400))
  const ridge = Math.max(0, Math.abs(x) - 120) * 0.2 + Math.max(0, -z - 140) * 0.22
  return base * 0.5 + hollow + tell + ridge - 0.6
}

export const HARAN_LEVEL = -99

export const HARAN_MOODS: WorldMood[] = [
  mood('#5a6a70', '#f2d8a6', '#c6b48e', { low: '#6a6240', mid: '#7a7048', high: '#8c8052', rock: '#7a7054' }, '#ffe6b4', {
    sunPosition: [-56, 40, -72],
  }),
  mood('#4a4a52', '#d8b98c', '#a08e72', { low: '#5f5439', mid: '#6e6042', high: '#7f7049', rock: '#6e6450' }, '#ffe3b0', {
    fogDensity: 0.0082,
    sunIntensity: 2.2,
    sunPosition: [54, 30, -78],
  }),
  mood('#3d4652', '#c9a87c', '#8a7d66', { low: '#4f4a32', mid: '#5c5438', high: '#6b6242', rock: '#5f5844' }, '#ffdca6', {
    fogDensity: 0.0084,
    sunIntensity: 1.8,
    sunPosition: [-62, 26, -80],
  }),
  mood('#0d1522', '#2b3446', '#1b2230', { low: '#2f2c22', mid: '#3a3527', high: '#4a4433', rock: '#3d3a30' }, '#ffe6b4', {
    fogDensity: 0.009,
    sun: '#c9d4e8',
    sunIntensity: 0.55,
    sunPosition: [-40, 52, -90],
    hemiSky: '#5a6a86',
    hemiGround: '#1a1a18',
    hemiIntensity: 0.7,
    glowScale: 26,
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
  mood('#5a6a70', '#f2d8a6', '#c6b48e', { low: '#6a6240', mid: '#7a7048', high: '#8c8052', rock: '#7a7054' }, '#ffe6b4', {
    fogDensity: 0.0068,
    sunIntensity: 2.8,
    sunPosition: [40, 36, -76],
  }),
]

/* ---------------- The Jabbok: a river in a dark valley ---------------- */

const jabbokNoise = makeNoise(4801)

export function jabbokHeight(x: number, z: number): number {
  const base = (fbm(jabbokNoise, x * 0.014 + 2.2, z * 0.014 + 5.9, 4) - 0.5) * 9
  const channel = -3.4 * Math.exp(-((x - 2) ** 2) / 190)
  const bank = 1.1 * Math.exp(-((Math.abs(x - 2) - 9) ** 2) / 60)
  const ridge = Math.max(0, Math.abs(x) - 90) * 0.28 + Math.max(0, -z - 120) * 0.26
  return base * 0.45 + channel + bank + ridge - 0.6
}

export const JABBOK_LEVEL = -1.9

export const JABBOK_MOODS: WorldMood[] = [
  mood('#0a1018', '#243040', '#141c26', { low: '#242a26', mid: '#2c322c', high: '#363c34', rock: '#2e342e' }, '#cfe0f0', {
    fogDensity: 0.0092,
    sun: '#a8bcd8',
    sunIntensity: 0.5,
    sunPosition: [-46, 54, -86],
    hemiSky: '#4a5a74',
    hemiGround: '#12140f',
    hemiIntensity: 0.6,
    glowScale: 24,
  }),
  mood('#050a12', '#1a2432', '#0d141c', { low: '#1e2420', mid: '#262c26', high: '#30362e', rock: '#282e28' }, '#d8e6f4', {
    fogDensity: 0.0098,
    sun: '#9fb4d4',
    sunIntensity: 0.38,
    sunPosition: [40, 62, -90],
    hemiSky: '#3a4a64',
    hemiGround: '#0e100c',
    hemiIntensity: 0.5,
    glowScale: 20,
  }),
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
]

/* ---------------- Seir: red rock and high ridges ---------------- */

const seirNoise = makeNoise(4927)

export function seirHeight(x: number, z: number): number {
  const base = (fbm(seirNoise, x * 0.015 + 7.1, z * 0.015 + 1.6, 4) - 0.5) * 22
  const pass = -2.4 * Math.exp(-((x + 6) ** 2) / 300)
  const massif = 10 * Math.exp(-(((x - 40) ** 2 + (z + 56) ** 2) / 3000))
  const ridge = Math.max(0, Math.abs(x) - 92) * 0.36 + Math.max(0, -z - 112) * 0.32
  return base * 0.55 + pass + massif + ridge - 1.4
}

export const SEIR_LEVEL = -99

export const SEIR_MOODS: WorldMood[] = [
  mood('#3f4d58', '#f6dfb2', '#c2b090', { low: '#6a4a34', mid: '#7d5a3e', high: '#8f6a48', rock: '#7a5a42' }, '#fff0c8', {
    fogDensity: 0.0066,
    sunIntensity: 2.9,
    sunPosition: [20, 26, -110],
    glowScale: 60,
  }),
  mood('#5a5a52', '#e8c894', '#bda57e', { low: '#6f4e36', mid: '#835e40', high: '#966e4a', rock: '#7f5e44' }, '#ffe2a8', {
    sunPosition: [-54, 38, -74],
  }),
  mood('#2a2320', '#8a5a3a', '#5a4436', { low: '#4a3326', mid: '#573c2c', high: '#654634', rock: '#5a4032' }, '#ffb070', {
    fogDensity: 0.0096,
    sun: '#e8a878',
    sunIntensity: 1.4,
    sunPosition: [66, 20, -84],
    hemiSky: '#a87a58',
    hemiGround: '#241c16',
    hemiIntensity: 0.9,
    glowScale: 34,
  }),
]

export const WORLD_MOODS = {
  canaan: CANAAN_MOODS,
  hunt: HUNT_MOODS,
  house: HOUSE_MOODS,
  road: ROAD_MOODS,
  bethel: BETHEL_MOODS,
  haran: HARAN_MOODS,
  jabbok: JABBOK_MOODS,
  seir: SEIR_MOODS,
} as const

export const WORLD_HEIGHT = {
  canaan: canaanHeight,
  hunt: huntHeight,
  house: houseHeight,
  road: roadHeight,
  bethel: bethelHeight,
  haran: haranHeight,
  jabbok: jabbokHeight,
  seir: seirHeight,
} as const

export const WORLD_WATER = {
  canaan: CANAAN_LEVEL,
  hunt: HUNT_LEVEL,
  house: HOUSE_LEVEL,
  road: ROAD_LEVEL,
  bethel: BETHEL_LEVEL,
  haran: HARAN_LEVEL,
  jabbok: JABBOK_LEVEL,
  seir: SEIR_LEVEL,
} as const
