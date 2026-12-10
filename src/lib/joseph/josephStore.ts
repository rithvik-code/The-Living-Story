import { createStore } from '../store'
import { setPageScrollEnabled } from '../scroll/ScrollProvider'
import {
  JOSEPH_CHAPTERS,
  JOSEPH_DISCOVERY_BY_ID,
  type JosephWorld,
} from '../../data/joseph'
import { JOSEPH_PROFILES, type JosephProfileId } from '../../data/josephPeople'

export const JOSEPH_LAST = JOSEPH_CHAPTERS.length - 1

/** Per-frame data for Genesis 37–50. Written by scroll, read in useFrame. */
export const worldState = {
  chapter: 0,
  /** 0 → 1 within the active chapter */
  local: 0,
  elapsed: 0,
  exploreWorld: 'canaan' as JosephWorld,
}

/** Movement input shared between the DOM controls and the first-person camera. */
export const walkInput = {
  forward: 0,
  right: 0,
  run: false,
}

export type JosephPanel =
  | 'none'
  | 'scripture'
  | 'theology'
  | 'timeline'
  | 'family'
  | 'map'
  | 'journey'
  | 'tribes'
  | 'genealogy'
  | JosephProfileId

export interface JosephUIState {
  chapter: number
  started: boolean
  explore: boolean
  tutorial: boolean
  chrome: boolean
  reading: boolean
  panel: JosephPanel
  paused: boolean
  replay: number
  soundOpen: boolean
}

export const worldUI = createStore<JosephUIState>({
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
  const next = Math.min(JOSEPH_LAST, Math.max(0, chapter))
  if (worldUI.get().chapter === next) return
  worldUI.set({ ...worldUI.get(), chapter: next })
}

export function patchWorld(patch: Partial<JosephUIState>): void {
  worldUI.set({ ...worldUI.get(), ...patch })
}

let tutorialSeen = false

export function setExplore(explore: boolean): void {
  const showTutorial = explore && !tutorialSeen
  setHover(null)
  if (explore) {
    tutorialSeen = true
    const chapter = worldUI.get().chapter
    worldState.exploreWorld = JOSEPH_CHAPTERS[chapter]?.world ?? 'canaan'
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

export function openPanel(panel: JosephPanel): void {
  const current = worldUI.get()
  patchWorld({ panel: current.panel === panel ? 'none' : panel })
}

export function closePanel(): void {
  patchWorld({ panel: 'none' })
}

export function isProfilePanel(panel: JosephPanel): panel is JosephProfileId {
  return panel !== 'none' && panel in JOSEPH_PROFILES
}

/* ---------- Discoveries ---------- */

export const discoveryStore = createStore<string | null>(null)

export function openDiscovery(id: string): void {
  discoveryStore.set(JOSEPH_DISCOVERY_BY_ID[id] ? id : null)
}

export function closeDiscovery(): void {
  discoveryStore.set(null)
}

export function currentDiscovery() {
  const id = discoveryStore.get()
  return id ? JOSEPH_DISCOVERY_BY_ID[id] ?? null : null
}

/* ---------- Hover label for hotspots ---------- */

export const hoverStore = createStore<string | null>(null)
export function setHover(id: string | null): void {
  if (hoverStore.get() === id) return
  hoverStore.set(id)
}

/* ---------- Family tree selection ---------- */

export const familyStore = createStore<string | null>('joseph')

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
  journeyStore.set(Math.max(0, Math.min(12, order)))
}

/* ---------- Tribe selection ---------- */

export const tribeStore = createStore<string | null>(null)

export function focusTribe(id: string | null): void {
  tribeStore.set(id)
}
