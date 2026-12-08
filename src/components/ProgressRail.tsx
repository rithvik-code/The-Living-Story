import { useEffect, useState } from 'react'
import { SECTIONS } from '../data/sections'
import { scrollToSection } from '../lib/scroll/ScrollProvider'
import { useAudio } from '../lib/audio/AudioProvider'

const BUILT = ['threshold', 'foundations', 'chamber']

/**
 * A quiet index of the film. Right edge, no chrome, no numbers shouting.
 */
export function ProgressRail() {
  const [active, setActive] = useState('threshold')
  const audio = useAudio()

  useEffect(() => {
    const targets = document.querySelectorAll('[data-section]')
    if (!targets.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.getAttribute('data-section') ?? '')
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="rail" aria-label="Chapters">
      {SECTIONS.filter((section) => BUILT.includes(section.id)).map((section) => (
        <button
          key={section.id}
          type="button"
          className="rail__item"
          data-active={active === section.id}
          aria-current={active === section.id ? 'step' : undefined}
          onClick={() => {
            audio.play('click')
            scrollToSection(section.id)
          }}
          data-cursor={section.label}
        >
          <span className="rail__word">{section.label}</span>
          <span className="rail__tick" aria-hidden="true" />
        </button>
      ))}
    </nav>
  )
}
