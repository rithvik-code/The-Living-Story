import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  JACOB_ACTS,
  JACOB_CHAPTERS,
  JACOB_TIMELINE,
  JACOB_TRANSLATION_NOTE,
} from '../../data/jacob'
import { JACOB_PROFILES, type JacobProfileId } from '../../data/jacobPeople'
import {
  worldUI,
  patchWorld,
  setReading,
  openPanel,
  setExplore,
  isProfilePanel,
  type JacobPanel,
} from '../../lib/jacob/jacobStore'
import { useWorldAudio } from '../../lib/audio/WorldAudioProvider'
import { replayChapter, goToChapter } from '../../lib/jacob/jacobControls'
import { worldAudio } from '../../lib/audio/worldAudio'
import { JacobFamilyTree } from './JacobFamilyTree'
import { JacobJourneyMap } from './JacobJourneyMap'
import { TwelveTribes } from './TwelveTribes'

const PROFILE_ORDER: JacobProfileId[] = [
  'isaac',
  'rebekah',
  'esau',
  'jacob',
  'laban',
  'leah',
  'rachel',
  'dinah',
  'reuben',
  'simeon',
  'levi',
  'judah',
  'dan',
  'naphtali',
  'gad',
  'asher',
  'issachar',
  'zebulun',
  'joseph',
  'benjamin',
]

const PANEL_KIND: Record<Exclude<JacobPanel, 'none'>, string> = {
  scripture: 'Sacred text',
  theology: 'Commentary & Catholic teaching',
  timeline: 'Story timeline',
  family: 'Characters & family',
  map: 'The Biblical World Map',
  journey: 'The journey of Isaac and Jacob',
  tribes: 'The twelve sons of Israel',
  isaac: 'Character · Isaac',
  rebekah: 'Character · Rebekah',
  esau: 'Character · Esau',
  jacob: 'Character · Jacob',
  laban: 'Character · Laban',
  leah: 'Character · Leah',
  rachel: 'Character · Rachel',
  dinah: 'Character · Dinah',
  reuben: 'Character · Reuben',
  simeon: 'Character · Simeon',
  levi: 'Character · Levi',
  judah: 'Character · Judah',
  dan: 'Character · Dan',
  naphtali: 'Character · Naphtali',
  gad: 'Character · Gad',
  asher: 'Character · Asher',
  issachar: 'Character · Issachar',
  zebulun: 'Character · Zebulun',
  joseph: 'Character · Joseph',
  benjamin: 'Character · Benjamin',
}

const ACT_START = JACOB_ACTS.map((act) => act.range[0])

export function JacobHUD() {
  const state = useSyncExternalStore(worldUI.subscribe, worldUI.get, worldUI.get)
  const audio = useWorldAudio()
  const [scrolled, setScrolled] = useState(false)
  const fill = useRef<HTMLDivElement>(null)
  const chapter = JACOB_CHAPTERS[Math.min(JACOB_CHAPTERS.length - 1, Math.max(0, state.chapter))]
  const profile = isProfilePanel(state.panel) ? JACOB_PROFILES[state.panel] : null
  const wide = state.panel === 'map' || state.panel === 'family' || state.panel === 'journey' || state.panel === 'tribes'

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
      if (key === 't') openPanel('tribes')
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
      <header className="c-nav jacob-nav" data-scrolled={scrolled} aria-label="Story controls">
        <a className="c-nav__mark" href="#abraham" data-cursor="Back to Abraham and the Promise">
          <span className="c-nav__mark-title">The Living Story</span>
          <span className="c-nav__mark-sub">Isaac, Jacob and Esau · Genesis 25–36</span>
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
          <button type="button" className="c-btn" onClick={() => setReading(true)} data-cursor="Read Genesis 25–36">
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
            className="c-btn"
            onClick={() => {
              worldAudio.cue('select')
              openPanel('tribes')
            }}
            data-cursor="Open the twelve sons"
          >
            Tribes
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
        <nav className="c-rail jacob-rail" aria-label="Movements of Genesis 25–36">
          {JACOB_ACTS.map((act, index) => (
            <button
              key={act.key}
              type="button"
              className="c-rail__item"
              data-active={chapter.act === index}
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
        <div className="c-progress" role="group" aria-label="Progress through Genesis 25–36">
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
              <button type="button" className="c-link" onClick={() => openPanel('tribes')}>
                Twelve sons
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
            className={`c-panel jacob-panel${wide ? ' jacob-panel--wide' : ''}`}
            data-side={state.panel === 'theology' || wide ? 'left' : 'right'}
            initial={{ opacity: 0, x: state.panel === 'theology' || wide ? -40 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: state.panel === 'theology' || wide ? -40 : 40 }}
            transition={{ duration: 0.5, ease: [0.22, 0.61, 0.24, 1] }}
            role="dialog"
            aria-modal="false"
            aria-labelledby="jacob-panel-title"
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
                <h2 className="c-panel__title" id="jacob-panel-title">
                  {profile.name}
                </h2>
                <p className="c-panel__ref">{profile.reference}</p>
                <p className="jacob-profile__line">{profile.line}</p>
                {profile.altNames.length ? (
                  <p className="jacob-profile__alt">
                    <span className="label">Also called</span> {profile.altNames.join(' · ')}
                  </p>
                ) : null}
                <blockquote className="jacob-profile__quote">
                  “{profile.quote}”
                  <cite>{profile.quoteRef} · Douay–Rheims</cite>
                </blockquote>

                <div className="jacob-profile__sections">
                  {profile.sections.map((section) => (
                    <details
                      key={section.label}
                      className="jacob-profile__section"
                      open={section.label === profile.sections[0].label}
                    >
                      <summary>{section.label}</summary>
                      <p>{section.text}</p>
                    </details>
                  ))}
                </div>

                <p className="label c-panel__label">Relationships in the text</p>
                <ul className="jacob-profile__relations">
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
                <div className="jacob-profile__events">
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
                  {profile.catechism.map((note, index) => (
                    <li key={`${note.ref}-${index}`}>
                      <strong>{note.ref}</strong> — {note.summary}
                    </li>
                  ))}
                </ul>
                <p className="c-panel__note">{JACOB_TRANSLATION_NOTE}</p>
              </>
            ) : state.panel === 'map' || state.panel === 'journey' ? (
              <>
                <h2 className="c-panel__title" id="jacob-panel-title">
                  The journey of Isaac and Jacob
                </h2>
                <p className="c-panel__ref">
                  Beersheba to Hebron · thirteen steps · uncertainty labelled
                </p>
                <JacobJourneyMap />
              </>
            ) : state.panel === 'tribes' ? (
              <>
                <h2 className="c-panel__title" id="jacob-panel-title">
                  The twelve sons of Israel
                </h2>
                <p className="c-panel__ref">
                  Genesis 29–30 · 35:22–26 · grouped by mother, as the text gives them
                </p>
                <TwelveTribes />
              </>
            ) : state.panel === 'family' ? (
              <>
                <h2 className="c-panel__title" id="jacob-panel-title">
                  The family of Isaac and Jacob
                </h2>
                <p className="c-panel__ref">Genesis 25–36 · stated, inferred and traditional bonds marked</p>
                <div className="jacob-family__strip" aria-label="Characters">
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
                      {JACOB_PROFILES[id].name}
                    </button>
                  ))}
                </div>
                <JacobFamilyTree />
              </>
            ) : state.panel === 'timeline' ? (
              <>
                <h2 className="c-panel__title" id="jacob-panel-title">
                  Genesis 25–36
                </h2>
                <p className="c-panel__ref">Thirty-two chapters · Douay–Rheims</p>
                <ol className="jacob-timeline">
                  {JACOB_TIMELINE.map((entry) => (
                    <li key={entry.index} data-active={entry.index === state.chapter}>
                      <button
                        type="button"
                        onClick={() => {
                          patchWorld({ panel: 'none' })
                          goToChapter(entry.index)
                        }}
                      >
                        <span className="jacob-timeline__num">{entry.numeral}</span>
                        <span className="jacob-timeline__title">{entry.title}</span>
                        <span className="jacob-timeline__ref">{entry.reference}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <>
                <h2 className="c-panel__title" id="jacob-panel-title">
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
                    <p className="c-panel__note">{JACOB_TRANSLATION_NOTE}</p>
                  </div>
                ) : (
                  <div className="c-panel__body">
                    {chapter.commentary.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                    <p className="c-panel__note">{chapter.interpretation}</p>
                    <p className="label c-panel__label">In the Catechism</p>
                    <ul className="c-panel__ccc">
                      {chapter.catechism.map((note, index) => (
                        <li key={`${note.ref}-${index}`}>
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
