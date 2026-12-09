import { useSyncExternalStore } from 'react'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import type { Shot } from '../../../lib/camera/sample'
import { worldUI, worldState } from '../../../lib/jacob/jacobStore'
import { JACOB_CHAPTERS } from '../../../data/jacob'
import {
  CanaanScene,
  HuntScene,
  HouseScene,
  RoadScene,
  BethelScene,
  HaranScene,
  JabbokScene,
  SeirScene,
} from './worlds'

/** Stable progress source for the camera: the current chapter's local scroll. */
const local = () => worldState.local

/** Three framings per chapter, keyed by chapter index. */
const SHOTS: Record<number, Shot[]> = {
  // 0 — the promise passes to Isaac: the wide land at first light
  0: [
    { at: 0, position: [0, 22, 92], target: [4, 4, -34], fov: 56 },
    { at: 0.5, position: [-34, 46, 58], target: [10, 2, -70], fov: 58 },
    { at: 1, position: [-8, 82, 26], target: [26, -4, -120], fov: 60 },
  ],
  // 1 — the title, over the household and the grazing land
  1: [
    { at: 0, position: [0, 26, 44], target: [0, 6, -60], fov: 55 },
    { at: 0.5, position: [22, 32, 30], target: [-6, 5, -90], fov: 57 },
    { at: 1, position: [6, 40, 18], target: [-18, 8, -120], fov: 59 },
  ],
  // 2 — Isaac prays: the camp, the tents, the open sky
  2: [
    { at: 0, position: [14, 8, 8], target: [0, 2, -22], fov: 50 },
    { at: 0.55, position: [7, 5, -6], target: [-1, 1.8, -18], fov: 45 },
    { at: 1, position: [12, 18, 10], target: [0, 6, -60], fov: 54 },
  ],
  // 3 — two nations in the womb: interior shadow, no depiction
  3: [
    { at: 0, position: [0, 4.4, 4], target: [0, 2, -20], fov: 48 },
    { at: 0.5, position: [-10, 8, -2], target: [0, 2.4, -26], fov: 50 },
    { at: 1, position: [-4, 16, 8], target: [0, 3, -40], fov: 54 },
  ],
  // 4 — the birth: two small figures in the morning
  4: [
    { at: 0, position: [16, 7, 4], target: [4, 1.4, -22], fov: 48 },
    { at: 0.55, position: [8, 3.6, -10], target: [4.4, 1.2, -22], fov: 43 },
    { at: 1, position: [2, 2.8, -15], target: [4.4, 1.2, -22], fov: 40 },
  ],
  // 5 — Esau, a man of the field
  5: [
    { at: 0, position: [18, 9, 8], target: [0, 2, -24], fov: 52 },
    { at: 0.5, position: [9, 4.4, -8], target: [-1, 1.6, -20], fov: 46 },
    { at: 1, position: [22, 16, -2], target: [0, 2, -60], fov: 54 },
  ],
  // 6 — the pottage: fire, hunger, a bargain
  6: [
    { at: 0, position: [10, 5, 2], target: [0, 1.8, -20], fov: 47 },
    { at: 0.55, position: [4, 3.2, -10], target: [0, 1.5, -20], fov: 43 },
    { at: 1, position: [-6, 7, -4], target: [0, 2, -24], fov: 46 },
  ],
  // 7 — the famine, and Gerar
  7: [
    { at: 0, position: [-12, 8, 14], target: [-26, 2, -46], fov: 52 },
    { at: 0.55, position: [-2, 6, -2], target: [-10, 1.8, -30], fov: 48 },
    { at: 1, position: [18, 16, 2], target: [16, 2, -70], fov: 54 },
  ],
  // 8 — the wells: dug, disputed, renamed
  8: [
    { at: 0, position: [14, 7, 6], target: [0, 1.6, -22], fov: 49 },
    { at: 0.5, position: [5, 3.6, -8], target: [-1, 1.4, -22], fov: 44 },
    { at: 1, position: [20, 12, 2], target: [6, 2, -54], fov: 52 },
  ],
  // 9 — Beersheba: an altar, a well, a night promise
  9: [
    { at: 0, position: [10, 6, 2], target: [0, 1.6, -22], fov: 47 },
    { at: 0.5, position: [0, 12, 12], target: [0, 5, -50], fov: 52 },
    { at: 1, position: [0, 32, 26], target: [0, 4, -120], fov: 58 },
  ],
  // 10 — the blessing: the old man, the tent, the lie
  10: [
    { at: 0, position: [12, 5.4, 6], target: [0, 2, -26], fov: 49 },
    { at: 0.55, position: [4, 3.2, -10], target: [0, 1.7, -25], fov: 44 },
    { at: 1, position: [-8, 6, -14], target: [0, 2, -28], fov: 47 },
  ],
  // 11 — Esau's cry: outside the tent, the ground empty
  11: [
    { at: 0, position: [8, 5, 8], target: [-2, 1.6, -24], fov: 48 },
    { at: 0.55, position: [16, 9, 2], target: [2, 1.4, -34], fov: 51 },
    { at: 1, position: [26, 18, -2], target: [6, 0, -80], fov: 55 },
  ],
  // 12 — Jacob leaves: the road, and no way back
  12: [
    { at: 0, position: [-8, 4.6, -6], target: [4, 1.8, -28], fov: 47 },
    { at: 0.5, position: [-18, 10, 4], target: [4, 3, -70], fov: 52 },
    { at: 1, position: [-30, 26, 20], target: [6, 2, -140], fov: 58 },
  ],
  // 13 — the stone, and the sunset
  13: [
    { at: 0, position: [10, 5, 4], target: [0, 1.6, -20], fov: 48 },
    { at: 0.55, position: [4, 2.8, -10], target: [0, 1.2, -22], fov: 43 },
    { at: 1, position: [0, 10, 8], target: [0, 10, -50], fov: 52 },
  ],
  // 14 — the ladder: from the ground to the top of the sky
  14: [
    { at: 0, position: [8, 4, 8], target: [0, 12, -42], fov: 50 },
    { at: 0.5, position: [2, 24, 6], target: [0, 46, -46], fov: 56 },
    { at: 1, position: [-6, 52, 18], target: [0, 96, -56], fov: 62 },
  ],
  // 15 — the stone set up, oil poured, the vow
  15: [
    { at: 0, position: [7, 3.4, -8], target: [0, 1.4, -22], fov: 45 },
    { at: 0.55, position: [12, 8, 2], target: [0, 2.2, -30], fov: 49 },
    { at: 1, position: [18, 18, 8], target: [0, 4, -60], fov: 54 },
  ],
  // 16 — Haran: the well, the flocks, Rachel
  16: [
    { at: 0, position: [18, 8, 8], target: [4, 2, -28], fov: 50 },
    { at: 0.55, position: [10, 4, -12], target: [4, 1.6, -26], fov: 45 },
    { at: 1, position: [22, 12, 0], target: [8, 2, -56], fov: 52 },
  ],
  // 17 — Leah and Rachel: the household, not a romance
  17: [
    { at: 0, position: [10, 5, 4], target: [0, 2, -24], fov: 48 },
    { at: 0.5, position: [4, 6, -8], target: [2, 2, -26], fov: 46 },
    { at: 1, position: [-6, 12, 4], target: [4, 2, -40], fov: 51 },
  ],
  // 18 — the children: a camp that keeps growing
  18: [
    { at: 0, position: [18, 9, 10], target: [0, 2, -26], fov: 51 },
    { at: 0.55, position: [8, 5, -8], target: [0, 1.6, -26], fov: 46 },
    { at: 1, position: [24, 20, 6], target: [4, 2, -70], fov: 55 },
  ],
  // 19 — the flocks and the wealth
  19: [
    { at: 0, position: [-16, 8, 8], target: [-4, 2, -30], fov: 50 },
    { at: 0.55, position: [-24, 14, -6], target: [-6, 2, -40], fov: 52 },
    { at: 1, position: [-10, 26, 10], target: [0, 2, -90], fov: 56 },
  ],
  // 20 — the secret departure
  20: [
    { at: 0, position: [10, 5, 2], target: [-2, 1.6, -26], fov: 47 },
    { at: 0.5, position: [-6, 8, 6], target: [-14, 3, -50], fov: 51 },
    { at: 1, position: [-18, 20, 16], target: [-8, 2, -110], fov: 56 },
  ],
  // 21 — the witness heap
  21: [
    { at: 0, position: [12, 6, 4], target: [0, 1.6, -24], fov: 48 },
    { at: 0.55, position: [4, 3.4, -10], target: [0, 1.2, -22], fov: 43 },
    { at: 1, position: [16, 12, -4], target: [0, 2, -50], fov: 52 },
  ],
  // 22 — Mahanaim: the camps of God, and fear
  22: [
    { at: 0, position: [14, 7, 6], target: [0, 2, -26], fov: 50 },
    { at: 0.55, position: [6, 4, -8], target: [0, 1.8, -22], fov: 45 },
    { at: 1, position: [18, 16, 4], target: [0, 3, -60], fov: 54 },
  ],
  // 23 — the struggle: water, shadow, one figure of light
  23: [
    { at: 0, position: [8, 4, 6], target: [-1, 1.8, -20], fov: 47 },
    { at: 0.5, position: [4, 2.6, -10], target: [-1, 1.6, -20], fov: 42 },
    { at: 1, position: [-6, 6, -6], target: [-1, 1.8, -22], fov: 45 },
  ],
  // 24 — the new name, and the sunrise
  24: [
    { at: 0, position: [8, 3.6, -8], target: [0, 1.6, -22], fov: 44 },
    { at: 0.5, position: [0, 7, 4], target: [0, 3, -34], fov: 49 },
    { at: 1, position: [0, 22, 18], target: [0, 4, -100], fov: 56 },
  ],
  // 25 — the reunion: Esau runs
  25: [
    { at: 0, position: [16, 8, 8], target: [0, 2, -22], fov: 50 },
    { at: 0.5, position: [8, 4, -6], target: [0, 1.7, -20], fov: 45 },
    { at: 1, position: [0, 14, 6], target: [0, 2, -60], fov: 53 },
  ],
  // 26 — the parting: two roads
  26: [
    { at: 0, position: [-8, 6, 0], target: [-20, 2, -40], fov: 50 },
    { at: 0.55, position: [8, 10, -4], target: [20, 2, -60], fov: 53 },
    { at: 1, position: [0, 28, 22], target: [0, 2, -120], fov: 58 },
  ],
  // 27 — Dinah: the town at a distance, the family in grief
  27: [
    { at: 0, position: [22, 10, 16], target: [6, 2, -30], fov: 52 },
    { at: 0.55, position: [30, 16, 4], target: [14, 2, -50], fov: 55 },
    { at: 1, position: [40, 26, -6], target: [18, 2, -80], fov: 58 },
  ],
  // 28 — return to Bethel: the stone, the household, the name
  28: [
    { at: 0, position: [14, 7, 6], target: [0, 2, -24], fov: 50 },
    { at: 0.5, position: [6, 4, -8], target: [0, 1.6, -22], fov: 45 },
    { at: 1, position: [0, 18, 6], target: [0, 6, -50], fov: 54 },
  ],
  // 29 — Rachel on the road
  29: [
    { at: 0, position: [10, 4.6, 2], target: [0, 1.6, -24], fov: 47 },
    { at: 0.55, position: [4, 3, -8], target: [0, 1.4, -22], fov: 43 },
    { at: 1, position: [-14, 10, 6], target: [0, 1, -50], fov: 53 },
  ],
  // 30 — the burial, and the red hills of Seir
  30: [
    { at: 0, position: [0, 8, 8], target: [0, 2, -30], fov: 50 },
    { at: 0.55, position: [-18, 18, 4], target: [-36, 4, -70], fov: 55 },
    { at: 1, position: [-30, 34, 20], target: [-40, 2, -120], fov: 59 },
  ],
  // 31 — the house of Israel: rise above the twelve branches
  31: [
    { at: 0, position: [0, 6, 2], target: [0, 2, -30], fov: 48 },
    { at: 0.55, position: [0, 26, 22], target: [0, 2, -80], fov: 55 },
    { at: 1, position: [0, 64, 58], target: [0, -2, -180], fov: 61 },
  ],
}

function ChapterCamera({ index }: { index: number }) {
  useCinematicCamera(SHOTS[index] ?? SHOTS[0], { parallax: 0.4, drift: 0.14, progress: local })
  return null
}

const AT = (index: number) => JACOB_CHAPTERS[index]

/** The scroll-driven world: eight environments, thirty-two framings. */
export function WorldStory() {
  const chapter = useSyncExternalStore(worldUI.subscribe, () => worldUI.get().chapter, () => 0)
  const safe = Math.min(31, Math.max(0, chapter))
  const entry = AT(safe)
  const world = entry.world

  return (
    <>
      {world === 'canaan' ? <CanaanScene mood={entry.mood} /> : null}
      {world === 'hunt' ? <HuntScene mood={entry.mood} /> : null}
      {world === 'house' ? <HouseScene mood={entry.mood} /> : null}
      {world === 'road' ? <RoadScene mood={entry.mood} /> : null}
      {world === 'bethel' ? <BethelScene mood={entry.mood} /> : null}
      {world === 'haran' ? <HaranScene mood={entry.mood} /> : null}
      {world === 'jabbok' ? <JabbokScene mood={entry.mood} /> : null}
      {world === 'seir' ? <SeirScene mood={entry.mood} /> : null}
      <ChapterCamera key={safe} index={safe} />
    </>
  )
}
