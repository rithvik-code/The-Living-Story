import { useSyncExternalStore } from 'react'
import { useCinematicCamera } from '../../../lib/camera/useCinematicCamera'
import type { Shot } from '../../../lib/camera/sample'
import { worldUI, worldState } from '../../../lib/exodus/exodusStore'
import { EXODUS_CHAPTERS, type ExodusWorld } from '../../../data/exodus'
import {
  EgyptSettlementScene,
  PalaceScene,
  LabourScene,
  NileScene,
  MidianScene,
  RoadScene,
  HorebScene,
  BushScene,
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

const SHOTS: Record<ExodusWorld, Shot[][]> = {
  egypt: [
    shot(
      [0, 24, 92], [8, 3, -44], 56,
      [-34, 46, 58], [14, 2, -74], 58,
      [-8, 78, 28], [20, -2, -116], 60,
    ),
    shot(
      [16, 9, 10], [0, 2, -30], 50,
      [8, 4.6, -8], [2, 1.8, -30], 45,
      [22, 16, 2], [0, 2, -62], 54,
    ),
    shot(
      [10, 6, 2], [0, 1.8, -28], 47,
      [2, 3.6, -12], [0, 1.6, -30], 43,
      [-8, 14, 10], [0, 2, -56], 53,
    ),
  ],
  palace: [
    shot(
      [18, 9, 12], [0, 3, -32], 52,
      [6, 5, -8], [0, 2.6, -34], 46,
      [20, 18, 4], [0, 4, -72], 55,
    ),
    shot(
      [0, 6, 8], [0, 3, -42], 49,
      [-24, 12, 2], [0, 3, -52], 52,
      [-6, 30, 24], [0, 2, -122], 58,
    ),
    shot(
      [8, 4.4, -12], [0, 2.4, -36], 45,
      [3, 3, -20], [0, 2.2, -34], 41,
      [-8, 8, -10], [0, 2.6, -40], 46,
    ),
  ],
  labour: [
    shot(
      [22, 11, 12], [0, 3, -40], 52,
      [8, 5, -8], [0, 2.6, -38], 47,
      [24, 18, 2], [0, 3, -76], 55,
    ),
    shot(
      [-16, 7, 6], [-4, 2.4, -38], 49,
      [-30, 14, -4], [-8, 2, -48], 52,
      [-10, 26, 16], [0, 2, -104], 57,
    ),
    shot(
      [6, 3.8, -14], [0, 1.8, -38], 44,
      [0, 5, -8], [0, 2.6, -44], 47,
      [14, 11, -2], [0, 2, -60], 51,
    ),
  ],
  nile: [
    shot(
      [16, 8, 12], [-12, 2, -32], 52,
      [0, 4.4, 4], [-18, 1, -30], 47,
      [-10, 20, 16], [-10, 2, -84], 55,
    ),
    shot(
      [-8, 4.6, 0], [-20, 1.4, -26], 46,
      [-18, 6, -4], [-24, 1.2, -28], 44,
      [8, 16, 10], [-10, 2, -70], 54,
    ),
    shot(
      [4, 3.4, -10], [-20, 1, -27], 43,
      [-4, 4, -16], [-16, 1, -28], 44,
      [14, 10, -2], [-8, 2, -52], 50,
    ),
  ],
  midian: [
    shot(
      [18, 9, 10], [2, 2, -34], 52,
      [8, 4.4, -8], [-2, 1.6, -34], 46,
      [26, 16, 0], [4, 2, -66], 54,
    ),
    shot(
      [-14, 6, 4], [-2, 1.8, -30], 48,
      [-26, 10, -4], [-8, 1.4, -34], 51,
      [-8, 22, 14], [-4, 2, -94], 56,
    ),
    shot(
      [12, 4, -6], [0, 1.6, -32], 46,
      [4, 2.6, -18], [0, 1.2, -32], 42,
      [-6, 9, -8], [0, 1.4, -34], 46,
    ),
  ],
  horeb: [
    shot(
      [18, 10, 10], [10, 6, -70], 54,
      [0, 8, 2], [14, 9, -84], 50,
      [30, 28, 12], [20, 11, -108], 58,
    ),
    shot(
      [-16, 6, 6], [0, 2, -34], 48,
      [-28, 14, -4], [8, 6, -62], 52,
      [-6, 26, 18], [16, 10, -100], 57,
    ),
    shot(
      [8, 5, -6], [0, 1.8, -32], 45,
      [2, 4, -16], [12, 5, -56], 48,
      [18, 16, 0], [20, 10, -90], 54,
    ),
  ],
  bush: [
    shot(
      [4, 4.2, 8], [-3, 2.2, -28], 46,
      [2, 2.8, -6], [2, 1.8, -28], 42,
      [-6, 10, 8], [2, 2.2, -38], 50,
    ),
    shot(
      [2, 3.2, -6], [2, 2.2, -28], 44,
      [-4, 4.4, -8], [2, 2, -28], 43,
      [-8, 12, 2], [2, 2, -38], 49,
    ),
    shot(
      [6, 2.6, -16], [2, 2, -28], 41,
      [-2, 3.6, -14], [2, 1.8, -27], 42,
      [10, 8, -8], [2, 2, -34], 46,
    ),
  ],
  road: [
    shot(
      [18, 8, 10], [0, 2, -34], 52,
      [6, 4.4, -8], [0, 1.6, -34], 46,
      [26, 16, 0], [4, 2, -72], 54,
    ),
    shot(
      [-14, 6, 4], [-2, 1.8, -32], 48,
      [-26, 10, -4], [-8, 1.4, -36], 51,
      [-8, 22, 14], [-4, 2, -96], 56,
    ),
    shot(
      [6, 3.6, -10], [0, 1.4, -32], 44,
      [0, 4.6, -16], [0, 2, -36], 45,
      [10, 8, -6], [0, 2, -48], 49,
    ),
  ],
}

function ChapterCamera({ chapter }: { chapter: number }) {
  const entry = EXODUS_CHAPTERS[Math.min(EXODUS_CHAPTERS.length - 1, Math.max(0, chapter))]
  const group = SHOTS[entry?.world ?? 'egypt'] ?? SHOTS.egypt
  const choose = group[(entry?.mood ?? 0) % group.length] ?? group[0]
  useCinematicCamera(choose, { parallax: 0.4, drift: 0.14, progress: local })
  return null
}

/** The scroll-driven world: eight environments and thirty-five framings. */
export function WorldStory() {
  const chapter = useSyncExternalStore(worldUI.subscribe, () => worldUI.get().chapter, () => 0)
  const safe = Math.min(EXODUS_CHAPTERS.length - 1, Math.max(0, chapter))
  const entry = EXODUS_CHAPTERS[safe]
  const world = entry.world

  return (
    <>
      {world === 'egypt' ? <EgyptSettlementScene mood={entry.mood} /> : null}
      {world === 'palace' ? <PalaceScene mood={entry.mood} /> : null}
      {world === 'labour' ? <LabourScene mood={entry.mood} /> : null}
      {world === 'nile' ? <NileScene mood={entry.mood} /> : null}
      {world === 'midian' ? <MidianScene mood={entry.mood} /> : null}
      {world === 'horeb' ? <HorebScene mood={entry.mood} /> : null}
      {world === 'bush' ? <BushScene mood={entry.mood} /> : null}
      {world === 'road' ? <RoadScene mood={entry.mood} /> : null}
      <ChapterCamera chapter={safe} />
    </>
  )
}
