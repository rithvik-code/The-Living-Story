/** Deterministic value noise. Cheap, seeded, no dependencies. */
export type Noise2D = (x: number, z: number) => number

function hash(x: number, z: number, seed: number): number {
  let h = x * 374761393 + z * 668265263 + seed * 1442695040888963407
  h = (h ^ (h >> 13)) * 1274126177
  h = h ^ (h >> 16)
  return (h & 0x7fffffff) / 0x7fffffff
}

const smooth = (t: number) => t * t * (3 - 2 * t)

export function makeNoise(seed = 1): Noise2D {
  return (x: number, z: number) => {
    const xi = Math.floor(x)
    const zi = Math.floor(z)
    const xf = x - xi
    const zf = z - zi
    const u = smooth(xf)
    const v = smooth(zf)

    const a = hash(xi, zi, seed)
    const b = hash(xi + 1, zi, seed)
    const c = hash(xi, zi + 1, seed)
    const d = hash(xi + 1, zi + 1, seed)

    return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v
  }
}

export function fbm(noise: Noise2D, x: number, z: number, octaves = 4): number {
  let value = 0
  let amplitude = 0.5
  let frequency = 1
  let total = 0
  for (let i = 0; i < octaves; i += 1) {
    value += noise(x * frequency, z * frequency) * amplitude
    total += amplitude
    amplitude *= 0.5
    frequency *= 2.03
  }
  return value / total
}
