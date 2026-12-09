import { createStore } from '../store'
import {
  WORLD_DISCOVERY_BY_ID,
  GENEALOGY_BY_ID,
  AFTER_EDEN_CHAPTERS,
  type WorldDiscovery,
  type WorldKey,
} from '../../data/afterEden'

/** Per-frame data for the world after Eden. Written by scroll, read in useFrame. */
export const worldState = {
  chapter: 0,
  /** 0 → 1 within the active chapter */
  local: 0,
  elapsed: 0,
  /** Which environment exploration is walking in. */
  exploreWorld: 'cain' as WorldKey,
  /** True when the walk starts inside the ark (movement XIII). */
  exploreInterior: false,
}

/** Movement input shared between the DOM controls and the first-person camera. */
export const walkInput = {
  forward: 0,
  right: 0,
  run: false,
}

export type WorldPanel =
  | 'none'
  | 'scripture'
  | 'theology'
  | 'timeline'
  | 'genealogy'
  | 'map'
  | 'cain'
  | 'abel'
  | 'noah'
  | 'enoch'

export interface WorldUIState {
  chapter: number
  started: boolean
  explore: boolean
  tutorial: boolean
  chrome: boolean
  reading: boolean
  panel: WorldPanel
  paused: boolean
  replay: number
  soundOpen: boolean
}

export const worldUI = createStore<WorldUIState>({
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
  const next = Math.min(20, Math.max(0, chapter))
  if (worldUI.get().chapter === next) return
  worldUI.set({ ...worldUI.get(), chapter: next })
}

export function patchWorld(patch: Partial<WorldUIState>): void {
  worldUI.set({ ...worldUI.get(), ...patch })
}

let tutorialSeen = false

export function setExplore(explore: boolean): void {
  const showTutorial = explore && !tutorialSeen
  if (explore) {
    tutorialSeen = true
    const chapter = worldUI.get().chapter
    worldState.exploreWorld = AFTER_EDEN_CHAPTERS[chapter]?.world ?? 'cain'
    worldState.exploreInterior = chapter === 13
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

export function openPanel(panel: WorldPanel): void {
  const current = worldUI.get()
  patchWorld({ panel: current.panel === panel ? 'none' : panel })
}

export function closePanel(): void {
  patchWorld({ panel: 'none' })
}

/* ---------- Discoveries ---------- */

export const discoveryStore = createStore<string | null>(null)

export function openDiscovery(id: string): void {
  discoveryStore.set(WORLD_DISCOVERY_BY_ID[id] ? id : null)
}

export function closeDiscovery(): void {
  discoveryStore.set(null)
}

export function currentDiscovery(): WorldDiscovery | null {
  const id = discoveryStore.get()
  return id ? WORLD_DISCOVERY_BY_ID[id] ?? null : null
}

/* ---------- Hover label for hotspots ---------- */

export const hoverStore = createStore<string | null>(null)

export function setHover(id: string | null): void {
  if (hoverStore.get() === id) return
  hoverStore.set(id)
}

/* ---------- Genealogy selection ---------- */

export const genealogyStore = createStore<string | null>('adam')

export function focusGeneration(id: string): void {
  genealogyStore.set(GENEALOGY_BY_ID[id] ? id : null)
}

/* ---------- Map selection ---------- */

export const mapStore = createStore<string | null>(null)

export function focusLocation(id: string | null): void {
  mapStore.set(id)
}
