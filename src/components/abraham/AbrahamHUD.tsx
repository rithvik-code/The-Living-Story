import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ABRAHAM_ACTS,
  ABRAHAM_CHAPTERS,
  ABRAHAM_TIMELINE,
  ABRAHAM_TRANSLATION_NOTE,
} from '../../data/abraham'
import { ABRAHAM_PROFILES } from '../../data/abrahamPeople'
import {
  worldUI,
  patchWorld,
  setReading,
  openPanel,
  setExplore,
  isProfilePanel,
  type AbrahamPanel,
} from '../../lib/abraham/abrahamStore'
import { useWorldAudio } from '../../lib/audio/WorldAudioProvider'
import { replayChapter, goToChapter } from '../../lib/abraham/abrahamControls'
import { worldAudio } from '../../lib/audio/worldAudio'
import { AbrahamFamilyTree } from './AbrahamFamilyTree'
import { AbrahamJourneyMap } from './AbrahamJourneyMap'

const PANEL_KIND: Record<Exclude<AbrahamPanel, 'none'>, string> = {
  scripture: 'Sacred text',
  theology: 'Commentary & Catholic teaching',
  timeline: 'Story timeline',
  family: 'Characters & family',
  map: 'The Biblical World Map',
  journey: 'Abraham’s journey',
  abraham: 'Character · Abraham',
  sarah: 'Character · Sarah',
  lot: 'Character · Lot',
  hagar: 'Character · Hagar',
  ishmael: 'Character · Ishmael',
  isaac: 'Character · Isaac',
  melchizedek: 'Character · Melchizedek',
  rebekah: 'Character · Rebekah',
  visitors: 'The three visitors at Mamre',
}

const ACT_START = ABRAHAM_ACTS.map((act) => act.range[0])

const PROFILE_ORDER = [
  'abraham',
  'sarah',
  'lot',
  'hagar',
  'ishmael',
  'isaac',
  'melchizedek',
  'rebekah',
  'visitors',
] as const

export function AbrahamHUD() {
  const state = useSyncExternalStore(worldUI.subscribe, worldUI.get, worldUI.get)
  const audio = useWorldAudio()
  const [scrolled, setScrolled] = useState(false)
  const fill = useRef<HTMLDivElement>(null)
  const chapter = ABRAHAM_CHAPTERS[Math.min(ABRAHAM_CHAPTERS.length - 1, Math.max(0, state.chapter))]
  const profile = isProfilePanel(state.panel) ? ABRAHAM_PROFILES[state.panel] : null
  const wide = state.panel === 'map' || state.panel === 'family' || state.panel === 'journey'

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
      if (key === 'g') openPanel('family')
      if (key === 'j') openPanel('journey')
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
      <header className="c-nav abraham-nav" data-scrolled={scrolled} aria-label="Story controls">
        <a className="c-nav__mark" href="#after-eden" data-cursor="Back to the world after Eden">
          <span className="c-nav__mark-title">The Living Story</span>
          <span className="c-nav__mark-sub">Abraham and the Promise · Genesis 12–25</span>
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
          <button type="button" className="c-btn" onClick={() => setReading(true)} data-cursor="Read Genesis 12–25">
            Reading
          </button>
          <button
            type="button"
            className="c-btn"
            onClick={() => {
              worldAudio.cue('select')
              openPanel('map')
            }}
            data-cursor="Open the journey map"
          >
            Map
          </button>
          <button
            type="button"
            className="c-btn"
            onClick={() => {
              worldAudio.cue('select')
              openPanel('family')
            }}
            data-cursor="Open the family tree"
          >
            Family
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
        <nav className="c-rail abraham-rail" aria-label="Movements of Genesis 12–25">
          {ABRAHAM_ACTS.map((act, index) => (
            <button
              key={act.key}
              type="button"
              className="c-rail__item"
              data-active={
                chapter.act === index || (index === 0 && chapter.act === 0)
              }
              aria-current={chapter.act === index ? 'step' : undefined}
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
        <div className="c-progress" role="group" aria-label="Progress through Genesis 12–25">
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
              <button type="button" className="c-link" onClick={() => openPanel('family')}>
                Family tree
              </button>
              <button type="button" className="c-link" onClick={() => openPanel('journey')}>
                Journey
              </button>
              <button type="button" className="c-link" onClick={() => openPanel('map')}>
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
            className={`c-panel abraham-panel${wide ? ' abraham-panel--wide' : ''}`}
            data-side={state.panel === 'theology' || wide ? 'left' : 'right'}
            initial={{ opacity: 0, x: state.panel === 'theology' || wide ? -40 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: state.panel === 'theology' || wide ? -40 : 40 }}
            transition={{ duration: 0.5, ease: [0.22, 0.61, 0.24, 1] }}
            role="dialog"
            aria-modal="false"
            aria-labelledby="abraham-panel-title"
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
                <h2 className="c-panel__title" id="abraham-panel-title">
                  {profile.name}
                </h2>
                <p className="c-panel__ref">{profile.reference}</p>
                <p className="abraham-profile__line">{profile.line}</p>
                {profile.altNames.length ? (
                  <p className="abraham-profile__alt">
                    <span className="label">Also called</span> {profile.altNames.join(' · ')}
                  </p>
                ) : null}
                <blockquote className="abraham-profile__quote">
                  “{profile.quote}”
                  <cite>{profile.quoteRef} · Douay–Rheims</cite>
                </blockquote>

                <div className="abraham-profile__sections">
                  {profile.sections.map((section) => (
                    <details key={section.label} className="abraham-profile__section" open={section.label === profile.sections[0].label}>
                      <summary>{section.label}</summary>
                      <p>{section.text}</p>
                    </details>
                  ))}
                </div>

                <p className="label c-panel__label">Relationships in the text</p>
                <ul className="abraham-profile__relations">
                  {profile.relationships.map((relation) => (
                    <li key={relation.name}>
                      <strong>{relation.name}</strong> — {relation.relation}
                      <span>
                        {relation.reference} · {relation.certainty}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="label c-panel__label">In this experience</p>
                <div className="abraham-profile__events">
                  {profile.events.map((event) => (
                    <button
                      key={`${event.chapter}-${event.label}`}
                      type="button"
                      className="c-link"
                      onClick={() => {
                        patchWorld({ panel: 'none' })
                        goToChapter(event.chapter)
                      }}
                    >
                      {event.label} →
                    </button>
                  ))}
                </div>

                {profile.tradition ? (
                  <>
                    <p className="label c-panel__label">Christian tradition</p>
                    <p className="c-panel__note">{profile.tradition}</p>
                  </>
                ) : null}

                <p className="label c-panel__label">In the Catechism</p>
                <ul className="c-panel__ccc">
                  {profile.catechism.map((note) => (
                    <li key={note.ref}>
                      <strong>{note.ref}</strong> — {note.summary}
                    </li>
                  ))}
                </ul>
                <p className="c-panel__note">{ABRAHAM_TRANSLATION_NOTE}</p>
              </>
            ) : state.panel === 'map' || state.panel === 'journey' ? (
              <>
                <h2 className="c-panel__title" id="abraham-panel-title">
                  The journey of Abraham
                </h2>
                <p className="c-panel__ref">
                  Ur to Hebron · fifteen steps · uncertainty labelled
                </p>
                <AbrahamJourneyMap />
              </>
            ) : state.panel === 'family' ? (
              <>
                <h2 className="c-panel__title" id="abraham-panel-title">
                  The family of Abraham
                </h2>
                <p className="c-panel__ref">Genesis 11–25 · stated, inferred and traditional bonds marked</p>
                <div className="abraham-family__strip" aria-label="Characters">
                  {PROFILE_ORDER.map((id) => (
                    <button
                      key={id}
                      type="button"
                      className="c-link"
                      onClick={() => {
                        worldAudio.cue('select')
                        openPanel(id)
                      }}
                    >
                      {ABRAHAM_PROFILES[id].name}
                    </button>
                  ))}
                </div>
                <AbrahamFamilyTree />
              </>
            ) : state.panel === 'timeline' ? (
              <>
                <h2 className="c-panel__title" id="abraham-panel-title">
                  Genesis 12–25
                </h2>
                <p className="c-panel__ref">Thirty-three chapters · Douay–Rheims</p>
                <ol className="abraham-timeline">
                  {ABRAHAM_TIMELINE.map((entry) => (
                    <li key={entry.index} data-active={entry.index === state.chapter}>
                      <button
                        type="button"
                        onClick={() => {
                          patchWorld({ panel: 'none' })
                          goToChapter(entry.index)
                        }}
                      >
                        <span className="abraham-timeline__num">{entry.numeral}</span>
                        <span className="abraham-timeline__title">{entry.title}</span>
                        <span className="abraham-timeline__ref">{entry.reference}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <>
                <h2 className="c-panel__title" id="abraham-panel-title">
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
                    <p className="c-panel__note">{ABRAHAM_TRANSLATION_NOTE}</p>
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
