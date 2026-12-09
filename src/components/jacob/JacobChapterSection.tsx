import { useState } from 'react'
import { motion } from 'framer-motion'
import type { JacobChapter } from '../../data/jacob'
import { JACOB_PROFILES, type JacobProfileId } from '../../data/jacobPeople'
import { RevealWords } from '../type/Reveal'
import { useReducedMotion } from '../../lib/hooks/useReducedMotion'
import {
  openPanel,
  openDiscovery,
  focusPerson,
  focusLocation,
  focusJourney,
  patchWorld,
} from '../../lib/jacob/jacobStore'
import { continueStory, enterExploration, goToChapter } from '../../lib/jacob/jacobControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const THEMES = [
  {
    key: 'promise',
    label: 'The promise passes on',
    verse: 'Genesis 25:11',
    text: 'Abraham is buried and the blessing moves to Isaac in a single sentence. The promise is not tied to one man’s lifetime.',
  },
  {
    key: 'blessing',
    label: 'A blessing taken',
    verse: 'Genesis 27:19–29',
    text: 'Jacob wears his brother’s clothes and lies to his blind father. The blessing is real, and so is the lie. The story lets both stand.',
  },
  {
    key: 'reconciliation',
    label: 'Two brothers meet',
    verse: 'Genesis 33:4',
    text: 'Esau runs to the brother who stole from him, embraces him and weeps. The past is not undone, and the meeting is still real.',
  },
]

const PROFILE_BUTTONS: Partial<Record<number, JacobProfileId[]>> = {
  2: ['isaac', 'rebekah'],
  3: ['rebekah'],
  4: ['esau', 'jacob'],
  5: ['esau'],
  6: ['esau', 'jacob'],
  7: ['isaac'],
  8: ['isaac'],
  9: ['isaac'],
  10: ['isaac', 'rebekah', 'jacob'],
  11: ['esau', 'isaac'],
  12: ['jacob', 'rebekah'],
  13: ['jacob'],
  14: ['jacob'],
  15: ['jacob'],
  16: ['jacob', 'rachel', 'laban'],
  17: ['leah', 'rachel', 'laban'],
  18: ['leah', 'rachel'],
  19: ['laban', 'jacob'],
  20: ['jacob', 'rachel'],
  21: ['laban', 'jacob'],
  22: ['jacob'],
  23: ['jacob'],
  24: ['jacob'],
  25: ['esau', 'jacob'],
  26: ['esau', 'jacob'],
  27: ['dinah', 'simeon', 'levi'],
  28: ['jacob'],
  29: ['rachel', 'benjamin'],
  30: ['isaac', 'esau', 'jacob'],
  31: ['joseph', 'benjamin'],
}

/**
 * One chapter of Genesis 25–36. The world sits behind it; this is the voice
 * that names what the eye is seeing, and the door to the wider text.
 */
export function JacobChapterSection({ chapter }: { chapter: JacobChapter }) {
  const reduced = useReducedMotion()
  const isOpening = chapter.index === 0
  const isTitle = chapter.index === 1
  const isLast = chapter.index === 31
  const [theme, setTheme] = useState<string | null>(null)

  const panel = (
    kind: 'scripture' | 'theology' | 'family' | 'map' | 'journey' | 'tribes',
  ) => () => {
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

  return (
    <section
      className={`jacob-chapter${isOpening ? ' jacob-chapter--gate' : ''}${
        isTitle ? ' jacob-chapter--title' : ''
      }`}
      id={`jacob-${chapter.index}`}
      data-index={chapter.index}
      data-act={chapter.act}
      data-align={chapter.align}
      aria-labelledby={`jacob-title-${chapter.index}`}
    >
      <motion.div
        className="jacob-chapter__content"
        initial={reduced ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-16% 0px' }}
        transition={{ duration: 1.2, ease: [0.22, 0.61, 0.24, 1] }}
      >
        <p className="day__eyebrow">
          <span>{chapter.eyebrow}</span>
          <span className="day__ref">{chapter.verseRef}</span>
        </p>

        <h2 className="jacob-chapter__title" id={`jacob-title-${chapter.index}`}>
          <RevealWords text={chapter.title} />
        </h2>

        {chapter.subtitle ? (
          <p className="jacob-chapter__subtitle">
            {chapter.subtitle}
            <span className="after-tag">
              {isOpening || isTitle || isLast ? 'Editorial text · not Scripture' : 'Narrative heading'}
            </span>
          </p>
        ) : null}

        <blockquote className="day__quote">
          <p>“{chapter.quote}”</p>
          <cite>{chapter.quoteRef} · Douay–Rheims</cite>
        </blockquote>

        {/* the threads of the story, made interactive */}
        {isTitle ? (
          <div className="jacob-promises" aria-label="Five threads of Genesis 25–36">
            {THEMES.map((item) => (
              <div key={item.key} className="jacob-promises__item" data-open={theme === item.key}>
                <button
                  type="button"
                  className="jacob-promises__button"
                  aria-expanded={theme === item.key}
                  onClick={() => {
                    worldAudio.cue('select')
                    setTheme(theme === item.key ? null : item.key)
                  }}
                >
                  <span className="jacob-promises__num">
                    {String(THEMES.findIndex((entry) => entry.key === item.key) + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </button>
                {theme === item.key ? (
                  <p className="jacob-promises__text">
                    {item.text}
                    <span className="jacob-promises__ref">{item.verse}</span>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        <div className="jacob-chapter__actions">
          {isOpening ? (
            <>
              <button type="button" className="cta" onClick={continueStory} data-cursor="Continue the story">
                <span className="cta__dot" aria-hidden="true" />
                Continue the story
              </button>
              <button type="button" className="c-link" onClick={enterExploration}>
                Explore the land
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
              <button type="button" className="cta" onClick={jump(2)} data-cursor="Begin with Isaac">
                <span className="cta__dot" aria-hidden="true" />
                Begin with Isaac
              </button>
              <button type="button" className="c-link" onClick={panel('family')}>
                The family tree
              </button>
              <button type="button" className="c-link" onClick={panel('tribes')}>
                The twelve sons
              </button>
              <button type="button" className="c-link" onClick={panel('journey')}>
                Follow the journey
              </button>
            </>
          ) : (
            <>
              <button type="button" className="c-link" onClick={panel('scripture')}>
                Read the passage
              </button>
              <button type="button" className="c-link" onClick={panel('theology')}>
                Commentary &amp; teaching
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
                  Who is {JACOB_PROFILES[id].name}?
                </button>
              ))}

              {chapter.index === 2 || chapter.index === 18 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusPerson(chapter.index === 2 ? 'isaac' : 'jacob')
                    openPanel('family')
                  }}
                >
                  In the family tree
                </button>
              ) : null}

              {chapter.index === 2 || chapter.index === 9 ? (
                <button type="button" className="c-link" onClick={place('beersheba')}>
                  Beersheba on the map
                </button>
              ) : null}

              {chapter.index === 7 ? (
                <button type="button" className="c-link" onClick={place('gerar')}>
                  Gerar on the map
                </button>
              ) : null}

              {chapter.index === 8 ? (
                <button type="button" className="c-link" onClick={discover('well-isaac')}>
                  The disputed wells
                </button>
              ) : null}

              {chapter.index === 10 || chapter.index === 11 ? (
                <button type="button" className="c-link" onClick={discover('blessing')}>
                  The blessing of Isaac
                </button>
              ) : null}

              {chapter.index === 6 ? (
                <button type="button" className="c-link" onClick={discover('birthright')}>
                  The birthright
                </button>
              ) : null}

              {chapter.index === 12 ? (
                <>
                  <button
                    type="button"
                    className="c-link"
                    onClick={() => {
                      worldAudio.cue('select')
                      focusJourney(3)
                      openPanel('map')
                    }}
                  >
                    The road to Haran
                  </button>
                  <button type="button" className="c-link" onClick={place('bethel')}>
                    Bethel on the map
                  </button>
                </>
              ) : null}

              {chapter.index >= 13 && chapter.index <= 15 ? (
                <>
                  <button type="button" className="c-link" onClick={discover('ladder')}>
                    The ladder
                  </button>
                  <button type="button" className="c-link" onClick={discover('stone-bethel')}>
                    The stone of Bethel
                  </button>
                  <button type="button" className="c-link" onClick={place('bethel')}>
                    Bethel on the map
                  </button>
                </>
              ) : null}

              {chapter.index === 16 ? (
                <>
                  <button type="button" className="c-link" onClick={discover('well-haran')}>
                    The well at Haran
                  </button>
                  <button type="button" className="c-link" onClick={place('haran')}>
                    Haran on the map
                  </button>
                </>
              ) : null}

              {chapter.index === 17 ? (
                <>
                  <button type="button" className="c-link" onClick={discover('leah')}>
                    Leah
                  </button>
                  <button type="button" className="c-link" onClick={discover('rachel')}>
                    Rachel
                  </button>
                </>
              ) : null}

              {chapter.index === 18 ? (
                <>
                  <button type="button" className="c-link" onClick={panel('tribes')}>
                    The twelve sons
                  </button>
                  <button type="button" className="c-link" onClick={place('paddan-aram')}>
                    Paddan-Aram on the map
                  </button>
                </>
              ) : null}

              {chapter.index === 20 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusJourney(5)
                    openPanel('map')
                  }}
                >
                  The departure from Haran
                </button>
              ) : null}

              {chapter.index === 22 ? (
                <button type="button" className="c-link" onClick={place('mahanaim')}>
                  Mahanaim on the map
                </button>
              ) : null}

              {chapter.index === 23 ? (
                <>
                  <button type="button" className="c-link" onClick={discover('wrestling')}>
                    The struggle at the Jabbok
                  </button>
                  <button type="button" className="c-link" onClick={place('jabbok')}>
                    The ford on the map
                  </button>
                </>
              ) : null}

              {chapter.index === 24 ? (
                <>
                  <button type="button" className="c-link" onClick={discover('peniel')}>
                    Peniel
                  </button>
                  <button type="button" className="c-link" onClick={place('peniel')}>
                    Peniel on the map
                  </button>
                </>
              ) : null}

              {chapter.index === 25 ? (
                <>
                  <button type="button" className="c-link" onClick={discover('reunion')}>
                    The reunion
                  </button>
                  <button type="button" className="c-link" onClick={place('seir')}>
                    Seir on the map
                  </button>
                </>
              ) : null}

              {chapter.index === 26 ? (
                <button type="button" className="c-link" onClick={place('succoth')}>
                  Succoth on the map
                </button>
              ) : null}

              {chapter.index === 27 ? (
                <>
                  <button type="button" className="c-link" onClick={discover('dinah')}>
                    Dinah, read with care
                  </button>
                  <button type="button" className="c-link" onClick={place('shechem')}>
                    Shechem on the map
                  </button>
                </>
              ) : null}

              {chapter.index === 28 ? (
                <button type="button" className="c-link" onClick={place('bethel')}>
                  Bethel on the map
                </button>
              ) : null}

              {chapter.index === 29 ? (
                <button type="button" className="c-link" onClick={discover('rachel-tomb')}>
                  The grave of Rachel
                </button>
              ) : null}

              {chapter.index === 30 ? (
                <button type="button" className="c-link" onClick={place('edom')}>
                  Edom on the map
                </button>
              ) : null}

              {chapter.index === 31 ? (
                <button type="button" className="c-link" onClick={discover('twelve')}>
                  The twelve sons
                </button>
              ) : null}

              <button type="button" className="c-link" onClick={enterExploration}>
                Explore this place
              </button>
            </>
          )}
        </div>

        {isLast ? (
          <div className="jacob-closing">
            <p className="jacob-closing__kicker">Part 07 · The story turns toward Joseph</p>
            <p className="jacob-closing__title">One son would change the destiny of his family.</p>
            <p className="jacob-closing__text">
              The house of Jacob is twelve sons and a daughter, and the promise now has a people
              around it. Genesis turns next to Joseph, to the pit, to Egypt and to a famine. That
              chapter has not been built yet. What is here ends with the family of Israel, and with
              the road leading on.
            </p>
            <div className="jacob-closing__actions">
              <button type="button" className="c-link" onClick={panel('tribes')}>
                The twelve sons
              </button>
              <button type="button" className="c-link" onClick={panel('family')}>
                The whole family
              </button>
              <button type="button" className="c-link" onClick={panel('journey')}>
                The whole journey
              </button>
              <button type="button" className="c-link" onClick={() => goToChapter(0)}>
                Return to the beginning
              </button>
              <a className="c-link" href="#abraham">
                Back to Abraham and the Promise
              </a>
            </div>
          </div>
        ) : null}
      </motion.div>

      {chapter.hint ? (
        <p className="jacob-chapter__hint" aria-hidden="true">
          {chapter.hint}
        </p>
      ) : null}
    </section>
  )
}
