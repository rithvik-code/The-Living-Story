import { createStore } from '../store'

export type CursorMode = 'default' | 'hover' | 'active' | 'drag'

export type CursorSource = 'dom' | 'scene'

export interface CursorState {
  mode: CursorMode
  label: string
  /** Which layer owns the cursor, so they do not fight over it. */
  source: CursorSource
}

export const cursorStore = createStore<CursorState>({ mode: 'default', label: '', source: 'dom' })

export function setCursor(mode: CursorMode, label = '', source: CursorSource = 'dom'): void {
  const current = cursorStore.get()
  if (current.mode === mode && current.label === label && current.source === source) return
  cursorStore.set({ mode, label, source })
}

export function resetCursor(source: CursorSource = 'dom'): void {
  if (cursorStore.get().source !== source) return
  setCursor('default', '', source)
}
