import { createStore } from '../store'
import {
  ABRAHAM_CHAPTERS,
  ABRAHAM_DISCOVERY_BY_ID,
  type AbrahamWorld,
} from '../../data/abraham'
import { ABRAHAM_PROFILES, type AbrahamProfileId } from '../../data/abrahamPeople'

export const ABRAHAM_LAST = ABRAHAM_CHAPTERS.length - 1

/** Per-frame data for Genesis 12–25. Written by scroll, read in useFrame. */
export const worldState = {
  chapter: 0,
  /** 0 → 1 within the active chapter */
  local: 0,
  elapsed: 0,
  exploreWorld: 'mesopotamia' as AbrahamWorld,
}

/** Movement input shared between the DOM controls and the first-person camera. */
export const walkInput = {
  forward: 0,
  right: 0,
  run: false,
}

export type AbrahamPanel =
  | 'none'
  | 'scripture'
  | 'theology'
  | 'timeline'
  | 'family'
  | 'map'
  | 'journey'
  | AbrahamProfileId

export interface AbrahamUIState {
  chapter: number
  started: boolean
  explore: boolean
  tutorial: boolean
  chrome: boolean
  reading: boolean
  panel: AbrahamPanel
  paused: boolean
  replay: number
  soundOpen: boolean
}

export const worldUI = createStore<AbrahamUIState>({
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
  const next = Math.min(ABRAHAM_LAST, Math.max(0, chapter))
  if (worldUI.get().chapter === next) return
  worldUI.set({ ...worldUI.get(), chapter: next })
}

export function patchWorld(patch: Partial<AbrahamUIState>): void {
  worldUI.set({ ...worldUI.get(), ...patch })
}

let tutorialSeen = false

export function setExplore(explore: boolean): void {
  const showTutorial = explore && !tutorialSeen
  if (explore) {
    tutorialSeen = true
    const chapter = worldUI.get().chapter
    worldState.exploreWorld = ABRAHAM_CHAPTERS[chapter]?.world ?? 'mesopotamia'
  }
  patchWorld({
    explore,
    panel: 'none',
    tutorial: showTutorial,
    ...(explore ? { started: true } : {}),
  })
  document.body.classList.toggle('is-exploring', explore)
  document.body.style.overflow = explore ? 'hidden' : ''
}

export function setReading(reading: boolean): void {
  patchWorld({ reading, panel: 'none', ...(reading ? { tutorial: false } : {}) })
  document.body.style.overflow = reading || worldUI.get().explore ? 'hidden' : ''
}

export function openPanel(panel: AbrahamPanel): void {
  const current = worldUI.get()
  patchWorld({ panel: current.panel === panel ? 'none' : panel })
}

export function closePanel(): void {
  patchWorld({ panel: 'none' })
}

export function isProfilePanel(panel: AbrahamPanel): panel is AbrahamProfileId {
  return panel !== 'none' && panel in ABRAHAM_PROFILES
}

/* ---------- Discoveries ---------- */

export const discoveryStore = createStore<string | null>(null)

export function openDiscovery(id: string): void {
  discoveryStore.set(ABRAHAM_DISCOVERY_BY_ID[id] ? id : null)
}

export function closeDiscovery(): void {
  discoveryStore.set(null)
}

export function currentDiscovery() {
  const id = discoveryStore.get()
  return id ? ABRAHAM_DISCOVERY_BY_ID[id] ?? null : null
}

/* ---------- Hover label for hotspots ---------- */

export const hoverStore = createStore<string | null>(null)

export function setHover(id: string | null): void {
  if (hoverStore.get() === id) return
  hoverStore.set(id)
}

/* ---------- Family tree selection ---------- */

export const familyStore = createStore<string | null>('abraham')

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
  journeyStore.set(Math.max(0, Math.min(14, order)))
}
