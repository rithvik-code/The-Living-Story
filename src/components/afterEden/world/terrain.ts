import { makeNoise, fbm } from '../../creation/shared/noise'

/** Deterministic ground for each world of Genesis 4–11. */
const cainNoise = makeNoise(911)
const lineageNoise = makeNoise(1207)
const noahNoise = makeNoise(1531)
const babelNoise = makeNoise(1811)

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

/* ---------------- Cain and Abel: open, dry, worked land ---------------- */

export const CAIN_LEVEL = -2.2

export function cainHeight(x: number, z: number): number {
  const base = (fbm(cainNoise, x * 0.012 + 2.4, z * 0.012 + 5.1, 4) - 0.5) * 12
  const field = 1 - Math.exp(-((x * x) / 2600 + (z * z) / 3400))
  const valley = -2.6 * Math.exp(-((z + 26) ** 2) / 900) * (1 - field * 0.7)
  const ridge = Math.max(0, Math.abs(x) - 92) * 0.22 + Math.max(0, -z - 108) * 0.26
  const knoll = 2.2 * Math.exp(-((x - 56) ** 2 + (z + 74) ** 2) / 700)
  const mound = 1.1 * Math.exp(-(((x + 8) ** 2 + (z + 20) ** 2) / 90))
  return base * 0.44 * (0.35 + field * 0.65) + valley + ridge + knoll + mound - 0.6
}

export const CAIN_MOODS: WorldMood[] = [
  {
    skyTop: '#5d6b5d',
    skyBottom: '#f7dcab',
    fog: '#cbbd97',
    fogDensity: 0.0062,
    sun: '#ffe5b4',
    sunIntensity: 2.9,
    sunPosition: [-54, 40, -68],
    hemiSky: '#ffeac8',
    hemiGround: '#4a4630',
    hemiIntensity: 1.4,
    ground: { low: '#5f6b3d', mid: '#7a7444', high: '#958352', rock: '#7c7156' },
    accent: '#ffe4b0',
    glowScale: 34,
  },
  {
    skyTop: '#6b7a63',
    skyBottom: '#f4d9a8',
    fog: '#cdbd93',
    fogDensity: 0.0064,
    sun: '#ffe1ac',
    sunIntensity: 2.8,
    sunPosition: [46, 42, -62],
    hemiSky: '#ffe6c0',
    hemiGround: '#4d4731',
    hemiIntensity: 1.35,
    ground: { low: '#646b3c', mid: '#837946', high: '#9d8a56', rock: '#7e7357' },
    accent: '#ffe3b0',
    glowScale: 38,
  },
  {
    skyTop: '#6a7357',
    skyBottom: '#efcf9b',
    fog: '#c6b58c',
    fogDensity: 0.0068,
    sun: '#ffdca4',
    sunIntensity: 2.5,
    sunPosition: [-30, 36, -60],
    hemiSky: '#ffdFB4',
    hemiGround: '#4a442e',
    hemiIntensity: 1.25,
    ground: { low: '#615f38', mid: '#7f7442', high: '#98854f', rock: '#7a7052' },
    accent: '#ffdda6',
    glowScale: 32,
  },
  {
    skyTop: '#4d5245',
    skyBottom: '#b9a37f',
    fog: '#9a8d71',
    fogDensity: 0.0085,
    sun: '#e3cba0',
    sunIntensity: 1.9,
    sunPosition: [40, 30, -72],
    hemiSky: '#cfc3a2',
    hemiGround: '#39362a',
    hemiIntensity: 1,
    ground: { low: '#54512f', mid: '#6e6439', high: '#837446', rock: '#6b6350' },
    accent: '#e8d0a0',
    glowScale: 24,
  },
  {
    skyTop: '#2c2f2d',
    skyBottom: '#7c6f57',
    fog: '#5d5648',
    fogDensity: 0.0105,
    sun: '#a9a084',
    sunIntensity: 1.05,
    sunPosition: [-48, 26, -70],
    hemiSky: '#8f9382',
    hemiGround: '#26261f',
    hemiIntensity: 0.8,
    ground: { low: '#3f3f28', mid: '#524c2f', high: '#63593a', rock: '#575144' },
    accent: '#c3a97c',
    glowScale: 16,
  },
  {
    skyTop: '#3b4247',
    skyBottom: '#a89b81',
    fog: '#847c6a',
    fogDensity: 0.0092,
    sun: '#c3bfa6',
    sunIntensity: 1.3,
    sunPosition: [58, 24, -66],
    hemiSky: '#a9ada0',
    hemiGround: '#30322a',
    hemiIntensity: 0.9,
    ground: { low: '#4a4a2e', mid: '#5e5736', high: '#6f6442', rock: '#615b4b' },
    accent: '#d9c49a',
    glowScale: 20,
  },
]

/* ---------------- Generations: a long road under a wide sky ---------------- */

export const LINEAGE_LEVEL = -1.4

export function lineageHeight(x: number, z: number): number {
  const base = (fbm(lineageNoise, x * 0.009 + 1.7, z * 0.009 + 3.4, 4) - 0.5) * 9
  const road = -0.5 * Math.exp(-(x * x) / 40)
  const ridge = Math.max(0, Math.abs(x) - 120) * 0.2 + Math.max(0, -z - 150) * 0.14
  return base * 0.5 + road + ridge - 0.4
}

export const LINEAGE_MOODS: WorldMood[] = [
  {
    skyTop: '#465264',
    skyBottom: '#e6c79a',
    fog: '#b7a888',
    fogDensity: 0.0072,
    sun: '#ffdca6',
    sunIntensity: 2.3,
    sunPosition: [-66, 30, -110],
    hemiSky: '#f0d9b4',
    hemiGround: '#4a4433',
    hemiIntensity: 1.1,
    ground: { low: '#6a6440', mid: '#847950', high: '#9b8a58', rock: '#7a7158' },
    accent: '#ffe2b0',
    glowScale: 40,
  },
  {
    skyTop: '#2f3d4a',
    skyBottom: '#c6a878',
    fog: '#8d8468',
    fogDensity: 0.0082,
    sun: '#f4d6a2',
    sunIntensity: 1.7,
    sunPosition: [54, 22, -120],
    hemiSky: '#d6c5a0',
    hemiGround: '#373327',
    hemiIntensity: 0.9,
    ground: { low: '#5a5436', mid: '#706642', high: '#82744a', rock: '#6a624e' },
    accent: '#ffe6b4',
    glowScale: 30,
  },
]

/* ---------------- Noah: a wide basin and an immense sky ---------------- */

export const NOAH_LEVEL = -3.2
/** Water level for each movement. The water rises, then falls. */
export const NOAH_WATER = [-3.2, -3.2, -3.2, -2.4, 7.5, 15, 6, 1.6]

export function noahHeight(x: number, z: number): number {
  const base = (fbm(noahNoise, x * 0.01 + 6.2, z * 0.01 + 2.8, 4) - 0.5) * 16
  const basin = -5 * Math.exp(-((x * x) / 9000 + (z + 70) ** 2 / 4200))
  const plain = 1.4 * Math.exp(-((z + 40) ** 2) / 2600)
  const ridge = Math.max(0, Math.abs(x) - 110) * 0.2 + Math.max(0, -z - 150) * 0.3
  const hill = 9 * Math.exp(-(((x + 120) ** 2 + (z + 40) ** 2) / 5200))
  return base * 0.5 + basin + plain + ridge + hill - 0.8
}

export const NOAH_MOODS: WorldMood[] = [
  {
    skyTop: '#3e4149',
    skyBottom: '#a99a7c',
    fog: '#8c826d',
    fogDensity: 0.0082,
    sun: '#d3c096',
    sunIntensity: 1.7,
    sunPosition: [-70, 34, -90],
    hemiSky: '#c9bb9c',
    hemiGround: '#3a372b',
    hemiIntensity: 0.95,
    ground: { low: '#575034', mid: '#6b6140', high: '#807049', rock: '#6a6250' },
    accent: '#cdb98d',
    glowScale: 26,
  },
  {
    skyTop: '#454b52',
    skyBottom: '#c0a982',
    fog: '#978b70',
    fogDensity: 0.008,
    sun: '#e3c89a',
    sunIntensity: 1.9,
    sunPosition: [60, 32, -88],
    hemiSky: '#dcc9a6',
    hemiGround: '#3c382b',
    hemiIntensity: 1,
    ground: { low: '#5c5335', mid: '#6f6542', high: '#84744c', rock: '#6d6450' },
    accent: '#e6ce9e',
    glowScale: 28,
  },
  {
    skyTop: '#3d4750',
    skyBottom: '#b8a37f',
    fog: '#91866d',
    fogDensity: 0.0078,
    sun: '#dfc496',
    sunIntensity: 2,
    sunPosition: [-40, 38, -76],
    hemiSky: '#d8c7a2',
    hemiGround: '#3a3629',
    hemiIntensity: 1,
    ground: { low: '#5e5636', mid: '#726845', high: '#877850', rock: '#6e6650' },
    accent: '#e4c999',
    glowScale: 30,
  },
  {
    skyTop: '#39434b',
    skyBottom: '#ad9c7c',
    fog: '#8a806a',
    fogDensity: 0.008,
    sun: '#d9bf92',
    sunIntensity: 1.8,
    sunPosition: [50, 30, -80],
    hemiSky: '#cdbd9a',
    hemiGround: '#383427',
    hemiIntensity: 0.95,
    ground: { low: '#5a5236', mid: '#6d6443', high: '#81744c', rock: '#6b634e' },
    accent: '#dfc79a',
    glowScale: 26,
  },
  {
    skyTop: '#20272f',
    skyBottom: '#5d6468',
    fog: '#4a5257',
    fogDensity: 0.0115,
    sun: '#93a3ab',
    sunIntensity: 0.9,
    sunPosition: [-50, 24, -90],
    hemiSky: '#88949a',
    hemiGround: '#22261f',
    hemiIntensity: 0.7,
    ground: { low: '#3a3f2c', mid: '#4a4c33', high: '#5a583a', rock: '#4f4e42' },
    accent: '#a9b6b8',
    glowScale: 14,
  },
  {
    skyTop: '#232b2d',
    skyBottom: '#4e5654',
    fog: '#41484a',
    fogDensity: 0.016,
    sun: '#9fb0aa',
    sunIntensity: 0.6,
    sunPosition: [40, 22, -95],
    hemiSky: '#7d8985',
    hemiGround: '#1e221d',
    hemiIntensity: 0.6,
    ground: { low: '#373d2b', mid: '#464a31', high: '#555537', rock: '#4a4a40' },
    accent: '#c9c1a0',
    glowScale: 12,
  },
  {
    skyTop: '#5a6b6d',
    skyBottom: '#d9c49a',
    fog: '#a89c81',
    fogDensity: 0.0078,
    sun: '#ffe3b4',
    sunIntensity: 2.2,
    sunPosition: [30, 30, -100],
    hemiSky: '#f1dcb8',
    hemiGround: '#3c3a2c',
    hemiIntensity: 1.05,
    ground: { low: '#5a5237', mid: '#6c6343', high: '#7f7149', rock: '#6b6350' },
    accent: '#ffe0ae',
    glowScale: 46,
  },
  {
    skyTop: '#3b5568',
    skyBottom: '#ffe7bb',
    fog: '#c0b191',
    fogDensity: 0.0066,
    sun: '#fff0c9',
    sunIntensity: 2.9,
    sunPosition: [18, 26, -112],
    hemiSky: '#fff0cd',
    hemiGround: '#37352a',
    hemiIntensity: 1.15,
    ground: { low: '#4e5436', mid: '#62663f', high: '#787345', rock: '#69614c' },
    accent: '#ffeec4',
    glowScale: 60,
  },
]

/* ---------------- Babel: a dry plain and a city of brick ---------------- */

export function babelHeight(x: number, z: number): number {
  const base = (fbm(babelNoise, x * 0.013 + 3.1, z * 0.013 + 8.7, 3) - 0.5) * 5
  const river = -2.2 * Math.exp(-((x - 60) ** 2) / 220)
  const ridge = Math.max(0, Math.abs(x) - 130) * 0.16 + Math.max(0, -z - 150) * 0.2
  return base * 0.5 + river + ridge - 0.4
}

export const BABEL_MOODS: WorldMood[] = [
  {
    skyTop: '#8a7458',
    skyBottom: '#f4d9a4',
    fog: '#d8bd92',
    fogDensity: 0.0078,
    sun: '#ffe6ae',
    sunIntensity: 2.8,
    sunPosition: [-70, 42, -80],
    hemiSky: '#ffe9bc',
    hemiGround: '#6a5838',
    hemiIntensity: 1.3,
    ground: { low: '#b39a6b', mid: '#c3a876', high: '#d2b785', rock: '#a48e64' },
    accent: '#ffe5b2',
    glowScale: 44,
  },
  {
    skyTop: '#8b7256',
    skyBottom: '#f2d59f',
    fog: '#d3b78c',
    fogDensity: 0.008,
    sun: '#ffe0a6',
    sunIntensity: 2.7,
    sunPosition: [64, 38, -84],
    hemiSky: '#ffdfae',
    hemiGround: '#665433',
    hemiIntensity: 1.25,
    ground: { low: '#ad9463', mid: '#bd9f6b', high: '#cbad79', rock: '#9d8659' },
    accent: '#ffe2ac',
    glowScale: 46,
  },
  {
    skyTop: '#7a6450',
    skyBottom: '#d8bc8d',
    fog: '#bda581',
    fogDensity: 0.0092,
    sun: '#e8cf9f',
    sunIntensity: 2.1,
    sunPosition: [-50, 34, -88],
    hemiSky: '#d8c197',
    hemiGround: '#5b4d31',
    hemiIntensity: 1.1,
    ground: { low: '#9c8458', mid: '#ab9262', high: '#b9a06e', rock: '#8d7852' },
    accent: '#e8cfa2',
    glowScale: 36,
  },
  {
    skyTop: '#5d5a52',
    skyBottom: '#c3a980',
    fog: '#9d8d72',
    fogDensity: 0.009,
    sun: '#dcc69c',
    sunIntensity: 1.9,
    sunPosition: [56, 28, -96],
    hemiSky: '#c6b593',
    hemiGround: '#4a402c',
    hemiIntensity: 1,
    ground: { low: '#85704c', mid: '#927c53', high: '#9f885c', rock: '#7a6847' },
    accent: '#e7cd9f',
    glowScale: 30,
  },
  {
    skyTop: '#3f4d58',
    skyBottom: '#f6dfb2',
    fog: '#c2b090',
    fogDensity: 0.0072,
    sun: '#ffeec8',
    sunIntensity: 2.6,
    sunPosition: [22, 24, -118],
    hemiSky: '#ffeecb',
    hemiGround: '#40382a',
    hemiIntensity: 1.1,
    ground: { low: '#6b6242', mid: '#7b7150', high: '#8b7e57', rock: '#6f664c' },
    accent: '#fff0c8',
    glowScale: 64,
  },
]
