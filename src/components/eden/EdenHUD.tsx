import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  EDEN_CHAPTERS,
  EDEN_PROFILES,
  EDEN_TIMELINE,
  EDEN_TRANSLATION_NOTE,
} from '../../data/eden'
import {
  edenUI,
  patchEden,
  setEdenReading,
  openEdenPanel,
  setExplore,
  type EdenPanel,
} from '../../lib/eden/edenStore'
import { useGardenAudio } from '../../lib/audio/GardenAudioProvider'
import { goToChapter, replayChapter } from '../../lib/eden/edenControls'
import { gardenAudio } from '../../lib/audio/gardenAudio'

const CHAPTER_LABELS = ['Gate', 'Rivers', 'Adam', 'Eve', 'Trees', 'Serpent', 'Fall', 'Exile', 'Promise']

const PANEL_KIND: Record<Exclude<EdenPanel, 'none'>, string> = {
  scripture: 'Sacred text',
  theology: 'Commentary & Catholic teaching',
  timeline: 'Story timeline',
  adam: 'Character · Adam',
  eve: 'Character · Eve',
}

export function EdenHUD() {
  const state = useSyncExternalStore(edenUI.subscribe, edenUI.get, edenUI.get)
  const audio = useGardenAudio()
  const [scrolled, setScrolled] = useState(false)
  const fill = useRef<HTMLDivElement>(null)
  const chapter = EDEN_CHAPTERS[Math.min(8, Math.max(0, state.chapter))]
  const profile = state.panel === 'adam' || state.panel === 'eve' ? EDEN_PROFILES[state.panel] : null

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
      const current = edenUI.get()
      if (event.key === 'Escape') {
        if (current.reading) setEdenReading(false)
        else if (current.panel !== 'none') patchEden({ panel: 'none' })
        else if (current.tutorial) patchEden({ tutorial: false })
        else if (current.explore) setExplore(false)
        else if (!current.chrome) patchEden({ chrome: true })
        return
      }
      if (current.reading) return
      if (event.key.toLowerCase() === 'r') setEdenReading(true)
      if (event.key.toLowerCase() === 'c') patchEden({ chrome: !current.chrome })
      if (event.key.toLowerCase() === 'e' && !current.reading) setExplore(!current.explore)
      if (current.explore) return
      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault()
        goToChapter(current.chapter + 1)
      }
      if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault()
        goToChapter(current.chapter - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className="c-nav eden-nav" data-scrolled={scrolled} aria-label="Garden controls">
        <a
          className="c-nav__mark"
          href="#genesis"
          data-cursor="Back to the Creation"
        >
          <span className="c-nav__mark-title">The Living Story</span>
          <span className="c-nav__mark-sub">The Garden · Genesis 2–3</span>
        </a>

        <nav className="c-nav__modes" aria-label="Modes">
          <button
            type="button"
            className="c-btn c-btn--story"
            onClick={() => {
              if (state.explore) {
                setExplore(false)
                gardenAudio.cue('transition')
              } else {
                setExplore(true)
                gardenAudio.cue('reveal')
              }
            }}
            aria-pressed={state.explore}
            data-cursor={state.explore ? 'Return to the story' : 'Walk in the garden'}
          >
            {state.explore ? 'Leave the garden' : 'Explore'}
          </button>
          <button
            type="button"
            className="c-btn"
            onClick={() => patchEden({ chrome: !state.chrome })}
            aria-pressed={!state.chrome}
            data-cursor={state.chrome ? 'Hide the interface' : 'Show the interface'}
          >
            Cinematic
          </button>
          <button
            type="button"
            className="c-btn"
            onClick={() => setEdenReading(true)}
            data-cursor="Read the account"
          >
            Reading
          </button>
          <button
            type="button"
            className="c-btn c-btn--sound"
            onClick={() => {
              patchEden({ soundOpen: !state.soundOpen })
              if (!audio.enabled) void audio.start()
            }}
            aria-expanded={state.soundOpen}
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
        {state.soundOpen ? (
          <motion.div
            className="c-sound panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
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

      {!state.explore ? (
        <nav className="c-rail" aria-label="Movements of the story">
          {CHAPTER_LABELS.map((label, index) => (
            <button
              key={label}
              type="button"
              className="c-rail__item"
              data-active={state.chapter === index}
              aria-current={state.chapter === index ? 'step' : undefined}
              onClick={() => goToChapter(index)}
              data-cursor={label}
            >
              <span className="c-rail__num">{EDEN_CHAPTERS[index].numeral}</span>
              <span className="c-rail__label">{label}</span>
            </button>
          ))}
        </nav>
      ) : null}

      {!state.explore ? (
        <div className="c-progress" role="group" aria-label="Progress through Genesis 2–3">
          <div className="c-progress__top">
            <span className="c-progress__day">
              {chapter.numeral} · {chapter.title}
            </span>
            <span className="c-progress__ref">{chapter.verseRef}</span>
          </div>
          <div className="c-progress__track">
            <div className="c-progress__fill" ref={fill} />
          </div>
          <div className="c-progress__controls">
            <div className="c-progress__links">
              <button type="button" className="c-link" onClick={() => openEdenPanel('scripture')}>
                Scripture
              </button>
              <button type="button" className="c-link" onClick={() => openEdenPanel('theology')}>
                Theology
              </button>
              <button type="button" className="c-link" onClick={() => openEdenPanel('timeline')}>
                Timeline
              </button>
              <button type="button" className="c-link" onClick={() => replayChapter(state.chapter)}>
                Replay scene
              </button>
            </div>
            <button
              type="button"
              className="c-link c-link--quiet"
              onClick={() => goToChapter(1)}
              disabled={state.chapter !== 0}
            >
              Skip to the garden
            </button>
          </div>
        </div>
      ) : null}

      {!state.chrome ? (
        <button type="button" className="c-ui-return" onClick={() => patchEden({ chrome: true })}>
          Interface · Esc
        </button>
      ) : null}

      <AnimatePresence>
        {state.panel !== 'none' ? (
          <motion.aside
            className="c-panel eden-panel"
            data-side={state.panel === 'theology' ? 'left' : 'right'}
            initial={{ opacity: 0, x: state.panel === 'theology' ? -40 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: state.panel === 'theology' ? -40 : 40 }}
            transition={{ duration: 0.5, ease: [0.22, 0.61, 0.24, 1] }}
            role="dialog"
            aria-modal="false"
            aria-labelledby="eden-panel-title"
          >
            <div className="c-panel__head">
              <p className="c-panel__kind">{PANEL_KIND[state.panel]}</p>
              <button
                type="button"
                className="c-panel__close"
                onClick={() => patchEden({ panel: 'none' })}
                aria-label="Close panel"
              >
                Close
              </button>
            </div>

            {profile ? (
              <>
                <h2 className="c-panel__title" id="eden-panel-title">
                  {profile.name}
                </h2>
                <p className="c-panel__ref">{profile.reference}</p>
                <p className="eden-profile__line">{profile.line}</p>
                <blockquote className="eden-profile__quote">
                  “{profile.quote}”
                  <cite>{profile.quoteRef} · Douay–Rheims</cite>
                </blockquote>

                <div className="eden-profile__sections">
                  {profile.sections.map((section) => (
                    <details key={section.label} className="eden-profile__section">
                      <summary>{section.label}</summary>
                      <p>{section.text}</p>
                    </details>
                  ))}
                </div>

                <p className="label c-panel__label">In the Catechism</p>
                <ul className="c-panel__ccc">
                  {profile.catechism.map((note) => (
                    <li key={note.ref}>
                      <strong>{note.ref}</strong> — {note.summary}
                    </li>
                  ))}
                </ul>
              </>
            ) : state.panel === 'timeline' ? (
              <>
                <h2 className="c-panel__title" id="eden-panel-title">
                  Genesis 2–3
                </h2>
                <p className="c-panel__ref">Nine movements · Douay–Rheims</p>
                <ol className="eden-timeline">
                  {EDEN_TIMELINE.map((entry) => (
                    <li key={entry.index} data-active={entry.index === state.chapter}>
                      <button
                        type="button"
                        onClick={() => {
                          patchEden({ panel: 'none' })
                          goToChapter(entry.index)
                        }}
                      >
                        <span className="eden-timeline__num">{entry.numeral}</span>
                        <span className="eden-timeline__title">{entry.title}</span>
                        <span className="eden-timeline__ref">{entry.reference}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <>
                <h2 className="c-panel__title" id="eden-panel-title">
                  {chapter.title.toLowerCase()}
                </h2>
                <p className="c-panel__ref">
                  {chapter.verseRef} · {chapter.quoteRef}
                </p>

                {state.panel === 'scripture' ? (
                  <div className="c-panel__body">
                    {chapter.verses.map((verse) => (
                      <p className="c-panel__verse" key={verse.ref}>
                        <span title={verse.ref}>{verse.ref.split(':').pop()}</span>
                        {verse.text}
                      </p>
                    ))}

                    {chapter.dialogue ? (
                      <div className="eden-dialogue">
                        <p className="label">The words of Scripture</p>
                        <p className="eden-dialogue__note">
                          Only the text of Genesis 3 is given here. Nothing is added.
                        </p>
                        {chapter.dialogue.map((line) => (
                          <p className="c-panel__verse" key={line.ref}>
                            <span title={line.ref}>{line.ref.split(':').pop()}</span>
                            {line.text}
                          </p>
                        ))}
                      </div>
                    ) : null}

                    <p className="c-panel__note">{EDEN_TRANSLATION_NOTE}</p>
                  </div>
                ) : (
                  <div className="c-panel__body">
                    {chapter.commentary.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                    <p className="c-panel__note">{chapter.interpretation}</p>
                    <p className="label c-panel__label">In the Catechism</p>
                    <ul className="c-panel__ccc">
                      {chapter.catechism.map((note) => (
                        <li key={note.ref}>
                          <strong>{note.ref}</strong> — {note.summary}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  )
}
