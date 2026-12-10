import { useState } from 'react'
import { motion } from 'framer-motion'
import type { JosephChapter } from '../../data/joseph'
import { JOSEPH_PROFILES, type JosephProfileId } from '../../data/josephPeople'
import { RevealWords } from '../type/Reveal'
import { useReducedMotion } from '../../lib/hooks/useReducedMotion'
import {
  openPanel,
  openDiscovery,
  focusPerson,
  focusLocation,
  focusJourney,
  patchWorld,
} from '../../lib/joseph/josephStore'
import { continueStory, enterExploration, goToChapter } from '../../lib/joseph/josephControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const THEMES = [
  {
    key: 'favour',
    label: 'A favoured son',
    verse: 'Genesis 37:3–4',
    text: 'Jacob loves Joseph above his sons and gives him a coat of divers colours. The text names the favouritism, and the envy it caused.',
  },
  {
    key: 'providence',
    label: 'Evil and good',
    verse: 'Genesis 50:20',
    text: 'The brothers meant harm. God meant preservation. Joseph names both, and does not call the harm good.',
  },
  {
    key: 'forgiveness',
    label: 'A family restored',
    verse: 'Genesis 45:4–8',
    text: 'Joseph weeps, reveals himself, and feeds the brothers who sold him. Forgiveness is a decision before it is a feeling.',
  },
]

const PROFILE_BUTTONS: Partial<Record<number, JosephProfileId[]>> = {
  0: ['jacob', 'joseph'],
  1: ['joseph'],
  2: ['jacob', 'joseph'],
  3: ['joseph', 'jacob'],
  4: ['joseph'],
  5: ['jacob', 'joseph'],
  6: ['joseph'],
  7: ['reuben', 'judah'],
  8: ['joseph'],
  9: ['judah', 'reuben'],
  10: ['jacob'],
  11: ['judah', 'tamar'],
  12: ['tamar', 'judah'],
  13: ['tamar', 'perez', 'zerah'],
  14: ['joseph', 'potiphar'],
  15: ['joseph', 'potiphars-wife', 'potiphar'],
  16: ['joseph'],
  17: ['joseph', 'cupbearer'],
  18: ['joseph', 'baker'],
  19: ['pharaoh'],
  20: ['pharaoh'],
  21: ['joseph', 'pharaoh', 'cupbearer'],
  22: ['joseph', 'pharaoh', 'aseneth'],
  23: ['joseph', 'manasseh', 'ephraim'],
  24: ['jacob', 'benjamin'],
  25: ['joseph', 'judah'],
  26: ['joseph', 'reuben'],
  27: ['judah', 'benjamin'],
  28: ['joseph', 'benjamin'],
  29: ['judah', 'joseph'],
  30: ['joseph', 'judah'],
  31: ['jacob', 'benjamin'],
  32: ['jacob', 'joseph'],
  33: ['jacob', 'joseph', 'pharaoh'],
  34: ['jacob', 'joseph', 'manasseh', 'ephraim'],
  35: ['jacob', 'joseph'],
  36: ['joseph', 'jacob'],
  37: ['joseph'],
}

const DISCOVERY_BUTTONS: Record<number, string> = {
  2: 'coat',
  3: 'coat',
  4: 'sheaves',
  5: 'stars',
  8: 'pit',
  9: 'sale',
  10: 'garment-grief',
  11: 'tamar',
  12: 'tamar',
  13: 'genealogy',
  14: 'potiphar-house',
  15: 'false-accusation',
  16: 'prison',
  17: 'cupbearer-dream',
  18: 'baker-dream',
  19: 'cows',
  20: 'grain-dream',
  21: 'interpretation',
  22: 'rise',
  23: 'granaries',
  24: 'famine',
  25: 'recognition',
  26: 'simeon',
  27: 'benjamin',
  28: 'cup',
  29: 'judah-plea',
  30: 'reveal',
  31: 'reunion',
  32: 'reunion',
  33: 'goshen',
  34: 'blessing',
  35: 'burial',
  36: 'providence',
  37: 'bones',
}

const PLACE_BUTTONS: Record<number, string> = {
  0: 'hebron',
  3: 'bethlehem',
  6: 'sichem',
  8: 'dothan',
  9: 'dothan',
  11: 'adullam',
  12: 'tamar-town',
  14: 'potiphar-house',
  16: 'prison',
  19: 'nile',
  21: 'palace',
  23: 'granary',
  32: 'goshen',
  33: 'goshen',
  35: 'machpelah',
}

/**
 * One chapter of Genesis 37–50. The world sits behind it; this is the voice
 * that names what the eye is seeing, and the door to the wider text.
 */
export function JosephChapterSection({ chapter }: { chapter: JosephChapter }) {
  const reduced = useReducedMotion()
  const isOpening = chapter.index === 0
  const isTitle = chapter.index === 1
  const isLast = chapter.index === 37
  const [theme, setTheme] = useState<string | null>(null)

  const panel = (kind: 'scripture' | 'theology' | 'family' | 'map' | 'journey' | 'tribes' | 'genealogy') => () => {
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
      className={`joseph-chapter${isOpening ? ' joseph-chapter--gate' : ''}${
        isTitle ? ' joseph-chapter--title' : ''
      }`}
      id={`joseph-${chapter.index}`}
      data-index={chapter.index}
      data-act={chapter.act}
      data-align={chapter.align}
      aria-labelledby={`joseph-title-${chapter.index}`}
    >
      <motion.div
        className="joseph-chapter__content"
        initial={reduced ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-16% 0px' }}
        transition={{ duration: 1.2, ease: [0.22, 0.61, 0.24, 1] }}
      >
        <p className="day__eyebrow">
          <span>{chapter.eyebrow}</span>
          <span className="day__ref">{chapter.verseRef}</span>
        </p>

        <h2 className="joseph-chapter__title" id={`joseph-title-${chapter.index}`}>
          <RevealWords text={chapter.title} />
        </h2>

        {chapter.subtitle ? (
          <p className="joseph-chapter__subtitle">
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

        {isTitle ? (
          <div className="joseph-promises" aria-label="Three threads of Genesis 37–50">
            {THEMES.map((item) => (
              <div key={item.key} className="joseph-promises__item" data-open={theme === item.key}>
                <button
                  type="button"
                  className="joseph-promises__button"
                  aria-expanded={theme === item.key}
                  onClick={() => {
                    worldAudio.cue('select')
                    setTheme(theme === item.key ? null : item.key)
                  }}
                >
                  <span className="joseph-promises__num">
                    {String(THEMES.findIndex((entry) => entry.key === item.key) + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </button>
                {theme === item.key ? (
                  <p className="joseph-promises__text">
                    {item.text}
                    <span className="joseph-promises__ref">{item.verse}</span>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        <div className="joseph-chapter__actions">
          {isOpening ? (
            <>
              <button type="button" className="cta" onClick={continueStory} data-cursor="Continue the story">
                <span className="cta__dot" aria-hidden="true" />
                Continue the story
              </button>
              <button type="button" className="c-link" onClick={enterExploration}>
                Explore the family land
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
              <button type="button" className="cta" onClick={jump(2)} data-cursor="Begin with the dreams">
                <span className="cta__dot" aria-hidden="true" />
                Begin with the dreams
              </button>
              <button type="button" className="c-link" onClick={panel('family')}>
                The family tree
              </button>
              <button type="button" className="c-link" onClick={panel('tribes')}>
                Joseph and the tribes
              </button>
              <button type="button" className="c-link" onClick={panel('genealogy')}>
                Judah’s line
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
                  Who is {JOSEPH_PROFILES[id].name}?
                </button>
              ))}

              {discovery ? (
                <button type="button" className="c-link" onClick={discover(discovery)}>
                  {chapter.index === 8
                    ? 'The pit'
                    : chapter.index === 30
                      ? 'The reveal'
                      : chapter.index === 36
                        ? 'Providence'
                        : chapter.index === 37
                          ? 'The bones of Joseph'
                          : 'A discovery in this scene'}
                </button>
              ) : null}

              {placeId ? (
                <button type="button" className="c-link" onClick={place(placeId)}>
                  On the map
                </button>
              ) : null}

              {chapter.index === 4 || chapter.index === 5 ? (
                <button type="button" className="c-link" onClick={panel('theology')}>
                  Dreams and divination
                </button>
              ) : null}

              {chapter.index === 11 || chapter.index === 12 || chapter.index === 13 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusPerson('tamar')
                    openPanel('family')
                  }}
                >
                  Tamar in the family tree
                </button>
              ) : null}

              {chapter.index === 34 ? (
                <button type="button" className="c-link" onClick={panel('tribes')}>
                  Ephraim and Manasseh
                </button>
              ) : null}

              {chapter.index === 31 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusJourney(10)
                    openPanel('map')
                  }}
                >
                  The road to Goshen
                </button>
              ) : null}

              <button type="button" className="c-link" onClick={enterExploration}>
                Explore this place
              </button>
            </>
          )}
        </div>

        {isLast ? (
          <div className="joseph-closing">
            <p className="joseph-closing__kicker">Genesis — complete</p>
            <p className="joseph-closing__title">The story will continue…</p>
            <p className="joseph-closing__text">
              The promise had survived famine, betrayal and Egypt. It had not yet become a nation,
              and the book ends before the Exodus. Genesis is complete in this project: creation,
              Eden, the world after Eden, Abraham, Isaac and Jacob, and now Joseph. The next movement
              belongs to Moses, to the plagues, to the sea and to the mountain, and it has not been
              begun here.
            </p>
            <div className="joseph-closing__actions">
              <a className="c-btn" href="#genesis-complete">
                Genesis — the complete journey
              </a>
              <a className="c-link" href="#genesis">
                Creation
              </a>
              <a className="c-link" href="#eden">
                Eden
              </a>
              <a className="c-link" href="#after-eden">
                After Eden
              </a>
              <a className="c-link" href="#abraham">
                Abraham and the Promise
              </a>
              <a className="c-link" href="#jacob">
                Isaac, Jacob and Esau
              </a>
              <button type="button" className="c-link" onClick={() => goToChapter(0)}>
                Return to the beginning of Joseph
              </button>
            </div>
          </div>
        ) : null}
      </motion.div>

      {chapter.hint ? (
        <p className="joseph-chapter__hint" aria-hidden="true">
          {chapter.hint}
        </p>
      ) : null}
    </section>
  )
}
