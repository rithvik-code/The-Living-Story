import { createStore } from '../store'
import { setPageScrollEnabled } from '../scroll/ScrollProvider'
import {
  EXODUS_CHAPTERS,
  EXODUS_DISCOVERY_BY_ID,
  type ExodusWorld,
} from '../../data/exodus'
import { EXODUS_PROFILES, type ExodusProfileId } from '../../data/exodusPeople'

export const EXODUS_LAST = EXODUS_CHAPTERS.length - 1

/** Per-frame data for Exodus 1–6. Written by scroll, read in useFrame. */
export const worldState = {
  chapter: 0,
  /** 0 → 1 within the active chapter */
  local: 0,
  elapsed: 0,
  exploreWorld: 'egypt' as ExodusWorld,
}

/** Movement input shared between the DOM controls and the first-person camera. */
export const walkInput = {
  forward: 0,
  right: 0,
  run: false,
}

export type ExodusPanel =
  | 'none'
  | 'scripture'
  | 'theology'
  | 'timeline'
  | 'family'
  | 'map'
  | 'journey'
  | 'name'
  | ExodusProfileId

export interface ExodusUIState {
  chapter: number
  started: boolean
  explore: boolean
  tutorial: boolean
  chrome: boolean
  reading: boolean
  panel: ExodusPanel
  paused: boolean
  replay: number
  soundOpen: boolean
}

export const worldUI = createStore<ExodusUIState>({
  chapter: 0,
  started: false,
  explore: false,
  tutorial: false,
  chrome: true,
  reading: false,
  panel: 'none',
  paused: false,
  replay: 0,
  soundOpen: false,
})

export function setChapter(chapter: number): void {
  const next = Math.min(EXODUS_LAST, Math.max(0, chapter))
  if (worldUI.get().chapter === next) return
  worldUI.set({ ...worldUI.get(), chapter: next })
}

export function patchWorld(patch: Partial<ExodusUIState>): void {
  worldUI.set({ ...worldUI.get(), ...patch })
}

let tutorialSeen = false

export function setExplore(explore: boolean): void {
  const showTutorial = explore && !tutorialSeen
  setHover(null)
  if (explore) {
    tutorialSeen = true
    const chapter = worldUI.get().chapter
    worldState.exploreWorld = EXODUS_CHAPTERS[chapter]?.world ?? 'egypt'
  }
  patchWorld({
    explore,
    panel: 'none',
    tutorial: showTutorial,
    ...(explore ? { started: true } : {}),
  })
  document.body.classList.toggle('is-exploring', explore)
  document.body.style.overflow = explore ? 'hidden' : ''
  setPageScrollEnabled(!explore)
}

export function setReading(reading: boolean): void {
  patchWorld({ reading, panel: 'none', ...(reading ? { tutorial: false } : {}) })
  document.body.style.overflow = reading || worldUI.get().explore ? 'hidden' : ''
  setPageScrollEnabled(!reading && !worldUI.get().explore)
}

export function openPanel(panel: ExodusPanel): void {
  const current = worldUI.get()
  patchWorld({ panel: current.panel === panel ? 'none' : panel })
}

export function closePanel(): void {
  patchWorld({ panel: 'none' })
}

export function isProfilePanel(panel: ExodusPanel): panel is ExodusProfileId {
  return panel !== 'none' && panel in EXODUS_PROFILES
}

/* ---------- Discoveries ---------- */

export const discoveryStore = createStore<string | null>(null)

export function openDiscovery(id: string): void {
  discoveryStore.set(EXODUS_DISCOVERY_BY_ID[id] ? id : null)
}

export function closeDiscovery(): void {
  discoveryStore.set(null)
}

export function currentDiscovery() {
  const id = discoveryStore.get()
  return id ? EXODUS_DISCOVERY_BY_ID[id] ?? null : null
}

/* ---------- Hover label for hotspots ---------- */

export const hoverStore = createStore<string | null>(null)
export function setHover(id: string | null): void {
  if (hoverStore.get() === id) return
  hoverStore.set(id)
}

/* ---------- Family tree selection ---------- */

export const familyStore = createStore<string | null>('moses')

export function focusPerson(id: string | null): void {
  familyStore.set(id)
}

/* ---------- Map selection ---------- */

export const mapStore = createStore<string | null>(null)

export function focusLocation(id: string | null): void {
  mapStore.set(id)
}

/* ---------- Journey step ---------- */

export const journeyStore = createStore<number>(0)

export function focusJourney(order: number): void {
  journeyStore.set(Math.max(0, order))
}
