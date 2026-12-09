import { useSyncExternalStore } from 'react'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import type { Shot } from '../../../lib/camera/sample'
import { worldUI, worldState } from '../../../lib/abraham/abrahamStore'
import { ABRAHAM_CHAPTERS } from '../../../data/abraham'
import {
  MesopotamiaScene,
  CanaanScene,
  EgyptScene,
  WildernessScene,
  MamreScene,
  SalemScene,
  StarsScene,
  MoriahScene,
} from './worlds'

/** Stable progress source for the camera: the current chapter's local scroll. */
const local = () => worldState.local

/** Three framings per chapter, keyed by chapter index. */
const SHOTS: Record<number, Shot[]> = {
  // 0 — the camera leaves Babel and rises over the ancient Near East
  0: [
    { at: 0, position: [0, 24, 104], target: [10, 6, -30], fov: 56 },
    { at: 0.5, position: [-40, 54, 66], target: [20, 2, -60], fov: 58 },
    { at: 1, position: [-10, 96, 30], target: [40, -6, -110], fov: 60 },
  ],
  // 1 — the title, over the wide land at night
  1: [
    { at: 0, position: [0, 40, 40], target: [0, 16, -140], fov: 56 },
    { at: 0.5, position: [24, 44, 26], target: [-10, 20, -160], fov: 58 },
    { at: 1, position: [6, 52, 14], target: [-24, 30, -180], fov: 60 },
  ],
  // 2 — the house of Terah: the town and the household
  2: [
    { at: 0, position: [38, 14, 12], target: [22, 2, -56], fov: 52 },
    { at: 0.55, position: [16, 8, -6], target: [1, 1.6, -16], fov: 48 },
    { at: 1, position: [7, 4.4, -6], target: [1, 1.7, -16], fov: 44 },
  ],
  // 3 — the call: away from the settlement, toward the open land
  3: [
    { at: 0, position: [8, 4.6, -4], target: [-2, 1.8, -20], fov: 46 },
    { at: 0.5, position: [-4, 8, 14], target: [0, 4, -70], fov: 50 },
    { at: 1, position: [-14, 22, 34], target: [0, 6, -150], fov: 56 },
  ],
  // 4 — the caravan departs
  4: [
    { at: 0, position: [-4, 4.4, -18], target: [-9, 1.6, -32], fov: 48 },
    { at: 0.5, position: [-16, 6, -22], target: [-8, 1.4, -34], fov: 50 },
    { at: 1, position: [-26, 12, -6], target: [-4, 2, -52], fov: 54 },
  ],
  // 5 — Shechem: the altar in the land
  5: [
    { at: 0, position: [16, 9, 12], target: [0, 2, -22], fov: 52 },
    { at: 0.5, position: [6, 4.4, -8], target: [0, 1.6, -20], fov: 46 },
    { at: 1, position: [2.4, 3, -13], target: [0, 1.4, -20], fov: 43 },
  ],
  // 6 — Bethel and Hai
  6: [
    { at: 0, position: [20, 10, 6], target: [8, 3, -30], fov: 52 },
    { at: 0.55, position: [14, 6, -14], target: [9, 2, -32], fov: 48 },
    { at: 1, position: [22, 16, -22], target: [0, 2, -60], fov: 54 },
  ],
  // 7 — the promise of the land
  7: [
    { at: 0, position: [0, 8, 16], target: [0, 4, -60], fov: 50 },
    { at: 0.5, position: [0, 30, 34], target: [0, 6, -120], fov: 56 },
    { at: 1, position: [0, 56, 52], target: [0, 2, -180], fov: 60 },
  ],
  // 8 — the famine road down to Egypt
  8: [
    { at: 0, position: [-8, 6, 18], target: [-20, 2, -40], fov: 50 },
    { at: 0.5, position: [-24, 12, 4], target: [-40, 0, -70], fov: 54 },
    { at: 1, position: [-36, 20, -12], target: [-52, -2, -100], fov: 58 },
  ],
  // 9 — Egypt
  9: [
    { at: 0, position: [-10, 8, 12], target: [-22, 2, -48], fov: 52 },
    { at: 0.55, position: [-4, 5, -6], target: [-3.4, 1.6, -17], fov: 46 },
    { at: 1, position: [18, 12, -24], target: [16, 2, -50], fov: 52 },
  ],
  // 10 — the strife
  10: [
    { at: 0, position: [-14, 8, 6], target: [-2, 2, -24], fov: 50 },
    { at: 0.5, position: [10, 7, -6], target: [0, 1.8, -26], fov: 48 },
    { at: 1, position: [22, 12, -14], target: [0, 1.4, -34], fov: 52 },
  ],
  // 11 — the separation
  11: [
    { at: 0, position: [2, 4.6, -6], target: [-2, 1.8, -16], fov: 46 },
    { at: 0.5, position: [10, 8, -4], target: [4, 1.4, -18], fov: 48 },
    { at: 1, position: [24, 16, -8], target: [12, 0, -60], fov: 54 },
  ],
  // 12 — the renewed promise
  12: [
    { at: 0, position: [-2, 4, -6], target: [-2, 2, -18], fov: 46 },
    { at: 0.55, position: [0, 14, 10], target: [0, 4, -60], fov: 52 },
    { at: 1, position: [0, 34, 26], target: [0, 2, -140], fov: 58 },
  ],
  // 13 — Melchizedek: bread and wine
  13: [
    { at: 0, position: [10, 5, 2], target: [0, 1.8, -22], fov: 48 },
    { at: 0.5, position: [5, 3.4, -10], target: [1, 1.7, -21], fov: 45 },
    { at: 1, position: [2, 2.8, -14], target: [0, 1.5, -22], fov: 42 },
  ],
  // 14 — a priest for ever
  14: [
    { at: 0, position: [3, 3.4, -12], target: [0, 1.6, -22], fov: 44 },
    { at: 0.55, position: [6, 9, 0], target: [0, 2, -24], fov: 48 },
    { at: 1, position: [0, 26, 16], target: [0, 2, -50], fov: 54 },
  ],
  // 15 — the stars
  15: [
    { at: 0, position: [0, 3.6, -2], target: [0, 2.2, -16], fov: 48 },
    { at: 0.5, position: [0, 9, 6], target: [0, 40, -50], fov: 54 },
    { at: 1, position: [0, 18, 14], target: [0, 80, -60], fov: 60 },
  ],
  // 16 — the covenant
  16: [
    { at: 0, position: [0, 3.4, -8], target: [0, 1.6, -22], fov: 46 },
    { at: 0.55, position: [8, 6, -12], target: [0, 1.4, -28], fov: 48 },
    { at: 1, position: [0, 22, 10], target: [0, 2, -40], fov: 54 },
  ],
  // 17 — Hagar at the spring
  17: [
    { at: 0, position: [14, 6, 4], target: [0, 1.6, -20], fov: 50 },
    { at: 0.5, position: [6, 3.6, -8], target: [0, 1.6, -16], fov: 46 },
    { at: 1, position: [2.8, 2.8, -11], target: [0, 1.5, -16], fov: 43 },
  ],
  // 18 — Ishmael
  18: [
    { at: 0, position: [10, 4.4, -8], target: [2, 1.2, -18], fov: 46 },
    { at: 0.55, position: [6, 3, -12], target: [2, 1, -18], fov: 43 },
    { at: 1, position: [12, 8, 2], target: [2, 1, -24], fov: 48 },
  ],
  // 19 — the new names
  19: [
    { at: 0, position: [6, 3.6, -6], target: [0, 1.7, -14], fov: 46 },
    { at: 0.55, position: [0, 6, 2], target: [0, 2, -18], fov: 48 },
    { at: 1, position: [-6, 12, 10], target: [0, 3, -30], fov: 52 },
  ],
  // 20 — the sign of the covenant
  20: [
    { at: 0, position: [-10, 5, 2], target: [-6, 2, -26], fov: 48 },
    { at: 0.55, position: [-2, 8, -2], target: [0, 2, -26], fov: 50 },
    { at: 1, position: [12, 14, 4], target: [0, 2, -34], fov: 52 },
  ],
  // 21 — three men at Mamre
  21: [
    { at: 0, position: [14, 7, 6], target: [0, 1.8, -22], fov: 50 },
    { at: 0.5, position: [8, 4.4, -8], target: [4, 1.7, -20], fov: 46 },
    { at: 1, position: [4, 3.4, -12], target: [4, 1.6, -20], fov: 43 },
  ],
  // 22 — the announcement
  22: [
    { at: 0, position: [8, 4, -10], target: [0, 1.6, -22], fov: 46 },
    { at: 0.55, position: [2, 3.4, -16], target: [-3, 1.6, -25], fov: 43 },
    { at: 1, position: [10, 6, -4], target: [-2, 2, -26], fov: 48 },
  ],
  // 23 — the intercession
  23: [
    { at: 0, position: [6, 3.6, -8], target: [0, 1.8, -18], fov: 46 },
    { at: 0.55, position: [16, 10, 2], target: [6, 1.4, -40], fov: 50 },
    { at: 1, position: [26, 22, 16], target: [10, 0, -100], fov: 56 },
  ],
  // 24 — Sodom: seen at a distance
  24: [
    { at: 0, position: [10, 6, 4], target: [4, 2, -30], fov: 50 },
    { at: 0.55, position: [18, 12, -2], target: [12, 2, -60], fov: 53 },
    { at: 1, position: [30, 20, -12], target: [26, 4, -120], fov: 56 },
  ],
  // 25 — the birth of Isaac
  25: [
    { at: 0, position: [12, 8, 8], target: [0, 2, -30], fov: 52 },
    { at: 0.55, position: [6, 4, -10], target: [0, 1.6, -22], fov: 46 },
    { at: 1, position: [2, 2.6, -16], target: [0, 1.4, -22], fov: 42 },
  ],
  // 26 — Hagar sent away
  26: [
    { at: 0, position: [12, 6, 2], target: [0, 1.8, -20], fov: 50 },
    { at: 0.55, position: [8, 4, -10], target: [2, 1.4, -20], fov: 46 },
    { at: 1, position: [16, 10, 6], target: [4, 1, -30], fov: 50 },
  ],
  // 27 — the road to Moriah
  27: [
    { at: 0, position: [-10, 8, 10], target: [-2, 3, -24], fov: 50 },
    { at: 0.55, position: [-4, 5, -10], target: [0, 2, -28], fov: 46 },
    { at: 1, position: [8, 14, -6], target: [0, 6, -60], fov: 52 },
  ],
  // 28 — the test
  28: [
    { at: 0, position: [8, 4.6, -16], target: [0, 2, -30], fov: 46 },
    { at: 0.55, position: [4, 3.4, -22], target: [0, 1.8, -30], fov: 43 },
    { at: 1, position: [10, 6, -24], target: [4, 1, -34], fov: 45 },
  ],
  // 29 — the oath
  29: [
    { at: 0, position: [4, 4, -22], target: [0, 2, -32], fov: 45 },
    { at: 0.55, position: [0, 12, 0], target: [0, 4, -50], fov: 52 },
    { at: 1, position: [0, 34, 24], target: [0, 4, -120], fov: 58 },
  ],
  // 30 — Sarah, and the cave
  30: [
    { at: 0, position: [4, 4, -8], target: [-6, 1.6, -24], fov: 48 },
    { at: 0.55, position: [-6, 3.4, -18], target: [-14, 1.4, -34], fov: 45 },
    { at: 1, position: [-18, 10, -6], target: [-6, 1, -44], fov: 52 },
  ],
  // 31 — Rebekah at the well
  31: [
    { at: 0, position: [18, 7, 6], target: [7, 2, -26], fov: 50 },
    { at: 0.55, position: [12, 4.4, -14], target: [8, 1.6, -25], fov: 46 },
    { at: 1, position: [10, 3.2, -20], target: [8, 1.4, -25], fov: 43 },
  ],
  // 32 — the promise continues
  32: [
    { at: 0, position: [0, 6, 4], target: [0, 2, -30], fov: 48 },
    { at: 0.55, position: [0, 24, 20], target: [0, 2, -80], fov: 54 },
    { at: 1, position: [0, 62, 56], target: [0, 0, -180], fov: 60 },
  ],
}

function ChapterCamera({ index }: { index: number }) {
  useCinematicCamera(SHOTS[index] ?? SHOTS[0], { parallax: 0.4, drift: 0.14, progress: local })
  return null
}

const AT = (index: number) => ABRAHAM_CHAPTERS[index]

/** The scroll-driven world: eight environments, thirty-three framings. */
export function WorldStory() {
  const chapter = useSyncExternalStore(worldUI.subscribe, () => worldUI.get().chapter, () => 0)
  const safe = Math.min(32, Math.max(0, chapter))
  const entry = AT(safe)
  const world = entry.world

  return (
    <>
      {world === 'mesopotamia' ? <MesopotamiaScene mood={entry.mood} /> : null}
      {world === 'canaan' ? <CanaanScene mood={entry.mood} /> : null}
      {world === 'egypt' ? <EgyptScene mood={entry.mood} /> : null}
      {world === 'wilderness' ? <WildernessScene mood={entry.mood} /> : null}
      {world === 'mamre' ? <MamreScene mood={entry.mood} /> : null}
      {world === 'salem' ? <SalemScene mood={entry.mood} /> : null}
      {world === 'stars' ? <StarsScene mood={entry.mood} /> : null}
      {world === 'moriah' ? <MoriahScene mood={entry.mood} /> : null}
      <ChapterCamera key={safe} index={safe} />
    </>
  )
}
