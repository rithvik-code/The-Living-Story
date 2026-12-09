import { useSyncExternalStore } from 'react'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import type { Shot } from '../../../lib/camera/sample'
import { edenUI, edenWorld } from '../../../lib/eden/edenStore'
import { GardenWorld } from '../world/GardenWorld'

/** Stable progress source for the camera: the current chapter's local scroll. */
const edenLocal = () => edenWorld.local

const SHOTS: Shot[][] = [
  // I — the gate: descending out of mist into the garden
  [
    { at: 0, position: [0, 34, 96], target: [0, 4, -30], fov: 56 },
    { at: 0.6, position: [-4, 20, 62], target: [0, 3, -30], fov: 52 },
    { at: 1, position: [0, 10, 34], target: [0, 4, -28], fov: 48 },
  ],
  // II — the rivers
  [
    { at: 0, position: [-28, 5.4, 22], target: [0, 1.4, -26], fov: 50 },
    { at: 0.5, position: [-8, 4.2, 16], target: [-2, 1.2, -26], fov: 48 },
    { at: 1, position: [16, 4.8, 20], target: [2, 1.4, -28], fov: 46 },
  ],
  // III — Adam
  [
    { at: 0, position: [4.6, 3.8, 8], target: [0.2, 1.9, -12], fov: 48 },
    { at: 0.55, position: [2.2, 3.2, 1], target: [0, 1.8, -12.5], fov: 44 },
    { at: 1, position: [0.8, 2.7, -3.2], target: [0, 1.6, -12.5], fov: 41 },
  ],
  // IV — Eve
  [
    { at: 0, position: [-4.8, 3.8, 7], target: [1.4, 1.9, -12], fov: 48 },
    { at: 0.55, position: [-2.4, 3.2, 0], target: [1.6, 1.8, -12.5], fov: 44 },
    { at: 1, position: [-0.8, 2.7, -3.4], target: [1.6, 1.6, -12.5], fov: 41 },
  ],
  // V — the two trees
  [
    { at: 0, position: [0, 6.2, 12], target: [-1, 4.6, -34], fov: 52 },
    { at: 0.5, position: [-2.6, 4.4, -9], target: [1, 4.8, -34], fov: 46 },
    { at: 0.78, position: [1.6, 4.6, -14], target: [6, 5.6, -32], fov: 44 },
    { at: 1, position: [3.4, 4.4, -17], target: [9, 6.6, -34], fov: 42 },
  ],
  // VI — the serpent
  [
    { at: 0, position: [8, 3.4, -8], target: [9, 4.4, -34], fov: 46 },
    { at: 0.6, position: [8.2, 2.9, -12], target: [9, 4.8, -34], fov: 42 },
    { at: 1, position: [8.4, 2.7, -15], target: [9, 5.2, -34], fov: 40 },
  ],
  // VII — the fall
  [
    { at: 0, position: [0, 2.4, -4], target: [0, 1.6, -16], fov: 44 },
    { at: 0.5, position: [0.4, 1.9, -8], target: [2, 2.2, -22], fov: 42 },
    { at: 1, position: [1.6, 2.6, -12], target: [5, 3.2, -28], fov: 40 },
  ],
  // VIII — the expulsion
  [
    { at: 0, position: [-1, 3.4, -10], target: [-6, 3.4, -44], fov: 44 },
    { at: 0.55, position: [0, 6.5, 4], target: [-2, 3, -52], fov: 46 },
    { at: 1, position: [0, 12, 30], target: [0, 2, -58], fov: 48 },
  ],
  // IX — the promise
  [
    { at: 0, position: [0, 4, 8], target: [6, 6, -60], fov: 46 },
    { at: 0.55, position: [0, 5.4, 12], target: [10, 12, -80], fov: 48 },
    { at: 1, position: [0, 7, 16], target: [16, 20, -110], fov: 50 },
  ],
]

function ChapterCamera({ index }: { index: number }) {
  useCinematicCamera(SHOTS[index], { parallax: 0.45, drift: 0.18, progress: edenLocal })
  return null
}

/** The scroll-driven garden: one world, nine framings. */
export function GardenStory() {
  const chapter = useSyncExternalStore(edenUI.subscribe, () => edenUI.get().chapter, () => 0)
  const safe = Math.min(8, Math.max(0, chapter))

  return (
    <>
      <GardenWorld mood={safe} />
      <ChapterCamera key={safe} index={safe} />
    </>
  )
}
