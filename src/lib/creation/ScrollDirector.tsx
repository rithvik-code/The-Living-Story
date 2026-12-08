import { useEffect } from 'react'
import { worldState, setDay, uiStore } from './uiStore'

/**
 * Turns the document scroll into "which day is on screen" plus a local
 * 0 → 1 progress for that day. Uses one rAF loop, no scroll listeners
 * fighting with Lenis.
 */
export function ScrollDirector() {
  useEffect(() => {
    let frame = 0
    let lastDay = -1
    const start = performance.now()

    const tick = () => {
      const height = window.innerHeight || 1
      const scroll = window.scrollY
      const day = Math.min(7, Math.max(0, Math.floor(scroll / height)))
      const local = Math.min(1, Math.max(0, scroll / height - day))

      worldState.day = day
      worldState.local = local
      worldState.elapsed = (performance.now() - start) / 1000

      if (day !== lastDay) {
        lastDay = day
        setDay(day)
      }

      if (!uiStore.get().started && scroll > 10) {
        uiStore.set({ ...uiStore.get(), started: true })
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return null
}
