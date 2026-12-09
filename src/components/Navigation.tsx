import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SECTIONS } from '../data/sections'
import { scrollToSection } from '../lib/scroll/ScrollProvider'
import { useAudio } from '../lib/audio/AudioProvider'
import { SoundControl } from './SoundControl'

const PRIMARY = [
  { id: 'explore', label: 'Explore the Bible', href: 'foundations' },
  { id: 'characters', label: 'Characters', href: 'characters' },
  { id: 'stories', label: 'Stories', href: 'genesis' },
  { id: 'timeline', label: 'Timeline', href: 'timeline' },
  { id: 'places', label: 'Places', href: 'places' },
  { id: 'scripture', label: 'Scripture', href: 'foundations' },
]

/**
 * Minimal navigation. It fades into the film, then becomes legible on scroll.
 */
export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('threshold')
  const [notice, setNotice] = useState('')
  const audio = useAudio()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const targets = document.querySelectorAll('[data-section]')
    if (!targets.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.getAttribute('data-section') ?? '')
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 3200)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    audio.play('click')
    if (id === 'genesis') {
      window.location.hash = 'genesis'
      return
    }
    const exists = document.getElementById(id)
    if (exists && !SECTIONS.find((section) => section.id === id)?.forthcoming) {
      scrollToSection(id)
      return
    }
    setNotice('This chapter is being written. Part One builds the world it will live in.')
    scrollToSection('foundations')
  }

  return (
    <>
      <header className="nav" data-scrolled={scrolled} data-open={open}>
        <a
          className="nav__mark"
          href="#threshold"
          onClick={(event) => {
            event.preventDefault()
            setOpen(false)
            audio.play('click')
            scrollToSection('threshold')
          }}
          aria-label="The Living Story — return to the threshold"
          data-cursor="Threshold"
        >
          <span className="nav__mark-title">The Living Story</span>
          <span className="nav__mark-sub">A Catholic Bible Experience</span>
        </a>

        <nav aria-label="Primary">
          <ul className="nav__links">
            {PRIMARY.map((item) => (
              <li key={item.id}>
                <a
                  className="nav__link"
                  href={`#${item.href}`}
                  aria-current={
                    active === (item.id === 'explore' ? 'foundations' : item.id) ? 'true' : undefined
                  }
                  onClick={(event) => {
                    event.preventDefault()
                    go(item.href)
                  }}
                  data-cursor={item.label}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <SoundControl />
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="living-story-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="living-story-menu"
            className="menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.22, 0.61, 0.24, 1] }}
          >
            {PRIMARY.map((item, index) => (
              <motion.a
                key={item.id}
                className="menu__link"
                href={`#${item.href}`}
                onClick={(event) => {
                  event.preventDefault()
                  go(item.href)
                }}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * index + 0.08, duration: 0.55 }}
              >
                {item.label}
                <small>{String(index + 1).padStart(2, '0')}</small>
              </motion.a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <p className="sr-only" role="status" aria-live="polite">
        {notice}
      </p>
    </>
  )
}
