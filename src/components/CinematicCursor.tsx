import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useSyncExternalStore } from 'react'
import { cursorStore, resetCursor, setCursor } from '../lib/interaction/cursorStore'

/**
 * A directed cursor: a small gold point inside a lagging ring, with a label
 * that appears when the interface has something to say.
 */
export function CinematicCursor() {
  const { mode, label } = useSyncExternalStore(cursorStore.subscribe, cursorStore.get, cursorStore.get)
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine) return
    setMounted(true)
    document.body.dataset.customCursor = 'on'

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ringPos = { ...target }
    let frame = 0

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX
      target.y = event.clientY
      if (dot.current) {
        dot.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      }
      if (!ring.current) return
      const tagged = event.target instanceof Element ? event.target.closest('[data-cursor]') : null
      if (tagged && tagged.getAttribute('data-cursor')) {
        setCursor('hover', tagged.getAttribute('data-cursor') ?? '', 'dom')
      } else {
        resetCursor('dom')
      }
    }

    const onLeave = (event: MouseEvent) => {
      if (event.relatedTarget === null) {
        if (ring.current) ring.current.style.opacity = '0'
        if (dot.current) dot.current.style.opacity = '0'
      }
    }

    const onEnter = () => {
      if (ring.current) ring.current.style.opacity = '1'
      if (dot.current) dot.current.style.opacity = '1'
    }

    const loop = () => {
      const ease = reduced ? 1 : 0.16
      ringPos.x += (target.x - ringPos.x) * ease
      ringPos.y += (target.y - ringPos.y) * ease
      if (ring.current) {
        ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
      }
      frame = window.requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseout', onLeave)
    document.addEventListener('mouseover', onEnter)
    frame = window.requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseout', onLeave)
      document.removeEventListener('mouseover', onEnter)
      window.cancelAnimationFrame(frame)
      delete document.body.dataset.customCursor
      setMounted(false)
      setCursor('default', '', 'dom')
    }
  }, [])

  useEffect(() => {
    if (!mounted) return
    document.body.dataset.cursorMode = mode
  }, [mounted, mode])

  if (!mounted) return null

  return createPortal(
    <div className="cursor" data-mode={mode} aria-hidden="true">
      <div className="cursor__ring" ref={ring}>
        <span className="cursor__label">{label}</span>
      </div>
      <div className="cursor__dot" ref={dot} />
    </div>,
    document.body,
  )
}
