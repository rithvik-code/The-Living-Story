import { useEffect } from 'react'
import { worldState, worldUI, setChapter, JOSEPH_LAST } from './josephStore'

/**
 * Turns document scroll into "which chapter of Genesis 37–50 is on screen"
 * plus a local 0 → 1 progress. One rAF loop, no scroll listeners.
 */
export function JosephScrollDirector() {
  useEffect(() => {
    let frame = 0
    let last = -1
    const start = performance.now()

    const tick = () => {
      const ui = worldUI.get()
      if (!ui.explore && !ui.reading) {
        const height = window.innerHeight || 1
        const scroll = window.scrollY
        const chapter = Math.min(JOSEPH_LAST, Math.max(0, Math.floor(scroll / height)))
        const local = Math.min(1, Math.max(0, scroll / height - chapter))

        worldState.chapter = chapter
        worldState.local = local

        if (chapter !== last) {
          last = chapter
          setChapter(chapter)
        }

        if (!worldUI.get().started && scroll > 10) {
          worldUI.set({ ...worldUI.get(), started: true })
        }
      }
      worldState.elapsed = (performance.now() - start) / 1000

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return null
}
