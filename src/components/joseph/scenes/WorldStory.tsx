import { useSyncExternalStore } from 'react'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import type { Shot } from '../../../lib/camera/sample'
import { worldUI, worldState } from '../../../lib/joseph/josephStore'
import { JOSEPH_CHAPTERS, type JosephWorld } from '../../../data/joseph'
import {
  CanaanScene,
  DothanScene,
  TamarScene,
  PotipharScene,
  PrisonScene,
  PalaceScene,
  GranaryScene,
  GoshenScene,
  GenesisScene,
} from './worlds'

/** Stable progress source for the camera: the current chapter's local scroll. */
const local = () => worldState.local

const s = (
  position: [number, number, number],
  target: [number, number, number],
  fov: number,
): Shot => ({ at: 0, position, target, fov })

const shot = (
  a: [number, number, number],
  at: [number, number, number],
  af: number,
  b: [number, number, number],
  bt: [number, number, number],
  bf: number,
  c: [number, number, number],
  ct: [number, number, number],
  cf: number,
): Shot[] => [
  { ...s(a, at, af), at: 0 },
  { ...s(b, bt, bf), at: 0.5 },
  { ...s(c, ct, cf), at: 1 },
]

const SHOTS: Record<JosephWorld, Shot[][]> = {
  canaan: [
    shot(
      [0, 24, 90], [4, 4, -34], 56,
      [-34, 46, 58], [10, 2, -70], 58,
      [-8, 80, 26], [20, -4, -116], 60,
    ),
    shot(
      [16, 8, 8], [0, 2, -22], 50,
      [8, 4.4, -8], [2, 1.7, -22], 45,
      [22, 14, 2], [0, 2, -56], 54,
    ),
    shot(
      [12, 6, 4], [0, 1.8, -24], 48,
      [4, 3.2, -10], [0, 1.5, -24], 43,
      [-10, 12, 6], [0, 2, -46], 53,
    ),
  ],
  dothan: [
    shot(
      [18, 9, 10], [0, 2, -26], 52,
      [8, 4, -8], [0, 1.6, -26], 46,
      [24, 18, 2], [2, 2, -66], 56,
    ),
    shot(
      [-18, 10, 8], [-10, 0.4, -30], 50,
      [-34, 16, -4], [-16, 1, -46], 54,
      [-18, 26, 20], [-20, 2, -110], 58,
    ),
    shot(
      [10, 4.6, -6], [-8, 1.4, -28], 46,
      [2, 2.8, -18], [-8, 0.6, -28], 41,
      [-2, 8, -12], [-8, 0.4, -30], 45,
    ),
  ],
  tamar: [
    shot(
      [20, 9, 8], [0, 2, -26], 50,
      [8, 4.4, -10], [-2, 1.6, -26], 45,
      [26, 16, 0], [4, 2, -62], 54,
    ),
    shot(
      [-14, 6, 4], [-2, 1.8, -24], 48,
      [-26, 10, -4], [-8, 1.4, -28], 51,
      [-8, 22, 14], [-4, 2, -90], 56,
    ),
    shot(
      [12, 4, -6], [0, 1.6, -28], 46,
      [4, 2.6, -18], [0, 1.2, -28], 42,
      [-6, 9, -8], [0, 1.4, -30], 46,
    ),
  ],
  potiphar: [
    shot(
      [14, 8, 10], [0, 2, -26], 52,
      [7, 4, -8], [0, 1.8, -24], 46,
      [20, 14, 0], [0, 2, -60], 54,
    ),
    shot(
      [0, 4.4, 6], [0, 2, -36], 48,
      [-8, 6, -2], [0, 2.4, -34], 50,
      [8, 12, -8], [0, 3, -48], 53,
    ),
    shot(
      [8, 5, 2], [2, 1.8, -24], 47,
      [4, 3.2, -12], [2, 1.6, -24], 43,
      [-4, 8, -6], [0, 2, -30], 47,
    ),
  ],
  prison: [
    shot(
      [10, 6, 6], [0, 2, -28], 50,
      [4, 3.6, -10], [0, 1.8, -28], 45,
      [16, 12, 0], [0, 2, -60], 54,
    ),
    shot(
      [0, 3.4, -8], [0, 1.8, -34], 45,
      [-12, 8, 4], [0, 2, -36], 49,
      [-6, 18, 10], [0, 2, -80], 55,
    ),
    shot(
      [4, 2.8, -18], [0, 1.6, -32], 42,
      [-4, 4, -16], [0, 1.4, -32], 44,
      [10, 8, -10], [0, 2, -40], 48,
    ),
  ],
  palace: [
    shot(
      [18, 9, 12], [0, 3, -30], 52,
      [6, 5, -10], [0, 2.6, -32], 46,
      [20, 18, 2], [0, 4, -70], 55,
    ),
    shot(
      [0, 6, 8], [0, 3, -40], 49,
      [-24, 12, 2], [0, 3, -50], 52,
      [-6, 30, 24], [0, 2, -120], 58,
    ),
    shot(
      [8, 4.4, -12], [0, 2.4, -34], 45,
      [3, 3, -20], [0, 2.2, -32], 41,
      [-8, 8, -10], [0, 2.6, -38], 46,
    ),
  ],
  granary: [
    shot(
      [20, 10, 12], [0, 3, -34], 52,
      [8, 5, -8], [0, 2.6, -34], 47,
      [24, 18, 0], [0, 3, -70], 55,
    ),
    shot(
      [-16, 7, 6], [-4, 2.4, -34], 49,
      [-30, 14, -4], [-8, 2, -44], 52,
      [-10, 26, 16], [0, 2, -100], 57,
    ),
    shot(
      [6, 3.8, -14], [0, 1.8, -34], 44,
      [0, 5, -8], [0, 2.6, -40], 47,
      [14, 11, -2], [0, 2, -56], 51,
    ),
  ],
  goshen: [
    shot(
      [0, 22, 92], [6, 4, -36], 56,
      [-32, 40, 56], [10, 2, -70], 58,
      [-6, 72, 30], [18, -2, -112], 60,
    ),
    shot(
      [16, 8, 8], [0, 2, -24], 50,
      [8, 4, -8], [0, 1.7, -24], 45,
      [22, 15, 2], [0, 2, -58], 54,
    ),
    shot(
      [10, 5, 0], [0, 1.8, -26], 47,
      [2, 3.4, -12], [0, 1.6, -26], 43,
      [-8, 14, 8], [0, 2, -52], 53,
    ),
  ],
  genesis: [
    shot(
      [0, 10, 22], [0, 2, -30], 52,
      [0, 26, 26], [0, 2, -70], 56,
      [0, 62, 56], [0, -2, -170], 61,
    ),
    shot(
      [0, 4, 6], [0, 1.4, -28], 46,
      [0, 18, 12], [0, 4, -44], 53,
      [0, 44, 30], [0, 10, -90], 59,
    ),
    shot(
      [-10, 6, 4], [0, 1.6, -26], 48,
      [10, 14, 2], [0, 3, -50], 53,
      [0, 34, 34], [0, 8, -120], 59,
    ),
  ],
}

function ChapterCamera({ chapter }: { chapter: number }) {
  const entry = JOSEPH_CHAPTERS[Math.min(JOSEPH_CHAPTERS.length - 1, Math.max(0, chapter))]
  const group = SHOTS[entry?.world ?? 'canaan'] ?? SHOTS.canaan
  const choose = group[(entry?.mood ?? 0) % group.length] ?? group[0]
  useCinematicCamera(choose, { parallax: 0.4, drift: 0.14, progress: local })
  return null
}

/** The scroll-driven world: nine environments and thirty-eight framings. */
export function WorldStory() {
  const chapter = useSyncExternalStore(worldUI.subscribe, () => worldUI.get().chapter, () => 0)
  const safe = Math.min(JOSEPH_CHAPTERS.length - 1, Math.max(0, chapter))
  const entry = JOSEPH_CHAPTERS[safe]
  const world = entry.world

  return (
    <>
      {world === 'canaan' ? <CanaanScene mood={entry.mood} /> : null}
      {world === 'dothan' ? <DothanScene mood={entry.mood} /> : null}
      {world === 'tamar' ? <TamarScene mood={entry.mood} /> : null}
      {world === 'potiphar' ? <PotipharScene mood={entry.mood} /> : null}
      {world === 'prison' ? <PrisonScene mood={entry.mood} /> : null}
      {world === 'palace' ? <PalaceScene mood={entry.mood} /> : null}
      {world === 'granary' ? <GranaryScene mood={entry.mood} /> : null}
      {world === 'goshen' ? <GoshenScene mood={entry.mood} /> : null}
      {world === 'genesis' ? <GenesisScene mood={entry.mood} /> : null}
      <ChapterCamera chapter={safe} />
    </>
  )
}
