import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CREATION_DAYS } from '../../data/creation'
import { patchUI, uiStore, setReading, togglePanel } from '../../lib/creation/uiStore'
import { useCreationAudio } from '../../lib/audio/CreationAudioProvider'
import { scrollToDay, replayScene } from './controls'

const DAY_LABELS = ['Opening', 'Light', 'Sky', 'Land', 'Stars', 'Life', 'Man', 'Rest']

export function CreationHUD() {
  const state = useSyncExternalStore(uiStore.subscribe, uiStore.get, uiStore.get)
  const audio = useCreationAudio()
  const [soundOpen, setSoundOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const fill = useRef<HTMLDivElement>(null)
  const day = CREATION_DAYS[Math.min(7, Math.max(0, state.day))]

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (fill.current) {
        const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0
        fill.current.style.transform = `scaleX(${ratio})`
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const current = uiStore.get()
      if (event.key === 'Escape') {
        if (current.reading) setReading(false)
        else if (current.panel !== 'none') patchUI({ panel: 'none' })
        else if (!current.chrome) patchUI({ chrome: true })
        return
      }
      if (current.reading) return
      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault()
        scrollToDay(current.day + 1)
      }
      if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault()
        scrollToDay(current.day - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className="c-nav" data-scrolled={scrolled} aria-label="Creation controls">
        <a
          className="c-nav__mark"
          href="#threshold"
          onClick={(event) => {
            event.preventDefault()
            window.location.hash = ''
            window.scrollTo({ top: 0 })
          }}
          data-cursor="Return to the threshold"
        >
          <span className="c-nav__mark-title">The Living Story</span>
          <span className="c-nav__mark-sub">The Creation · Genesis 1–2</span>
        </a>

        <nav className="c-nav__modes" aria-label="Modes">
          <button
            type="button"
            className="c-btn"
            onClick={() => patchUI({ chrome: !state.chrome })}
            aria-pressed={!state.chrome}
            data-cursor={state.chrome ? 'Hide the interface' : 'Show the interface'}
          >
            Cinematic
          </button>
          <button
            type="button"
            className="c-btn"
            onClick={() => setReading(true)}
            data-cursor="Read the account"
          >
            Reading
          </button>
          <button
            type="button"
            className="c-btn c-btn--sound"
            onClick={() => {
              setSoundOpen((open) => !open)
              if (!audio.enabled) void audio.start()
            }}
            aria-expanded={soundOpen}
            aria-label="Sound settings"
          >
            <span className="c-sound__bars" data-on={audio.enabled} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            Sound
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {soundOpen ? (
          <motion.div
            className="c-sound panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            <div className="c-sound__row">
              <span className="label">Music</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={audio.music}
                aria-label="Music volume"
                onChange={(event) => audio.setMusic(Number(event.target.value))}
              />
            </div>
            <div className="c-sound__row">
              <span className="label">Environment</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={audio.ambient}
                aria-label="Environment volume"
                onChange={(event) => audio.setAmbient(Number(event.target.value))}
              />
            </div>
            <div className="c-sound__row c-sound__row--end">
              <button type="button" className="c-link" onClick={() => audio.setMuted(!audio.muted)}>
                {audio.muted ? 'Unmute all' : 'Mute all'}
              </button>
              <span className="c-sound__state">
                {!audio.enabled ? 'Sound is off' : audio.muted ? 'Muted' : 'Playing'}
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <nav className="c-rail" aria-label="Days of creation">
        {DAY_LABELS.map((label, index) => (
          <button
            key={label}
            type="button"
            className="c-rail__item"
            data-active={state.day === index}
            aria-current={state.day === index ? 'step' : undefined}
            onClick={() => scrollToDay(index)}
            data-cursor={label}
          >
            <span className="c-rail__num">{index === 0 ? '0' : CREATION_DAYS[index].numeral}</span>
            <span className="c-rail__label">{label}</span>
          </button>
        ))}
      </nav>

      <div className="c-progress" role="group" aria-label="Progress through the creation">
        <div className="c-progress__top">
          <span className="c-progress__day">
            {state.day === 0 ? 'Before the days' : `Day ${day.numeral} · ${DAY_LABELS[state.day]}`}
          </span>
          <span className="c-progress__ref">{day.verseRef}</span>
        </div>
        <div className="c-progress__track">
          <div className="c-progress__fill" ref={fill} />
        </div>
        <div className="c-progress__controls">
          <div className="c-progress__links">
            <button type="button" className="c-link" onClick={() => togglePanel('scripture')}>
              Scripture
            </button>
            <button type="button" className="c-link" onClick={() => togglePanel('context')}>
              Context
            </button>
            <button type="button" className="c-link" onClick={() => replayScene(state.day)}>
              Replay scene
            </button>
          </div>
          <button
            type="button"
            className="c-link c-link--quiet"
            onClick={() => scrollToDay(1)}
            disabled={state.day !== 0}
          >
            Skip introduction
          </button>
        </div>
      </div>

      {!state.chrome ? (
        <button
          type="button"
          className="c-ui-return"
          onClick={() => patchUI({ chrome: true })}
          data-cursor="Show the interface"
        >
          Interface · Esc
        </button>
      ) : null}

      <AnimatePresence>
        {state.panel !== 'none' ? (
          <motion.aside
            className="c-panel"
            data-side={state.panel === 'context' ? 'left' : 'right'}
            initial={{ opacity: 0, x: state.panel === 'context' ? -40 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: state.panel === 'context' ? -40 : 40 }}
            transition={{ duration: 0.55, ease: [0.22, 0.61, 0.24, 1] }}
            role="dialog"
            aria-modal="false"
            aria-labelledby="c-panel-title"
          >
            <div className="c-panel__head">
              <p className="c-panel__kind">
                {state.panel === 'scripture' ? 'Sacred text' : 'Context & commentary'}
              </p>
              <button
                type="button"
                className="c-panel__close"
                onClick={() => patchUI({ panel: 'none' })}
                aria-label="Close panel"
              >
                Close
              </button>
            </div>

            <h2 className="c-panel__title" id="c-panel-title">
              {day.title.toLowerCase()}
            </h2>
            <p className="c-panel__ref">
              {day.verseRef} · {day.quoteRef}
            </p>

            {state.panel === 'scripture' ? (
              <div className="c-panel__body">
                {day.verses.map((verse) => (
                  <p className="c-panel__verse" key={verse.ref}>
                    <span title={verse.ref}>{verse.ref.split(':').pop()}</span>
                    {verse.text}
                  </p>
                ))}
                <p className="c-panel__note">
                  Douay–Rheims (Challoner), public domain. The film’s visual
                  scenes are artistic interpretations, not literal descriptions.
                </p>
              </div>
            ) : (
              <div className="c-panel__body">
                {day.commentary.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                <p className="c-panel__note">{day.interpretation}</p>
                <p className="label c-panel__label">In the Catechism</p>
                <ul className="c-panel__ccc">
                  {day.catechism.map((note) => (
                    <li key={note.ref}>
                      <strong>{note.ref}</strong> — {note.summary}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.aside>
        ) : null}
      </AnimatePresence>

    </>
  )
}
