import { makeNoise, fbm } from '../../creation/shared/noise'
import type { WorldMood } from '../../jacob/world/terrain'
import type { JosephWorld } from '../../../data/joseph'

/**
 * Deterministic ground and light for the nine worlds of Genesis 37–50.
 * Heights are composed for the camera; they are not survey data.
 */

export type { WorldMood }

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

/** Eight moods from one family of colours, with a night first and a gold last. */
function series(
  top: string,
  bottom: string,
  fog: string,
  ground: { low: string; mid: string; high: string; rock: string },
  accent: string,
  extra: MoodOptions = {},
): WorldMood[] {
  return [
    mood('#18202c', '#5a5a56', '#3c4046', { ...ground, low: '#3a382c', mid: '#484636', high: '#5a5642' }, accent, {
      fogDensity: 0.01,
      sunIntensity: 1.3,
      sunPosition: [-40, 26, -60],
      hemiIntensity: 0.8,
      ...extra,
    }),
    mood(top, bottom, fog, ground, accent, extra),
    mood(top, bottom, fog, ground, accent, { sunPosition: [46, 36, -66], ...extra }),
    mood(top, bottom, fog, ground, accent, { sunPosition: [-26, 52, -70], fogDensity: 0.0068, ...extra }),
    mood('#4a5462', '#e8cfa0', '#b8a888', ground, accent, { sunPosition: [58, 30, -58], ...extra }),
    mood(top, bottom, fog, ground, accent, { sunIntensity: 2.8, sunPosition: [18, 24, -102], ...extra }),
    mood('#525a60', '#e4c494', '#b4a082', ground, accent, { sunIntensity: 2.5, sunPosition: [-56, 44, -62], ...extra }),
    mood('#3a4c5c', '#f6dcaa', '#c2ae88', ground, accent, { sunIntensity: 3, sunPosition: [26, 30, -110], glowScale: 58, ...extra }),
  ]
}

/* ---------------- Canaan: the family settlement ---------------- */

const canaanNoise = makeNoise(5103)

export function canaanHeight(x: number, z: number): number {
  const base = (fbm(canaanNoise, x * 0.013 + 1.7, z * 0.013 + 3.4, 4) - 0.5) * 12
  const vale = -2.2 * Math.exp(-((x - 6) ** 2) / 900)
  const tell = 3.4 * Math.exp(-(((x + 44) ** 2 + (z + 52) ** 2) / 2600))
  const ridge = Math.max(0, Math.abs(x) - 118) * 0.22 + Math.max(0, -z - 138) * 0.24
  return base * 0.55 + vale + tell + ridge - 0.7
}
export const CANAAN_LEVEL = -99
export const CANAAN_MOODS = series(
  '#5c6a70', '#efd6a6', '#c2b48f',
  { low: '#5f5c3a', mid: '#6f6a45', high: '#847a50', rock: '#736b52' },
  '#ffe6b4',
)

/* ---------------- Dothan: rocky grazing land and the pit ---------------- */

const dothanNoise = makeNoise(5211)

export function dothanHeight(x: number, z: number): number {
  const base = (fbm(dothanNoise, x * 0.016 + 4.2, z * 0.016 + 1.1, 4) - 0.5) * 16
  const hollow = -5.6 * Math.exp(-(((x + 10) ** 2 + (z + 30) ** 2) / 150))
  const rise = 4.2 * Math.exp(-(((x - 46) ** 2 + (z + 58) ** 2) / 2400))
  const ridge = Math.max(0, Math.abs(x) - 104) * 0.3 + Math.max(0, -z - 124) * 0.26
  return base * 0.5 + hollow + rise + ridge - 0.4
}
export const DOTHAN_LEVEL = -99
export const DOTHAN_MOODS = series(
  '#6a7468', '#ead0a0', '#c4b08a',
  { low: '#6a6040', mid: '#7a6e48', high: '#8c7e50', rock: '#766a4e' },
  '#ffe2a8',
)

/* ---------------- Tamar: the Shephelah road ---------------- */

const tamarNoise = makeNoise(5309)

export function tamarHeight(x: number, z: number): number {
  const base = (fbm(tamarNoise, x * 0.012 + 2.2, z * 0.012 + 5.6, 4) - 0.5) * 10
  const road = -1.6 * Math.exp(-((x - 2) ** 2) / 260)
  const hill = 5.4 * Math.exp(-(((x - 58) ** 2 + (z + 50) ** 2) / 2200))
  return base * 0.5 + road + hill - 0.5
}
export const TAMAR_LEVEL = -99
export const TAMAR_MOODS = series(
  '#7a6a5a', '#e8c898', '#bda27e',
  { low: '#6a5a40', mid: '#7e6c4a', high: '#8e7c56', rock: '#786848' },
  '#ffdba0',
)

/* ---------------- Egypt: floodplain, house and palace ---------------- */

const egyptNoise = makeNoise(5407)

export function egyptHeight(x: number, z: number): number {
  const base = (fbm(egyptNoise, x * 0.01 + 0.4, z * 0.01 + 2.8, 3) - 0.5) * 3.2
  const bank = -2.2 * Math.exp(-((x + 52) ** 2) / 520)
  const mound = 2.6 * Math.exp(-(((x - 24) ** 2 + (z + 42) ** 2) / 2600))
  const ridge = Math.max(0, Math.abs(x) - 120) * 0.16 + Math.max(0, -z - 150) * 0.18
  return base + bank + mound + ridge - 0.8
}
export const EGYPT_LEVEL = -99
export const EGYPT_MOODS = series(
  '#4a6a78', '#f4dcae', '#d4bd92',
  { low: '#9a8658', mid: '#aa9666', high: '#bca670', rock: '#8e7c54' },
  '#ffe6a8',
)

/* ---------------- Potiphar: a house among palms ---------------- */

const houseNoise = makeNoise(5501)

export function potipharHeight(x: number, z: number): number {
  const base = (fbm(houseNoise, x * 0.012 + 3.1, z * 0.012 + 0.9, 3) - 0.5) * 4
  const court = 1.8 * Math.exp(-((x - 6) ** 2 + (z + 30) ** 2) / 900)
  return base + court - 0.4
}
export const POTIPHAR_LEVEL = -99
export const POTIPHAR_MOODS = series(
  '#4a6a78', '#f4dcae', '#d4bd92',
  { low: '#9a8658', mid: '#aa9666', high: '#bca670', rock: '#8e7c54' },
  '#ffe6a8',
)

/* ---------------- Prison: a low bank of stone ---------------- */

const prisonNoise = makeNoise(5603)

export function prisonHeight(x: number, z: number): number {
  const base = (fbm(prisonNoise, x * 0.014 + 1.4, z * 0.014 + 4.8, 3) - 0.5) * 4
  const bank = 2.2 * Math.exp(-((x - 2) ** 2 + (z + 28) ** 2) / 800)
  return base + bank - 0.9
}
export const PRISON_LEVEL = -99
export const PRISON_MOODS = series(
  '#10161e', '#2a3440', '#1a222c',
  { low: '#282a28', mid: '#32342e', high: '#3c3c34', rock: '#2c2e2a' },
  '#9fb4c8',
  { fogDensity: 0.011, sunIntensity: 1.2, hemiIntensity: 0.7 },
)

/* ---------------- Palace: the court of Pharaoh ---------------- */

const palaceNoise = makeNoise(5701)

export function palaceHeight(x: number, z: number): number {
  const base = (fbm(palaceNoise, x * 0.009 + 2.6, z * 0.009 + 3.3, 3) - 0.5) * 2.4
  const terrace = 3.4 * Math.exp(-((x - 4) ** 2 + (z + 38) ** 2) / 2200)
  const river = -2.8 * Math.exp(-((x + 58) ** 2) / 640)
  return base + terrace + river - 0.6
}
export const PALACE_LEVEL = -99
export const PALACE_MOODS = series(
  '#3a5a72', '#f8dca0', '#d8c090',
  { low: '#a89260', mid: '#bca470', high: '#c9b27a', rock: '#9a8658' },
  '#ffdf98',
)

/* ---------------- Granary: fields and store-cities ---------------- */

const granaryNoise = makeNoise(5807)

export function granaryHeight(x: number, z: number): number {
  const base = (fbm(granaryNoise, x * 0.011 + 4.4, z * 0.011 + 1.9, 3) - 0.5) * 3.4
  const flat = -1.8 * Math.exp(-((x + 4) ** 2 + (z + 40) ** 2) / 3200)
  const bank = 1.6 * Math.exp(-((x - 48) ** 2) / 900)
  return base + flat + bank - 0.7
}
export const GRANARY_LEVEL = -99
export const GRANARY_MOODS = series(
  '#5a6a64', '#f4dca6', '#d0b88a',
  { low: '#a08a52', mid: '#b49a5e', high: '#c6aa68', rock: '#8e7a4e' },
  '#ffe4a0',
)

/* ---------------- Goshen: green pasture in the delta ---------------- */

const goshenNoise = makeNoise(5903)

export function goshenHeight(x: number, z: number): number {
  const base = (fbm(goshenNoise, x * 0.012 + 0.8, z * 0.012 + 5.2, 4) - 0.5) * 5
  const meadow = -1.2 * Math.exp(-((x + 10) ** 2 + (z + 36) ** 2) / 2600)
  const rise = 2.4 * Math.exp(-((x - 54) ** 2 + (z + 54) ** 2) / 3000)
  return base * 0.6 + meadow + rise - 0.5
}
export const GOSHEN_LEVEL = -99
export const GOSHEN_MOODS = series(
  '#3f6266', '#e8d8a8', '#a8b08a',
  { low: '#5a6a44', mid: '#6c7a4e', high: '#7e8a58', rock: '#6a7050' },
  '#ffe2a0',
)

/* ---------------- Genesis: the last wide view ---------------- */

const genesisNoise = makeNoise(6007)

export function genesisHeight(x: number, z: number): number {
  const base = (fbm(genesisNoise, x * 0.008 + 2.4, z * 0.008 + 4.4, 4) - 0.5) * 14
  const plain = -2.4 * Math.exp(-((x - 0) ** 2 + (z + 40) ** 2) / 5200)
  const ridge = Math.max(0, Math.abs(x) - 110) * 0.24 + Math.max(0, -z - 130) * 0.22
  return base * 0.5 + plain + ridge - 0.8
}
export const GENESIS_LEVEL = -99
export const GENESIS_MOODS = series(
  '#060a16', '#1a2440', '#0c1220',
  { low: '#141824', mid: '#1c2030', high: '#242a3c', rock: '#1a1e2c' },
  '#dfe8f8',
  { fogDensity: 0.006, sunIntensity: 1.8, hemiIntensity: 0.9 },
)

/* ---------------- Lookup tables ---------------- */

export const WORLD_HEIGHT: Record<JosephWorld, (x: number, z: number) => number> = {
  canaan: canaanHeight,
  dothan: dothanHeight,
  tamar: tamarHeight,
  potiphar: potipharHeight,
  prison: prisonHeight,
  palace: palaceHeight,
  granary: granaryHeight,
  goshen: goshenHeight,
  genesis: genesisHeight,
}

export const WORLD_WATER: Record<JosephWorld, number> = {
  canaan: CANAAN_LEVEL,
  dothan: DOTHAN_LEVEL,
  tamar: TAMAR_LEVEL,
  potiphar: POTIPHAR_LEVEL,
  prison: PRISON_LEVEL,
  palace: PALACE_LEVEL,
  granary: GRANARY_LEVEL,
  goshen: GOSHEN_LEVEL,
  genesis: GENESIS_LEVEL,
}

export const WORLD_MOODS: Record<JosephWorld, WorldMood[]> = {
  canaan: CANAAN_MOODS,
  dothan: DOTHAN_MOODS,
  tamar: TAMAR_MOODS,
  potiphar: POTIPHAR_MOODS,
  prison: PRISON_MOODS,
  palace: PALACE_MOODS,
  granary: GRANARY_MOODS,
  goshen: GOSHEN_MOODS,
  genesis: GENESIS_MOODS,
}
