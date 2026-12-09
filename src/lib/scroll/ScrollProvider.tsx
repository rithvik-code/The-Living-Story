import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState } from './scrollState'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

let activeLenis: Lenis | null = null

interface ScrollProviderProps {
  children: ReactNode
}

/**
 * Owns smooth scrolling and keeps ScrollTrigger in sync with Lenis.
 * With reduced motion the native scroll is kept, but scroll progress is still
 * tracked so the camera can hold a calm, fixed framing.
 */
export function ScrollProvider({ children }: ScrollProviderProps) {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        scrollState.progress = max > 0 ? Math.min(1, window.scrollY / max) : 0
      }
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
      const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400)
      return () => {
        window.removeEventListener('scroll', onScroll)
        window.clearTimeout(refresh)
      }
    }

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      smoothWheel: true,
      syncTouch: false,
    })

    lenis.on('scroll', (event: unknown) => {
      const next = event as { progress?: number; velocity?: number }
      scrollState.progress = typeof next.progress === 'number' ? next.progress : 0
      scrollState.velocity = typeof next.velocity === 'number' ? next.velocity : 0
      ScrollTrigger.update()
    })

    activeLenis = lenis
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 500)

    return () => {
      window.clearTimeout(refreshTimer)
      gsap.ticker.remove(raf)
      activeLenis = null
      lenis.destroy()
    }
  }, [reduced])

  return <>{children}</>
}

export function setPageScrollEnabled(enabled: boolean): void {
  if (!activeLenis) return
  if (enabled) activeLenis.start()
  else activeLenis.stop()
}

export function scrollToSection(id: string, immediate = false): void {
  const target = document.getElementById(id)
  if (!target) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (activeLenis) {
    activeLenis.scrollTo(target, { duration: reduced || immediate ? 0 : 1.7, offset: 0, immediate })
    return
  }
  target.scrollIntoView({ behavior: reduced || immediate ? 'auto' : 'smooth', block: 'start' })
}
