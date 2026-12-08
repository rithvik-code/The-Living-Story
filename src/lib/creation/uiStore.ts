import { createStore } from '../store'

/**
 * Mutable per-frame data for the render loop. Written by the scroll director,
 * read by the camera and scene components. No React renders.
 */
export const worldState = {
  /** 0 = opening, 1–7 = the days */
  day: 0,
  /** 0 → 1 across the active day */
  local: 0,
  /** seconds since the experience started */
  elapsed: 0,
}

export interface UIState {
  day: number
  started: boolean
  /** Cinematic mode hides the interface. */
  chrome: boolean
  reading: boolean
  panel: 'none' | 'scripture' | 'context'
  paused: boolean
  /** Bumped by the replay control. */
  replay: number
  helpOpen: boolean
}

export const uiStore = createStore<UIState>({
  day: 0,
  started: false,
  chrome: true,
  reading: false,
  panel: 'none',
  paused: false,
  replay: 0,
  helpOpen: false,
})

export function setDay(day: number): void {
  if (uiStore.get().day === day) return
  uiStore.set({ ...uiStore.get(), day })
}

export function patchUI(patch: Partial<UIState>): void {
  uiStore.set({ ...uiStore.get(), ...patch })
}

export function togglePanel(panel: 'scripture' | 'context'): void {
  const current = uiStore.get()
  patchUI({ panel: current.panel === panel ? 'none' : panel })
}

export function setReading(reading: boolean): void {
  patchUI({ reading, panel: 'none' })
  document.body.classList.toggle('is-reading', reading)
  document.body.style.overflow = reading ? 'hidden' : ''
}
