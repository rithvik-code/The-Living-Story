import { useState } from 'react'
import { motion } from 'framer-motion'
import type { ExodusChapter } from '../../data/exodus'
import { EXODUS_CLOSING, EXODUS_OPENING } from '../../data/exodus'
import { EXODUS_PROFILES, type ExodusProfileId } from '../../data/exodusPeople'
import { RevealWords } from '../type/Reveal'
import { useReducedMotion } from '../../lib/hooks/useReducedMotion'
import {
  openPanel,
  openDiscovery,
  focusLocation,
  focusJourney,
  patchWorld,
} from '../../lib/exodus/exodusStore'
import { continueStory, enterExploration, goToChapter } from '../../lib/exodus/exodusControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const THEMES = [
  {
    key: 'covenant',
    label: 'A covenant remembered',
    verse: 'Exodus 2:24 · 6:5',
    text: 'God hears the groaning of Israel and remembers the covenant made with Abraham, Isaac and Jacob. The promise is older than the slavery.',
  },
  {
    key: 'providence',
    label: 'A child preserved',
    verse: 'Exodus 2:3–10',
    text: 'The river meant to drown the children becomes the place where one child is drawn out. Providence works through danger, not around it.',
  },
  {
    key: 'vocation',
    label: 'A reluctant call',
    verse: 'Exodus 3:10–12',
    text: 'Moses objects, questions and asks to be excused. God answers with his presence, not with praise for Moses’ ability.',
  },
]

const PROFILE_BUTTONS: Partial<Record<number, ExodusProfileId[]>> = {
  0: ['jochebed', 'amram'],
  2: ['pharaoh'],
  3: ['elders'],
  4: ['shiphrah', 'puah', 'pharaoh'],
  5: ['shiphrah', 'puah'],
  6: ['jochebed', 'amram', 'miriam'],
  7: ['jochebed', 'miriam'],
  8: ['pharaohs-daughter', 'miriam', 'moses'],
  9: ['moses'],
  10: ['moses'],
  11: ['jethro', 'zipporah', 'moses'],
  12: ['zipporah', 'gershom', 'jethro'],
  13: ['moses', 'jethro'],
  14: ['moses', 'jethro'],
  15: ['moses'],
  16: ['moses'],
  17: ['moses'],
  18: ['moses'],
  19: ['moses'],
  20: ['moses'],
  21: ['elders', 'moses'],
  22: ['moses'],
  23: ['moses'],
  24: ['moses'],
  25: ['aaron', 'moses'],
  26: ['moses', 'zipporah', 'gershom', 'jethro'],
  27: ['zipporah', 'moses', 'gershom'],
  28: ['elders', 'aaron', 'moses'],
  29: ['pharaoh', 'moses', 'aaron'],
  30: ['elders', 'moses'],
  31: ['elders', 'moses'],
  32: ['moses'],
  33: ['moses'],
  34: ['moses', 'pharaoh'],
}

const DISCOVERY_BUTTONS: Record<number, string> = {
  0: 'settlement',
  2: 'throne',
  3: 'store-cities',
  4: 'midwife-command',
  5: 'midwives',
  6: 'hebrew-home',
  7: 'basket',
  8: 'princess',
  9: 'oversight',
  10: 'flight',
  11: 'well-midian',
  12: 'sephora',
  13: 'shepherd',
  14: 'mountain-path',
  15: 'burning-bush',
  16: 'sandals',
  17: 'affliction',
  18: 'who-am-i',
  19: 'name-question',
  20: 'divine-name',
  21: 'elders',
  22: 'staff',
  23: 'hand-sign',
  24: 'slow-tongue',
  25: 'aaron',
  26: 'return-road',
  27: 'lodging',
  28: 'elders-believed',
  29: 'pharaoh-refusal',
  30: 'brick-yards',
  31: 'officers',
  32: 'covenant-six',
  33: 'charge',
  34: 'teaser',
}

const PLACE_BUTTONS: Record<number, string> = {
  0: 'goshen',
  2: 'palace',
  3: 'brick-fields',
  4: 'palace',
  6: 'nile',
  7: 'nile',
  8: 'nile',
  9: 'brick-fields',
  10: 'midian',
  11: 'well-midian',
  12: 'midian',
  14: 'horeb',
  15: 'horeb',
  16: 'horeb',
  20: 'horeb',
  26: 'return-road',
  27: 'lodging',
  28: 'goshen',
  29: 'palace',
  30: 'brick-fields',
  31: 'brick-fields',
  32: 'goshen',
  33: 'palace',
}

const DISCOVERY_LABEL: Record<number, string> = {
  3: 'The store-cities',
  5: 'Two women before a king',
  7: 'The basket in the reeds',
  9: 'The deed in the sand',
  15: 'The bush that burned',
  19: 'What is his name?',
  20: 'The Name',
  22: 'What is in thy hand?',
  25: 'A brother is given',
  27: 'A difficult passage',
  29: 'Who is the Lord?',
  30: 'No straw, the same bricks',
  31: 'The officers’ complaint',
  32: 'The covenant remembered',
  34: 'The end of this part',
}

/**
 * One chapter of Exodus 1–6. The world sits behind it; this is the voice
 * that names what the eye is seeing, and the door to the wider text.
 */
export function ExodusChapterSection({ chapter }: { chapter: ExodusChapter }) {
  const reduced = useReducedMotion()
  const isOpening = chapter.special === 'opening'
  const isTitle = chapter.special === 'title'
  const isLast = chapter.special === 'closing'
  const [theme, setTheme] = useState<string | null>(null)

  const panel = (kind: 'scripture' | 'theology' | 'family' | 'map' | 'journey' | 'name') => () => {
    worldAudio.cue('select')
    openPanel(kind)
  }

  const discover = (id: string) => () => {
    worldAudio.cue('select')
    openDiscovery(id)
  }

  const place = (id: string) => () => {
    worldAudio.cue('select')
    focusLocation(id)
    openPanel('map')
  }

  const jump = (index: number) => () => {
    worldAudio.cue('select')
    patchWorld({ panel: 'none' })
    goToChapter(index)
  }

  const profiles = PROFILE_BUTTONS[chapter.index] ?? []
  const discovery = DISCOVERY_BUTTONS[chapter.index]
  const placeId = PLACE_BUTTONS[chapter.index]

  return (
    <section
      className={`exodus-chapter${isOpening ? ' exodus-chapter--gate' : ''}${
        isTitle ? ' exodus-chapter--title' : ''
      }${isLast ? ' exodus-chapter--closing' : ''}`}
      id={`exodus-${chapter.index}`}
      data-index={chapter.index}
      data-act={chapter.act}
      data-align={chapter.align}
      aria-labelledby={`exodus-title-${chapter.index}`}
    >
      <motion.div
        className="exodus-chapter__content"
        initial={reduced ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-16% 0px' }}
        transition={{ duration: 1.2, ease: [0.22, 0.61, 0.24, 1] }}
      >
        <p className="day__eyebrow">
          <span>{chapter.eyebrow}</span>
          <span className="day__ref">{chapter.verseRef}</span>
        </p>

        {isOpening ? (
          <>
            <div className="exodus-opening" aria-label="Opening of Exodus">
              <p className="exodus-opening__kicker">{EXODUS_OPENING.kicker}</p>
              {EXODUS_OPENING.lines.map((line, index) => (
                <p className="exodus-opening__line" key={line} style={{ ['--i' as string]: index }}>
                  {line}
                </p>
              ))}
              <h2 className="exodus-opening__title" id={`exodus-title-${chapter.index}`}>
                {EXODUS_OPENING.title}
              </h2>
              <p className="exodus-opening__tail">{EXODUS_OPENING.tail}</p>
              <p className="exodus-opening__note">{EXODUS_OPENING.note}</p>
            </div>
          </>
        ) : (
          <h2 className="exodus-chapter__title" id={`exodus-title-${chapter.index}`}>
            <RevealWords text={chapter.title} />
          </h2>
        )}

        {chapter.subtitle ? (
          <p className="exodus-chapter__subtitle">
            {chapter.subtitle}
            <span className="after-tag">
              {isOpening || isTitle || isLast ? 'Editorial text · not Scripture' : 'Narrative heading'}
            </span>
          </p>
        ) : null}

        {!isOpening ? (
          <blockquote className="day__quote">
            <p>“{chapter.quote}”</p>
            <cite>
              {chapter.quoteRef} · Douay–Rheims
            </cite>
          </blockquote>
        ) : null}

        {isTitle ? (
          <div className="exodus-promises" aria-label="Three threads of Exodus 1–6">
            {THEMES.map((item) => (
              <div key={item.key} className="exodus-promises__item" data-open={theme === item.key}>
                <button
                  type="button"
                  className="exodus-promises__button"
                  aria-expanded={theme === item.key}
                  onClick={() => {
                    worldAudio.cue('select')
                    setTheme(theme === item.key ? null : item.key)
                  }}
                >
                  <span className="exodus-promises__num">
                    {String(THEMES.findIndex((entry) => entry.key === item.key) + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </button>
                {theme === item.key ? (
                  <p className="exodus-promises__text">
                    {item.text}
                    <span className="exodus-promises__ref">{item.verse}</span>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        <div className="exodus-chapter__actions">
          {isOpening ? (
            <>
              <button type="button" className="cta" onClick={continueStory} data-cursor="Continue the story">
                <span className="cta__dot" aria-hidden="true" />
                Continue the story
              </button>
              <button type="button" className="c-link" onClick={enterExploration}>
                Explore the settlement
              </button>
              <button type="button" className="c-link" onClick={panel('journey')}>
                Begin the journey
              </button>
              <button type="button" className="c-link" onClick={panel('map')}>
                The world map
              </button>
            </>
          ) : isTitle ? (
            <>
              <button type="button" className="cta" onClick={jump(2)} data-cursor="Begin in Egypt">
                <span className="cta__dot" aria-hidden="true" />
                Begin in Egypt
              </button>
              <button type="button" className="c-link" onClick={panel('family')}>
                The family of Moses
              </button>
              <button type="button" className="c-link" onClick={panel('name')}>
                The divine Name
              </button>
              <button type="button" className="c-link" onClick={panel('journey')}>
                Follow the journey
              </button>
              <button type="button" className="c-link" onClick={panel('map')}>
                The world map
              </button>
            </>
          ) : (
            <>
              <button type="button" className="c-link" onClick={panel('scripture')}>
                Read the passage
              </button>
              <button type="button" className="c-link" onClick={panel('theology')}>
                Catholic understanding
              </button>

              {profiles.map((id) => (
                <button
                  key={id}
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    openPanel(id)
                  }}
                >
                  {id === 'elders' ? 'Who are the elders of Israel?' : `Who is ${EXODUS_PROFILES[id].name}?`}
                </button>
              ))}

              {discovery ? (
                <button type="button" className="c-link" onClick={discover(discovery)}>
                  {DISCOVERY_LABEL[chapter.index] ?? 'A discovery in this scene'}
                </button>
              ) : null}

              {placeId ? (
                <button type="button" className="c-link" onClick={place(placeId)}>
                  On the map
                </button>
              ) : null}

              {chapter.index === 16 || chapter.index === 17 ? (
                <button type="button" className="c-link" onClick={panel('name')}>
                  Enter the Name
                </button>
              ) : null}

              {chapter.index === 20 ? (
                <button type="button" className="c-link" onClick={panel('name')}>
                  The Name · a closer reading
                </button>
              ) : null}

              {chapter.index === 27 ? (
                <button type="button" className="c-link" onClick={panel('theology')}>
                  On a difficult passage
                </button>
              ) : null}

              {chapter.index === 25 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusJourney(9)
                    openPanel('journey')
                  }}
                >
                  The road back
                </button>
              ) : null}

              <button type="button" className="c-link" onClick={enterExploration}>
                Explore this place
              </button>
            </>
          )}
        </div>

        {isLast ? (
          <div className="exodus-closing" aria-label="The end of Part 05A">
            <p className="exodus-closing__kicker">Exodus 1–6 · The end of this part</p>
            <p className="exodus-closing__line">{EXODUS_CLOSING.first}</p>
            <p className="exodus-closing__line">{EXODUS_CLOSING.second}</p>
            <p className="exodus-closing__title">{EXODUS_CLOSING.title}</p>
            <p className="exodus-closing__text">{EXODUS_CLOSING.next}</p>
            <p className="exodus-closing__note">{EXODUS_CLOSING.note}</p>
            <div className="exodus-closing__actions">
              <a className="c-btn" href="#genesis-complete">
                Genesis — the complete journey
              </a>
              <button type="button" className="c-link" onClick={() => goToChapter(0)}>
                Return to the beginning of Exodus
              </button>
              <button type="button" className="c-link" onClick={panel('theology')}>
                Catholic understanding
              </button>
              <button type="button" className="c-link" onClick={panel('scripture')}>
                Read the whole text
              </button>
            </div>
          </div>
        ) : null}
      </motion.div>

      {chapter.hint ? (
        <p className="exodus-chapter__hint" aria-hidden="true">
          {chapter.hint}
        </p>
      ) : null}
    </section>
  )
}
