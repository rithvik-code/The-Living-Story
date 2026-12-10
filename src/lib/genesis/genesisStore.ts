/**
 * A very small store for the Genesis index. It mirrors the world stores of the
 * other experiences so the page can be driven by keyboard and by hash links.
 */

export type GenesisTab = 'stories' | 'people' | 'places' | 'time' | 'themes' | 'scripture'

export interface GenesisIndexState {
  tab: GenesisTab
  chapter: number
  reading: number | null
  catholic: boolean
  movement: string | null
  placed: boolean
}

const initial: GenesisIndexState = {
  tab: 'stories',
  chapter: 1,
  reading: null,
  catholic: false,
  movement: null,
  placed: false,
}

let state: GenesisIndexState = initial
const listeners = new Set<() => void>()

const emit = () => {
  for (const listener of listeners) listener()
}

export const genesisIndex = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  get(): GenesisIndexState {
    return state
  },
  set(patch: Partial<GenesisIndexState>) {
    state = { ...state, ...patch }
    emit()
  },
}

export const setTab = (tab: GenesisTab) => {
  genesisIndex.set({ tab })
  if (typeof window !== 'undefined') history.replaceState(null, '', '#genesis-complete')
}

export const setChapter = (chapter: number) => genesisIndex.set({ chapter })

export const openReading = (chapter: number, catholic = false) => {
  genesisIndex.set({ reading: chapter, chapter, catholic })
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('genesis.last-chapter', String(chapter))
    } catch {
      /* a blocked storage must not break the page */
    }
  }
}

export const closeReading = () => {
  genesisIndex.set({ reading: null, catholic: false })
  if (typeof window !== 'undefined' && /^#genesis-complete\/\d+$/.test(window.location.hash)) {
    history.replaceState(null, '', '#genesis-complete')
  }
}

export const setCatholic = (catholic: boolean) => genesisIndex.set({ catholic })

export const beginMovement = (id: string) => genesisIndex.set({ movement: id })

export const endMovement = () => genesisIndex.set({ movement: null })

export const lastReadChapter = (): number | null => {
  if (typeof window === 'undefined') return null
  try {
    const value = Number(localStorage.getItem('genesis.last-chapter'))
    return Number.isFinite(value) && value >= 1 && value <= 50 ? value : null
  } catch {
    return null
  }
}
