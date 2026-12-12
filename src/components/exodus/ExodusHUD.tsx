import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  EXODUS_ACTS,
  EXODUS_CHAPTERS,
  EXODUS_DIVINE_NAME,
  EXODUS_THEMES,
  EXODUS_TIMELINE,
  EXODUS_TRANSLATION_NOTE,
} from '../../data/exodus'
import { EXODUS_PROFILES, type ExodusProfileId } from '../../data/exodusPeople'
import {
  worldUI,
  patchWorld,
  setReading,
  openPanel,
  setExplore,
  isProfilePanel,
  type ExodusPanel,
} from '../../lib/exodus/exodusStore'
import { useWorldAudio } from '../../lib/audio/WorldAudioProvider'
import { replayChapter, goToChapter } from '../../lib/exodus/exodusControls'
import { worldAudio } from '../../lib/audio/worldAudio'
import { ExodusFamilyTree } from './ExodusFamilyTree'
import { ExodusJourneyMap } from './ExodusJourneyMap'

const PROFILE_ORDER: ExodusProfileId[] = [
  'moses',
  'aaron',
  'miriam',
  'jochebed',
  'amram',
  'pharaoh',
  'pharaohs-daughter',
  'shiphrah',
  'puah',
  'zipporah',
  'gershom',
  'jethro',
  'elders',
]

const PANEL_KIND: Record<Exclude<ExodusPanel, 'none'>, string> = {
  scripture: 'Sacred text',
  theology: 'Commentary & Catholic teaching',
  timeline: 'Story timeline',
  family: 'Characters & family',
  map: 'The Biblical World Map',
  journey: 'The journey of Moses',
  name: 'The divine Name',
  moses: 'Character · Moses',
  aaron: 'Character · Aaron',
  miriam: 'Character · Miriam',
  jochebed: 'Character · Jochabed',
  amram: 'Character · Amram',
  pharaoh: 'Character · Pharaoh',
  shiphrah: 'Character · Shiphrah',
  puah: 'Character · Phua',
  zipporah: 'Character · Sephora',
  gershom: 'Character · Gersam',
  jethro: 'Character · Jethro',
  'pharaohs-daughter': 'Character · Pharaoh’s daughter',
  elders: 'The elders of Israel',
}

const ACT_START = EXODUS_ACTS.map((act) => act.range[0])

export function ExodusHUD() {
  const state = useSyncExternalStore(worldUI.subscribe, worldUI.get, worldUI.get)
  const audio = useWorldAudio()
  const [scrolled, setScrolled] = useState(false)
  const fill = useRef<HTMLDivElement>(null)
  const chapter = EXODUS_CHAPTERS[Math.min(EXODUS_CHAPTERS.length - 1, Math.max(0, state.chapter))]
  const profile = isProfilePanel(state.panel) ? EXODUS_PROFILES[state.panel] : null
  const wide =
    state.panel === 'map' ||
    state.panel === 'family' ||
    state.panel === 'journey' ||
    state.panel === 'name' ||
    state.panel === 'timeline'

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
      if (key === 't') openPanel('timeline')
      if (key === 'n') openPanel('name')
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
      <header className="c-nav exodus-nav" data-scrolled={scrolled} aria-label="Story controls">
        <a className="c-nav__mark" href="#genesis-complete" data-cursor="Back to Genesis">
          <span className="c-nav__mark-title">The Living Story</span>
          <span className="c-nav__mark-sub">Moses · Exodus 1–6</span>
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
          <button type="button" className="c-btn" onClick={() => setReading(true)} data-cursor="Read Exodus 1–6">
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
              openPanel('name')
            }}
            data-cursor="Open the divine Name"
          >
            The Name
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
              <button
                type="button"
                className="c-link"
                onClick={() => {
                  audio.setMusic(0.25)
                  audio.setAmbient(0.2)
                }}
              >
                Reduce
              </button>
              <button type="button" className="c-link" onClick={audio.stop}>
                Turn sound off
              </button>
              <span className="c-sound__state">
                {!audio.enabled ? 'Sound is off' : audio.muted ? 'Muted' : 'Playing'}
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {!state.explore ? (
        <nav className="c-rail exodus-rail" aria-label="Movements of Exodus 1–6">
          {EXODUS_ACTS.map((act, index) => (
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
              <span className="c-rail__label">{act.title}</span>
            </button>
          ))}
        </nav>
      ) : null}

      {!state.explore ? (
        <div className="c-progress" role="group" aria-label="Progress through Exodus 1–6">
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
              <button type="button" className="c-link" onClick={() => openPanel('name')}>
                The Name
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
            className={`c-panel exodus-panel${wide ? ' exodus-panel--wide' : ''}`}
            data-side={state.panel === 'theology' || wide ? 'left' : 'right'}
            initial={{ opacity: 0, x: state.panel === 'theology' || wide ? -40 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: state.panel === 'theology' || wide ? -40 : 40 }}
            transition={{ duration: 0.5, ease: [0.22, 0.61, 0.24, 1] }}
            role="dialog"
            aria-modal="false"
            aria-labelledby="exodus-panel-title"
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
                <h2 className="c-panel__title" id="exodus-panel-title">
                  {profile.name}
                </h2>
                <p className="c-panel__ref">{profile.reference}</p>
                <p className="exodus-profile__line">{profile.line}</p>
                {profile.altNames.length ? (
                  <p className="exodus-profile__alt">
                    <span className="label">Also called</span> {profile.altNames.join(' · ')}
                  </p>
                ) : null}
                <blockquote className="exodus-profile__quote">
                  “{profile.quote}”
                  <cite>{profile.quoteRef} · Douay–Rheims</cite>
                </blockquote>

                <div className="exodus-profile__sections">
                  {profile.sections.map((section) => (
                    <details
                      key={section.label}
                      className="exodus-profile__section"
                      open={section.label === profile.sections[0].label}
                    >
                      <summary>{section.label}</summary>
                      <p>{section.text}</p>
                    </details>
                  ))}
                </div>

                <p className="label c-panel__label">Relationships in the text</p>
                <ul className="exodus-profile__relations">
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
                <div className="exodus-profile__events">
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
                <p className="c-panel__note">{EXODUS_TRANSLATION_NOTE}</p>
              </>
            ) : state.panel === 'map' || state.panel === 'journey' ? (
              <>
                <h2 className="c-panel__title" id="exodus-panel-title">
                  The journey of Moses
                </h2>
                <p className="c-panel__ref">
                  Egypt, Madian and Horeb · twelve steps · each identification labelled
                </p>
                <ExodusJourneyMap />
                <p className="c-panel__note">
                  A schematic map, not a survey. The wilderness route and the crossing of the sea
                  belong to Part 05B and are not drawn here.
                </p>
                <p className="exodus-journey__actions">
                  <a className="c-link" href="#genesis-complete">
                    The Genesis world map →
                  </a>
                </p>
              </>
            ) : state.panel === 'name' ? (
              <>
                <h2 className="c-panel__title" id="exodus-panel-title">
                  The divine Name
                </h2>
                <p className="c-panel__ref">Exodus 3:13–22 · Douay–Rheims</p>
                <div className="exodus-name">
                  <div className="exodus-name__glyph" aria-label="The four consonants of the divine name, read as Lord">
                    <span className="exodus-name__letters" lang="he" aria-hidden="true">
                      יהוה
                    </span>
                    <span className="exodus-name__letters" aria-hidden="true">
                      YHWH
                    </span>
                    <span className="exodus-name__english">“I AM WHO AM”</span>
                    <p className="exodus-name__caption">
                      The four consonants are written here as a scholarly convention for the Name.
                      Their ancient pronunciation is not certain, and the text is not a spell.
                    </p>
                  </div>
                  {EXODUS_DIVINE_NAME.map((stage) => (
                    <section key={stage.id} className="exodus-name__stage" data-stage={stage.id}>
                      <p className="label">{stage.label}</p>
                      <h3 className="exodus-name__title">{stage.title}</h3>
                      <p>{stage.body}</p>
                      {stage.quote ? (
                        <blockquote className="exodus-name__quote">
                          “{stage.quote}”
                          <cite>{stage.quoteRef} · Douay–Rheims</cite>
                        </blockquote>
                      ) : null}
                      {stage.catechism?.length ? (
                        <ul className="c-panel__ccc">
                          {stage.catechism.map((note, index) => (
                            <li key={`${note.ref}-${index}`}>
                              <strong>{note.ref}</strong> — {note.summary}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </section>
                  ))}
                  <p className="c-panel__note">
                    The sacred text is quoted exactly. The letters YHWH are a scholarly convention
                    for the four consonants, not a pronunciation. No single English rendering is
                    presented here as the only faithful one.
                  </p>
                </div>
              </>
            ) : state.panel === 'family' ? (
              <>
                <h2 className="c-panel__title" id="exodus-panel-title">
                  The family of Moses
                </h2>
                <p className="c-panel__ref">Exodus 2 · 4 · 6 · stated, inferred and traditional bonds marked</p>
                <div className="exodus-family__strip" aria-label="Characters">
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
                      {EXODUS_PROFILES[id].name}
                    </button>
                  ))}
                </div>
                <ExodusFamilyTree />
              </>
            ) : state.panel === 'timeline' ? (
              <>
                <h2 className="c-panel__title" id="exodus-panel-title">
                  Exodus 1–6
                </h2>
                <p className="c-panel__ref">Six chapters · Douay–Rheims · dates are not given by the text</p>
                <ol className="exodus-timeline">
                  {EXODUS_TIMELINE.map((entry) => (
                    <li key={entry.id} data-active={entry.chapter === state.chapter}>
                      <button
                        type="button"
                        onClick={() => {
                          patchWorld({ panel: 'none' })
                          goToChapter(entry.chapter)
                        }}
                      >
                        <span className="exodus-timeline__num">{String(entry.order).padStart(2, '0')}</span>
                        <span className="exodus-timeline__title">{entry.label}</span>
                        <span className="exodus-timeline__ref">
                          {entry.reference} · {entry.era}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </>
            ) : state.panel === 'theology' ? (
              <>
                <h2 className="c-panel__title" id="exodus-panel-title">
                  {chapter.title.toLowerCase()}
                </h2>
                <p className="c-panel__ref">{chapter.verseRef}</p>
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

                  <p className="label c-panel__label">Threads through Exodus 1–6</p>
                  <ul className="exodus-themes">
                    {EXODUS_THEMES.map((theme) => (
                      <li key={theme.id}>
                        <strong>{theme.title}</strong>
                        <p>{theme.body}</p>
                        <span>{theme.scripture.join(' · ')}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="c-panel__note">{EXODUS_TRANSLATION_NOTE}</p>
                </div>
              </>
            ) : (
              <>
                <h2 className="c-panel__title" id="exodus-panel-title">
                  {chapter.title.toLowerCase()}
                </h2>
                <p className="c-panel__ref">
                  {chapter.verseRef} · {chapter.quoteRef}
                </p>

                <div className="c-panel__body">
                  {chapter.verses.map((verse) => (
                    <p className="c-panel__verse" key={verse.ref}>
                      <span title={verse.ref}>{verse.ref.split(':').pop()}</span>
                      {verse.text}
                    </p>
                  ))}
                  <p className="c-panel__note">{EXODUS_TRANSLATION_NOTE}</p>
                </div>
              </>
            )}
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  )
}
