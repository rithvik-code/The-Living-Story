import { makeNoise, fbm } from '../../creation/shared/noise'
import type { WorldMood } from '../../jacob/world/terrain'
import type { ExodusWorld } from '../../../data/exodus'

/**
 * Deterministic ground and light for the eight worlds of Exodus 1–6.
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

/** Eight moods from one family of colours: night first, gold last. */
function series(
  top: string,
  bottom: string,
  fog: string,
  ground: { low: string; mid: string; high: string; rock: string },
  accent: string,
  extra: MoodOptions = {},
): WorldMood[] {
  return [
    mood('#141c2a', '#4e5052', '#353a40', { ...ground, low: '#36342a', mid: '#444234', high: '#565240' }, accent, {
      fogDensity: 0.0098,
      sunIntensity: 1.25,
      sunPosition: [-42, 28, -62],
      hemiIntensity: 0.78,
      ...extra,
    }),
    mood(top, bottom, fog, ground, accent, extra),
    mood(top, bottom, fog, ground, accent, { sunPosition: [48, 36, -66], ...extra }),
    mood(top, bottom, fog, ground, accent, { sunPosition: [-26, 52, -70], fogDensity: 0.0068, ...extra }),
    mood('#4a5462', '#e8cfa0', '#b8a888', ground, accent, { sunPosition: [58, 30, -58], ...extra }),
    mood(top, bottom, fog, ground, accent, { sunIntensity: 2.85, sunPosition: [18, 24, -102], ...extra }),
    mood('#525a60', '#e4c494', '#b4a082', ground, accent, { sunIntensity: 2.5, sunPosition: [-56, 44, -62], ...extra }),
    mood('#3a4c5c', '#f6dcaa', '#c2ae88', ground, accent, { sunIntensity: 3, sunPosition: [26, 30, -110], glowScale: 58, ...extra }),
  ]
}

/* ---------------- Egypt: the settlement in the delta ---------------- */

const egyptNoise = makeNoise(7103)

export function egyptHeight(x: number, z: number): number {
  const base = (fbm(egyptNoise, x * 0.012 + 1.2, z * 0.012 + 3.8, 3) - 0.5) * 3.4
  const settlement = 1.6 * Math.exp(-(((x - 8) ** 2 + (z + 40) ** 2) / 2800))
  const river = -2.4 * Math.exp(-((x + 66) ** 2) / 780)
  const ridge = Math.max(0, Math.abs(x) - 130) * 0.16 + Math.max(0, -z - 150) * 0.16
  return base + settlement + river + ridge - 0.8
}
export const EGYPT_LEVEL = -99
export const EGYPT_MOODS = series(
  '#4a6472', '#f0d6a8', '#cbb188',
  { low: '#9a8658', mid: '#aa9666', high: '#bca670', rock: '#8e7c54' },
  '#ffe2a0',
)

/* ---------------- The palace: the court of Pharaoh ---------------- */

const palaceNoise = makeNoise(7207)

export function palaceHeight(x: number, z: number): number {
  const base = (fbm(palaceNoise, x * 0.009 + 2.6, z * 0.009 + 3.3, 3) - 0.5) * 2.2
  const terrace = 2.2 * Math.exp(-((x - 4) ** 2 + (z + 38) ** 2) / 2100)
  const river = -2.8 * Math.exp(-((x + 70) ** 2) / 640)
  return base + terrace + river - 0.6
}
export const PALACE_LEVEL = -99
export const PALACE_MOODS = series(
  '#2c3e52', '#8a6c4c', '#4a3c2c',
  { low: '#8a7450', mid: '#a08458', high: '#b89a64', rock: '#7e6a4a' },
  '#ffcf78',
  { fogDensity: 0.008, sunIntensity: 2.1, hemiIntensity: 1.0 },
)

/* ---------------- The labour: brick-yards and store-cities ---------------- */

const labourNoise = makeNoise(7309)

export function labourHeight(x: number, z: number): number {
  const base = (fbm(labourNoise, x * 0.011 + 4.4, z * 0.011 + 1.9, 3) - 0.5) * 3.2
  const yard = -1.4 * Math.exp(-((x + 4) ** 2 + (z + 40) ** 2) / 3200)
  const mound = 1.6 * Math.exp(-((x - 48) ** 2) / 900)
  const ridge = Math.max(0, Math.abs(x) - 120) * 0.1
  return base + yard + mound + ridge - 0.7
}
export const LABOUR_LEVEL = -99
export const LABOUR_MOODS = series(
  '#60604e', '#e2c08a', '#c2a878',
  { low: '#8a6a44', mid: '#9e7c4c', high: '#b08c58', rock: '#8a7048' },
  '#ffd08a',
  { sunIntensity: 2.85, hemiIntensity: 1.4 },
)

/* ---------------- The Nile: reeds, water and the basket ---------------- */

const nileNoise = makeNoise(7411)

export function nileHeight(x: number, z: number): number {
  const base = (fbm(nileNoise, x * 0.01 + 0.9, z * 0.01 + 2.2, 3) - 0.5) * 2.4
  const bank = -3.2 * Math.exp(-((x + 34) ** 2) / 900) - 1.1 * Math.exp(-((x + 34) ** 2) / 4200)
  const rise = 0.9 * Math.exp(-(((x - 46) ** 2 + (z + 58) ** 2) / 4200))
  return base + bank + rise - 0.2
}
export const NILE_LEVEL = -1.35
export const NILE_MOODS = series(
  '#39525e', '#ecd6b0', '#b8b090',
  { low: '#4c6248', mid: '#5e724e', high: '#748456', rock: '#5e6a4e' },
  '#bfe0d0',
  { fogDensity: 0.0068, sunIntensity: 2.3, hemiIntensity: 1.15 },
)

/* ---------------- Madian: desert, well and flock ---------------- */

const midianNoise = makeNoise(7513)

export function midianHeight(x: number, z: number): number {
  const base = (fbm(midianNoise, x * 0.014 + 3.3, z * 0.014 + 1.4, 4) - 0.5) * 13
  const wadi = -3.4 * Math.exp(-((x + 2) ** 2 + (z + 34) ** 2) / 2400)
  const ridge = 6.2 * Math.exp(-(((x - 54) ** 2 + (z + 64) ** 2) / 2800))
  const far = Math.max(0, Math.abs(x) - 110) * 0.26 + Math.max(0, -z - 140) * 0.24
  return base * 0.55 + wadi + ridge + far - 0.7
}
export const MIDIAN_LEVEL = -99
export const MIDIAN_MOODS = series(
  '#2a2638', '#c98e6a', '#8a6a58',
  { low: '#6a4e3a', mid: '#7e5e44', high: '#92704e', rock: '#6e5640' },
  '#ffb070',
  { fogDensity: 0.0078, sunIntensity: 2.4, hemiIntensity: 1.05 },
)

/* ---------------- Horeb: the mountain of God ---------------- */

const horebNoise = makeNoise(7617)

export function horebHeight(x: number, z: number): number {
  const base = (fbm(horebNoise, x * 0.012 + 5.1, z * 0.012 + 0.7, 4) - 0.5) * 9
  const mountain = 18 * Math.exp(-(((x - 24) ** 2 + (z + 86) ** 2) / 2400))
  const shoulder = 6 * Math.exp(-(((x - 6) ** 2 + (z + 66) ** 2) / 1800))
  const valley = -2.4 * Math.exp(-((x + 12) ** 2 + (z + 30) ** 2) / 2600)
  const far = Math.max(0, Math.abs(x) - 130) * 0.22
  return base * 0.45 + mountain + shoulder + valley + far - 0.6
}
export const HOREB_LEVEL = -99
export const HOREB_MOODS = series(
  '#2a3444', '#d9b48a', '#9a7e68',
  { low: '#5a4a3a', mid: '#6c5944', high: '#7e6a4e', rock: '#62503c' },
  '#ffcf9a',
  { fogDensity: 0.0062, sunIntensity: 2.5, hemiIntensity: 1.1 },
)

/* ---------------- The bush: holy ground ---------------- */

const bushNoise = makeNoise(7719)

export function bushHeight(x: number, z: number): number {
  const base = (fbm(bushNoise, x * 0.016 + 1.8, z * 0.016 + 4.1, 3) - 0.5) * 4
  const clearing = -1.2 * Math.exp(-((x + 2) ** 2 + (z + 28) ** 2) / 1400)
  const rise = 2.2 * Math.exp(-(((x - 42) ** 2 + (z + 52) ** 2) / 2600))
  return base * 0.65 + clearing + rise - 0.5
}
export const BUSH_LEVEL = -99
export const BUSH_MOODS = [
  mood(
    '#06090e', '#241a10', '#0b0806',
    { low: '#2a2018', mid: '#3a2a1c', high: '#4a3624', rock: '#2e241a' },
    '#ffb45a',
    { fogDensity: 0.014, sunIntensity: 0.7, hemiIntensity: 0.34, sunPosition: [12, 18, -96], glowScale: 46 },
  ),
  mood(
    '#080c12', '#2e2014', '#100b08',
    { low: '#30241a', mid: '#40301f', high: '#503a26', rock: '#32271c' },
    '#ffbe6a',
    { fogDensity: 0.012, sunIntensity: 0.85, hemiIntensity: 0.42, sunPosition: [-20, 24, -92], glowScale: 48 },
  ),
  mood(
    '#0c1018', '#39281a', '#16100b',
    { low: '#382a1e', mid: '#483625', high: '#58422c', rock: '#3a2c20' },
    '#ffc878',
    { fogDensity: 0.0105, sunIntensity: 1.0, hemiIntensity: 0.5, sunPosition: [26, 30, -88], glowScale: 50 },
  ),
  mood(
    '#12161e', '#46301e', '#1d140d',
    { low: '#3e2e20', mid: '#4e3a28', high: '#5e462e', rock: '#403022' },
    '#ffd08a',
    { fogDensity: 0.0092, sunIntensity: 1.15, hemiIntensity: 0.58, sunPosition: [-8, 34, -84], glowScale: 52 },
  ),
]

/* ---------------- The road: the return to Egypt ---------------- */

const roadNoise = makeNoise(7823)

export function roadHeight(x: number, z: number): number {
  const base = (fbm(roadNoise, x * 0.012 + 2.9, z * 0.012 + 3.6, 4) - 0.5) * 8
  const road = -1.6 * Math.exp(-((x - 2) ** 2) / 230)
  const ridge = 3.4 * Math.exp(-(((x - 62) ** 2 + (z + 54) ** 2) / 2600))
  const far = Math.max(0, Math.abs(x) - 118) * 0.2
  return base * 0.55 + road + ridge + far - 0.6
}
export const ROAD_LEVEL = -99
export const ROAD_MOODS = series(
  '#3e4c56', '#e8c89a', '#bfa884',
  { low: '#7a6444', mid: '#8a7650', high: '#9a845a', rock: '#78644a' },
  '#ffdca8',
)

/* ---------------- Lookup tables ---------------- */

export const EXODUS_WORLD_HEIGHT: Record<ExodusWorld, (x: number, z: number) => number> = {
  egypt: egyptHeight,
  palace: palaceHeight,
  labour: labourHeight,
  nile: nileHeight,
  midian: midianHeight,
  horeb: horebHeight,
  bush: bushHeight,
  road: roadHeight,
}

export const EXODUS_WORLD_WATER: Record<ExodusWorld, number> = {
  egypt: EGYPT_LEVEL,
  palace: PALACE_LEVEL,
  labour: LABOUR_LEVEL,
  nile: NILE_LEVEL,
  midian: MIDIAN_LEVEL,
  horeb: HOREB_LEVEL,
  bush: BUSH_LEVEL,
  road: ROAD_LEVEL,
}

export const EXODUS_WORLD_MOODS: Record<ExodusWorld, WorldMood[]> = {
  egypt: EGYPT_MOODS,
  palace: PALACE_MOODS,
  labour: LABOUR_MOODS,
  nile: NILE_MOODS,
  midian: MIDIAN_MOODS,
  horeb: HOREB_MOODS,
  bush: BUSH_MOODS,
  road: ROAD_MOODS,
}
