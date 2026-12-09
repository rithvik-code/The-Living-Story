import { useSyncExternalStore } from 'react'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import type { Shot } from '../../../lib/camera/sample'
import { worldUI, worldState } from '../../../lib/afterEden/afterEdenStore'
import { AFTER_EDEN_CHAPTERS } from '../../../data/afterEden'
import { CainScene, LineageScene, NoahScene, BabelScene, InteriorScene } from './worlds'

/** Stable progress source for the camera: the current movement's local scroll. */
const local = () => worldState.local

const SHOTS: Shot[][] = [
  // 0 — the world after Eden: out of the garden and into open country
  [
    { at: 0, position: [0, 26, 96], target: [0, 4, -34], fov: 56 },
    { at: 0.55, position: [-10, 15, 54], target: [6, 3, -34], fov: 53 },
    { at: 1, position: [14, 8, 24], target: [6, 3, -34], fov: 49 },
  ],
  // 1 — two brothers
  [
    { at: 0, position: [13, 5.4, 8], target: [2, 1.8, -15], fov: 50 },
    { at: 0.55, position: [7, 4.2, -1], target: [1.8, 1.7, -15], fov: 46 },
    { at: 1, position: [4.6, 3.1, -7], target: [1.7, 1.6, -15.4], fov: 43 },
  ],
  // 2 — the offerings
  [
    { at: 0, position: [0, 4.6, -3], target: [-2, 1.6, -20], fov: 48 },
    { at: 0.5, position: [-4.4, 3.2, -10], target: [-5, 1.6, -19.4], fov: 44 },
    { at: 1, position: [2.4, 3, -11], target: [4, 1.5, -20], fov: 44 },
  ],
  // 3 — the warning
  [
    { at: 0, position: [1.6, 3.8, -4], target: [0.6, 1.9, -14], fov: 46 },
    { at: 0.6, position: [0.6, 2.9, -8], target: [0.4, 1.8, -14.6], fov: 42 },
    { at: 1, position: [0.2, 2.5, -11], target: [0.3, 1.7, -15], fov: 40 },
  ],
  // 4 — the field
  [
    { at: 0, position: [9, 3.4, -6], target: [2, 1.4, -16], fov: 46 },
    { at: 0.55, position: [15, 4.2, -9], target: [2, 1, -16], fov: 48 },
    { at: 1, position: [23, 6.5, -14], target: [1, 0.6, -16], fov: 52 },
  ],
  // 5 — the consequences
  [
    { at: 0, position: [5, 3.4, -8], target: [0.3, 1.7, -14], fov: 45 },
    { at: 0.5, position: [11, 6, 2], target: [-2, 2, -20], fov: 48 },
    { at: 1, position: [30, 14, 26], target: [4, 1.6, -30], fov: 54 },
  ],
  // 6 — the generations
  [
    { at: 0, position: [6, 5.4, 22], target: [0, 3, -40], fov: 52 },
    { at: 0.5, position: [2, 4.4, 4], target: [0, 3.4, -60], fov: 48 },
    { at: 1, position: [0, 6.5, -18], target: [0, 3.4, -110], fov: 48 },
  ],
  // 7 — Henoch and Noe
  [
    { at: 0, position: [-16, 4.6, -70], target: [-6, 4, -98], fov: 48 },
    { at: 0.5, position: [-12, 4.2, -86], target: [-6.5, 6, -98], fov: 44 },
    { at: 1, position: [-10, 6.4, -92], target: [0, 6, -168], fov: 48 },
  ],
  // 8 — the world before the flood
  [
    { at: 0, position: [0, 10, 54], target: [0, 5, -40], fov: 54 },
    { at: 0.5, position: [24, 8, 26], target: [0, 5, -46], fov: 52 },
    { at: 1, position: [40, 7, 10], target: [-10, 5, -60], fov: 50 },
  ],
  // 9 — Noah
  [
    { at: 0, position: [11, 4.6, 4], target: [6, 2, -16], fov: 48 },
    { at: 0.5, position: [7.4, 3.4, -8], target: [6, 1.9, -16], fov: 44 },
    { at: 1, position: [6, 2.8, -12], target: [6, 1.8, -16.2], fov: 41 },
  ],
  // 10 — the ark
  [
    { at: 0, position: [40, 10, 16], target: [0, 6, -34], fov: 54 },
    { at: 0.5, position: [44, 16, -34], target: [0, 8, -34], fov: 52 },
    { at: 1, position: [30, 22, -76], target: [0, 7, -34], fov: 50 },
  ],
  // 11 — the animals
  [
    { at: 0, position: [20, 5.5, 6], target: [4, 4, -26], fov: 50 },
    { at: 0.5, position: [14, 4.4, -8], target: [2, 4, -30], fov: 47 },
    { at: 1, position: [10, 4, -16], target: [0, 6, -34], fov: 46 },
  ],
  // 12 — the rain
  [
    { at: 0, position: [52, 16, 34], target: [0, 8, -34], fov: 55 },
    { at: 0.55, position: [34, 22, -6], target: [0, 9, -34], fov: 53 },
    { at: 1, position: [0, 26, 48], target: [0, 7, -34], fov: 56 },
  ],
  // 13 — inside the ark
  [
    { at: 0, position: [0, 4.4, 16], target: [0, 3.8, -14], fov: 58 },
    { at: 0.5, position: [2.4, 4, 8], target: [-1.6, 3.4, -16], fov: 56 },
    { at: 1, position: [0, 3.7, 2], target: [0, 3.2, -18], fov: 54 },
  ],
  // 14 — the waters recede
  [
    { at: 0, position: [34, 15, -66], target: [0, 8, -40], fov: 52 },
    { at: 0.5, position: [20, 12, -52], target: [0, 10, -36], fov: 48 },
    { at: 1, position: [8, 13, -34], target: [0, 14, -34], fov: 46 },
  ],
  // 15 — the covenant
  [
    { at: 0, position: [0, 12, 46], target: [0, 10, -34], fov: 52 },
    { at: 0.55, position: [-16, 22, 24], target: [0, 24, -120], fov: 56 },
    { at: 1, position: [0, 34, 8], target: [0, 64, -240], fov: 62 },
  ],
  // 16 — the city
  [
    { at: 0, position: [96, 14, 46], target: [0, 12, -80], fov: 54 },
    { at: 0.5, position: [66, 9, 10], target: [0, 16, -84], fov: 50 },
    { at: 1, position: [44, 8, -18], target: [0, 14, -84], fov: 48 },
  ],
  // 17 — the tower
  [
    { at: 0, position: [30, 6, -34], target: [0, 22, -84], fov: 55 },
    { at: 0.5, position: [18, 9, -48], target: [0, 26, -84], fov: 52 },
    { at: 1, position: [8, 14, -58], target: [0, 32, -84], fov: 50 },
  ],
  // 18 — the confusion
  [
    { at: 0, position: [0, 34, 3], target: [0, 14, -84], fov: 52 },
    { at: 0.55, position: [6, 30, -14], target: [0, 16, -84], fov: 50 },
    { at: 1, position: [0, 26, -34], target: [0, 20, -84], fov: 48 },
  ],
  // 19 — the dispersion
  [
    { at: 0, position: [0, 54, 20], target: [0, 8, -84], fov: 56 },
    { at: 0.55, position: [0, 92, 44], target: [0, 4, -96], fov: 58 },
    { at: 1, position: [0, 136, 92], target: [0, 0, -110], fov: 60 },
  ],
  // 20 — the story of a promise
  [
    { at: 0, position: [0, 18, 30], target: [0, 26, -140], fov: 54 },
    { at: 0.55, position: [0, 24, 44], target: [12, 34, -220], fov: 56 },
    { at: 1, position: [0, 30, 56], target: [22, 44, -260], fov: 58 },
  ],
]

function ChapterCamera({ index }: { index: number }) {
  useCinematicCamera(SHOTS[index], { parallax: 0.42, drift: 0.16, progress: local })
  return null
}

/** The scroll-driven world: four environments, twenty-one framings. */
export function WorldStory() {
  const chapter = useSyncExternalStore(worldUI.subscribe, () => worldUI.get().chapter, () => 0)
  const safe = Math.min(20, Math.max(0, chapter))
  const entry = AFTER_EDEN_CHAPTERS[safe]
  const act = entry.act

  return (
    <>
      {act === 0 || act === 1 ? <CainScene mood={entry.mood} /> : null}
      {act === 2 ? <LineageScene mood={entry.mood} /> : null}
      {act === 3 && safe !== 13 ? <NoahScene mood={entry.mood} /> : null}
      {act === 3 && safe === 13 ? <InteriorScene /> : null}
      {act === 4 ? <BabelScene mood={entry.mood} /> : null}
      <ChapterCamera key={safe} index={safe} />
    </>
  )
}
