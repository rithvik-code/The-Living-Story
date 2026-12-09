import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ACTS,
  AFTER_EDEN_CHAPTERS,
  AFTER_EDEN_PROFILES,
  AFTER_EDEN_TIMELINE,
  AFTER_EDEN_TRANSLATION_NOTE,
  type WorldProfileId,
} from '../../data/afterEden'
import {
  worldUI,
  patchWorld,
  setReading,
  openPanel,
  setExplore,
  type WorldPanel,
} from '../../lib/afterEden/afterEdenStore'
import { useWorldAudio } from '../../lib/audio/WorldAudioProvider'
import { replayChapter, goToChapter } from '../../lib/afterEden/afterEdenControls'
import { worldAudio } from '../../lib/audio/worldAudio'
import { GenealogyPanel } from './GenealogyPanel'
import { BiblicalWorldMap } from './BiblicalWorldMap'

const PANEL_KIND: Record<Exclude<WorldPanel, 'none'>, string> = {
  scripture: 'Sacred text',
  theology: 'Commentary & Catholic teaching',
  timeline: 'Story timeline',
  genealogy: 'The generations of Genesis 5',
  map: 'The biblical world map',
  cain: 'Character · Cain',
  abel: 'Character · Abel',
  noah: 'Character · Noah',
  enoch: 'Character · Enoch',
}

const ACT_START = [1, 6, 8, 16]

export function AfterEdenHUD() {
  const state = useSyncExternalStore(worldUI.subscribe, worldUI.get, worldUI.get)
  const audio = useWorldAudio()
  const [scrolled, setScrolled] = useState(false)
  const fill = useRef<HTMLDivElement>(null)
  const chapter = AFTER_EDEN_CHAPTERS[Math.min(20, Math.max(0, state.chapter))]
  const profileId =
    state.panel === 'cain' || state.panel === 'abel' || state.panel === 'noah' || state.panel === 'enoch'
      ? (state.panel as WorldProfileId)
      : null
  const profile = profileId ? AFTER_EDEN_PROFILES[profileId] : null
  const wide = state.panel === 'map' || state.panel === 'genealogy'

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
      const current = worldUI.get()
      if (event.key === 'Escape') {
        if (current.reading) setReading(false)
        else if (current.panel !== 'none') patchWorld({ panel: 'none' })
        else if (current.tutorial) patchWorld({ tutorial: false })
        else if (current.explore) setExplore(false)
        else if (!current.chrome) patchWorld({ chrome: true })
        return
      }
      if (current.reading) return
      const key = event.key.toLowerCase()
      if (key === 'r') setReading(true)
      if (key === 'c') patchWorld({ chrome: !current.chrome })
      if (key === 'm') openPanel('map')
      if (key === 'g') openPanel('genealogy')
      if (key === 'e') setExplore(!current.explore)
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
      <header className="c-nav after-nav" data-scrolled={scrolled} aria-label="World controls">
        <a className="c-nav__mark" href="#eden" data-cursor="Back to the garden">
          <span className="c-nav__mark-title">The Living Story</span>
          <span className="c-nav__mark-sub">The World After Eden · Genesis 4–11</span>
        </a>

        <nav className="c-nav__modes" aria-label="Modes">
          <button
            type="button"
            className="c-btn c-btn--story"
            onClick={() => {
              if (state.explore) {
                setExplore(false)
                worldAudio.cue('transition')
              } else {
                setExplore(true)
                worldAudio.cue('reveal')
              }
            }}
            aria-pressed={state.explore}
            data-cursor={state.explore ? 'Return to the story' : 'Walk in this world'}
          >
            {state.explore ? 'Leave this place' : 'Explore'}
          </button>
          <button
            type="button"
            className="c-btn"
            onClick={() => patchWorld({ chrome: !state.chrome })}
            aria-pressed={!state.chrome}
            data-cursor={state.chrome ? 'Hide the interface' : 'Show the interface'}
          >
            Cinematic
          </button>
          <button type="button" className="c-btn" onClick={() => setReading(true)} data-cursor="Read Genesis 4–11">
            Reading
          </button>
          <button
            type="button"
            className="c-btn"
            onClick={() => {
              worldAudio.cue('select')
              openPanel('map')
            }}
            data-cursor="Open the world map"
          >
            Map
          </button>
          <button
            type="button"
            className="c-btn c-btn--sound"
            onClick={() => {
              patchWorld({ soundOpen: !state.soundOpen })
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
          {ACTS.map((act, index) => (
            <button
              key={act.key}
              type="button"
              className="c-rail__item"
              data-active={chapter.act === index + 1 || (index === 0 && chapter.act === 0)}
              aria-current={chapter.act === index + 1 ? 'step' : undefined}
              onClick={() => goToChapter(ACT_START[index])}
              data-cursor={act.title}
            >
              <span className="c-rail__num">{act.numeral}</span>
              <span className="c-rail__label">{act.title.split(' ').slice(0, 2).join(' ')}</span>
            </button>
          ))}
        </nav>
      ) : null}

      {!state.explore ? (
        <div className="c-progress" role="group" aria-label="Progress through Genesis 4–11">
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
              <button type="button" className="c-link" onClick={() => openPanel('scripture')}>
                Scripture
              </button>
              <button type="button" className="c-link" onClick={() => openPanel('theology')}>
                Theology
              </button>
              <button type="button" className="c-link" onClick={() => openPanel('timeline')}>
                Timeline
              </button>
              <button type="button" className="c-link" onClick={() => openPanel('genealogy')}>
                Genealogy
              </button>
              <button type="button" className="c-link" onClick={() => onPanelMap()}>
                Map
              </button>
              <button type="button" className="c-link" onClick={() => replayChapter(state.chapter)}>
                Replay scene
              </button>
            </div>
            <button
              type="button"
              className="c-link c-link--quiet"
              onClick={() => goToChapter(0)}
              disabled={state.chapter === 0}
            >
              Return to the opening
            </button>
          </div>
        </div>
      ) : null}

      {!state.chrome ? (
        <button type="button" className="c-ui-return" onClick={() => patchWorld({ chrome: true })}>
          Interface · Esc
        </button>
      ) : null}

      <AnimatePresence>
        {state.panel !== 'none' ? (
          <motion.aside
            className={`c-panel after-panel${wide ? ' after-panel--wide' : ''}`}
            data-side={state.panel === 'theology' || wide ? 'left' : 'right'}
            initial={{ opacity: 0, x: state.panel === 'theology' || wide ? -40 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: state.panel === 'theology' || wide ? -40 : 40 }}
            transition={{ duration: 0.5, ease: [0.22, 0.61, 0.24, 1] }}
            role="dialog"
            aria-modal="false"
            aria-labelledby="after-panel-title"
          >
            <div className="c-panel__head">
              <p className="c-panel__kind">{PANEL_KIND[state.panel]}</p>
              <button
                type="button"
                className="c-panel__close"
                onClick={() => patchWorld({ panel: 'none' })}
                aria-label="Close panel"
              >
                Close
              </button>
            </div>

            {profile ? (
              <>
                <h2 className="c-panel__title" id="after-panel-title">
                  {profile.name}
                </h2>
                <p className="c-panel__ref">{profile.reference}</p>
                <p className="after-profile__line">{profile.line}</p>
                <blockquote className="after-profile__quote">
                  “{profile.quote}”
                  <cite>{profile.quoteRef} · Douay–Rheims</cite>
                </blockquote>

                <div className="after-profile__sections">
                  {profile.sections.map((section) => (
                    <details key={section.label} className="after-profile__section">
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
            ) : state.panel === 'map' ? (
              <>
                <h2 className="c-panel__title" id="after-panel-title">
                  The world of Genesis 4–11
                </h2>
                <p className="c-panel__ref">A first atlas · nine places · uncertainty labelled</p>
                <BiblicalWorldMap />
              </>
            ) : state.panel === 'genealogy' ? (
              <>
                <h2 className="c-panel__title" id="after-panel-title">
                  The generations of Adam
                </h2>
                <p className="c-panel__ref">Genesis 5 · the line that leads to Noah</p>
                <GenealogyPanel />
              </>
            ) : state.panel === 'timeline' ? (
              <>
                <h2 className="c-panel__title" id="after-panel-title">
                  Genesis 4–11
                </h2>
                <p className="c-panel__ref">Twenty-one movements · Douay–Rheims</p>
                <ol className="after-timeline">
                  {AFTER_EDEN_TIMELINE.map((entry) => (
                    <li key={entry.index} data-active={entry.index === state.chapter}>
                      <button
                        type="button"
                        onClick={() => {
                          patchWorld({ panel: 'none' })
                          goToChapter(entry.index)
                        }}
                      >
                        <span className="after-timeline__num">{entry.numeral}</span>
                        <span className="after-timeline__title">{entry.title}</span>
                        <span className="after-timeline__ref">{entry.reference}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <>
                <h2 className="c-panel__title" id="after-panel-title">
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
                      <div className="after-dialogue">
                        <p className="label">The words of Scripture</p>
                        <p className="after-dialogue__note">
                          Only the words of Genesis are given here. Nothing is added.
                        </p>
                        {chapter.dialogue.map((line) => (
                          <p className="c-panel__verse" key={line.ref}>
                            <span title={line.ref}>{line.ref.split(':').pop()}</span>
                            {line.text}
                          </p>
                        ))}
                      </div>
                    ) : null}

                    <p className="c-panel__note">{AFTER_EDEN_TRANSLATION_NOTE}</p>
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

  function onPanelMap(): void {
    worldAudio.cue('select')
    openPanel('map')
  }
}
