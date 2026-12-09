import { createStore } from '../store'
import { DISCOVERY_BY_ID, type Discovery } from '../../data/eden'

/** Per-frame data for the garden. Written by scroll and movement, read in useFrame. */
export const edenWorld = {
  chapter: 0,
  /** 0 → 1 within the active chapter */
  local: 0,
  elapsed: 0,
}

/** Movement input shared between the DOM controls and the first-person camera. */
export const exploreInput = {
  forward: 0,
  right: 0,
  run: false,
}

export type EdenPanel = 'none' | 'scripture' | 'theology' | 'timeline' | 'adam' | 'eve'

export interface EdenUIState {
  chapter: number
  started: boolean
  explore: boolean
  tutorial: boolean
  chrome: boolean
  reading: boolean
  panel: EdenPanel
  paused: boolean
  replay: number
  soundOpen: boolean
}

export const edenUI = createStore<EdenUIState>({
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
  const next = Math.min(8, Math.max(0, chapter))
  if (edenUI.get().chapter === next) return
  edenUI.set({ ...edenUI.get(), chapter: next })
}

export function patchEden(patch: Partial<EdenUIState>): void {
  edenUI.set({ ...edenUI.get(), ...patch })
}

let tutorialSeen = false

export function setExplore(explore: boolean): void {
  const showTutorial = explore && !tutorialSeen
  if (explore) tutorialSeen = true
  patchEden({ explore, panel: 'none', tutorial: showTutorial, ...(explore ? {} : { tutorial: false }) })
  document.body.classList.toggle('is-exploring', explore)
  document.body.style.overflow = explore ? 'hidden' : ''
  if (explore) patchEden({ started: true })
}

export function setEdenReading(reading: boolean): void {
  patchEden({ reading, panel: 'none', ...(reading ? { tutorial: false } : {}) })
  document.body.style.overflow = reading || edenUI.get().explore ? 'hidden' : ''
}

export function openEdenPanel(panel: EdenPanel): void {
  const current = edenUI.get()
  patchEden({ panel: current.panel === panel ? 'none' : panel, explore: current.panel === panel ? current.explore : false })
}

/* ---------- Discoveries ---------- */

export const discoveryStore = createStore<string | null>(null)

export function openDiscovery(id: string): void {
  discoveryStore.set(DISCOVERY_BY_ID[id] ? id : null)
}

export function closeDiscovery(): void {
  discoveryStore.set(null)
}

export function currentDiscovery(): Discovery | null {
  const id = discoveryStore.get()
  return id ? DISCOVERY_BY_ID[id] ?? null : null
}

/* ---------- Hover label for hotspots ---------- */

export const hoverStore = createStore<string | null>(null)

export function setHover(id: string | null): void {
  if (hoverStore.get() === id) return
  hoverStore.set(id)
}
