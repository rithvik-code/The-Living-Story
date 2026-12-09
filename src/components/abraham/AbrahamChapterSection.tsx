import { useState } from 'react'
import { motion } from 'framer-motion'
import type { AbrahamChapter } from '../../data/abraham'
import { ABRAHAM_PROFILES } from '../../data/abrahamPeople'
import { RevealWords } from '../type/Reveal'
import { useReducedMotion } from '../../lib/hooks/useReducedMotion'
import { openPanel, openDiscovery, focusPerson, focusLocation, focusJourney } from '../../lib/abraham/abrahamStore'
import { continueStory, enterExploration, goToChapter } from '../../lib/abraham/abrahamControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const PROMISES = [
  {
    key: 'land',
    label: 'A land',
    verse: 'Genesis 12:1',
    text: '“Come into the land which I shall shew thee.” The gift is named before it is seen, and Abram owns no ground in it until he buys a grave.',
  },
  {
    key: 'descendants',
    label: 'A great nation',
    verse: 'Genesis 12:2',
    text: '“I will make of thee a great nation.” The promise is given to a man whose wife is barren, and it is repeated as dust, as stars, and as sand.',
  },
  {
    key: 'blessing',
    label: 'A blessing for all',
    verse: 'Genesis 12:3',
    text: '“In thee shall all the kindred of the earth be blessed.” This is the widest of the three, and the whole Bible keeps returning to it.',
  },
]

const PROFILE_BUTTONS: Record<number, Array<'abraham' | 'sarah' | 'lot' | 'hagar' | 'ishmael' | 'isaac' | 'melchizedek' | 'rebekah' | 'visitors'>> = {
  2: ['abraham', 'sarah'],
  5: ['abraham'],
  9: ['sarah'],
  11: ['lot'],
  13: ['melchizedek'],
  17: ['hagar'],
  18: ['ishmael'],
  19: ['abraham', 'sarah'],
  21: ['visitors'],
  25: ['isaac'],
  26: ['hagar', 'ishmael'],
  28: ['isaac'],
  30: ['sarah'],
  31: ['rebekah'],
}

/**
 * One chapter of Genesis 12–25. The world sits behind it; this is the voice
 * that names what the eye is seeing, and the door to the wider text.
 */
export function AbrahamChapterSection({ chapter }: { chapter: AbrahamChapter }) {
  const reduced = useReducedMotion()
  const isOpening = chapter.index === 0
  const isTitle = chapter.index === 1
  const isLast = chapter.index === 32
  const [promise, setPromise] = useState<string | null>(null)

  const panel = (kind: 'scripture' | 'theology' | 'family' | 'map' | 'journey') => () => {
    worldAudio.cue('select')
    openPanel(kind)
  }

  const profiles = PROFILE_BUTTONS[chapter.index] ?? []

  return (
    <section
      className={`abraham-chapter${isOpening ? ' abraham-chapter--gate' : ''}${
        isTitle ? ' abraham-chapter--title' : ''
      }`}
      id={`abraham-${chapter.index}`}
      data-index={chapter.index}
      data-act={chapter.act}
      data-align={chapter.align}
      aria-labelledby={`abraham-title-${chapter.index}`}
    >
      <motion.div
        className="abraham-chapter__content"
        initial={reduced ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-16% 0px' }}
        transition={{ duration: 1.2, ease: [0.22, 0.61, 0.24, 1] }}
      >
        <p className="day__eyebrow">
          <span>{chapter.eyebrow}</span>
          <span className="day__ref">{chapter.verseRef}</span>
        </p>

        <h2 className="abraham-chapter__title" id={`abraham-title-${chapter.index}`}>
          <RevealWords text={chapter.title} />
        </h2>

        {chapter.subtitle ? (
          <p className="abraham-chapter__subtitle">
            {chapter.subtitle}
            <span className="after-tag">
              {isOpening || isTitle || chapter.index === 25 ? 'Editorial text · not Scripture' : 'Narrative heading'}
            </span>
          </p>
        ) : null}

        <blockquote className="day__quote">
          <p>“{chapter.quote}”</p>
          <cite>{chapter.quoteRef} · Douay–Rheims</cite>
        </blockquote>

        {/* the three promises, made interactive */}
        {chapter.index === 1 ? (
          <div className="abraham-promises" aria-label="The three promises of Genesis 12">
            {PROMISES.map((item) => (
              <div key={item.key} className="abraham-promises__item" data-open={promise === item.key}>
                <button
                  type="button"
                  className="abraham-promises__button"
                  aria-expanded={promise === item.key}
                  onClick={() => {
                    worldAudio.cue('select')
                    setPromise(promise === item.key ? null : item.key)
                  }}
                >
                  <span className="abraham-promises__num">
                    {String(PROMISES.findIndex((p) => p.key === item.key) + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </button>
                {promise === item.key ? (
                  <p className="abraham-promises__text">
                    {item.text}
                    <span className="abraham-promises__ref">{item.verse}</span>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        <div className="abraham-chapter__actions">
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
                  Who is {ABRAHAM_PROFILES[id].name}?
                </button>
              ))}

              {chapter.index === 3 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusJourney(0)
                    openPanel('journey')
                  }}
                >
                  Follow the route on the map
                </button>
              ) : null}

              {chapter.index === 5 || chapter.index === 6 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusLocation(chapter.index === 5 ? 'shechem' : 'bethel')
                    openPanel('map')
                  }}
                >
                  Find {chapter.index === 5 ? 'Shechem' : 'Bethel'} on the map
                </button>
              ) : null}

              {chapter.index === 7 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusLocation('canaan')
                    openPanel('map')
                  }}
                >
                  See the land on the map
                </button>
              ) : null}

              {chapter.index === 9 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    openDiscovery('nile')
                  }}
                >
                  The Nile and the famine
                </button>
              ) : null}

              {chapter.index === 13 || chapter.index === 14 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    openDiscovery('bread-wine')
                  }}
                >
                  Bread and wine
                </button>
              ) : null}

              {chapter.index === 15 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    openDiscovery('stars')
                  }}
                >
                  Number the stars
                </button>
              ) : null}

              {chapter.index === 16 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    openDiscovery('covenant-fire')
                  }}
                >
                  The lamp of fire
                </button>
              ) : null}

              {chapter.index === 17 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    openDiscovery('well-hagar')
                  }}
                >
                  The well in the wilderness
                </button>
              ) : null}

              {[5, 7, 9, 12, 15, 17, 21, 25, 27, 30, 31].includes(chapter.index) ? (
                <button type="button" className="c-link" onClick={enterExploration}>
                  Explore this place
                </button>
              ) : null}

              {chapter.index === 19 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusPerson('abraham')
                    openPanel('family')
                  }}
                >
                  The family tree
                </button>
              ) : null}

              {chapter.index === 21 || chapter.index === 22 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    openDiscovery('oaks-mamre')
                  }}
                >
                  The oaks of Mamre
                </button>
              ) : null}

              {chapter.index === 25 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusPerson('isaac')
                    openPanel('family')
                  }}
                >
                  Isaac in the family tree
                </button>
              ) : null}

              {chapter.index === 28 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    openDiscovery('ram')
                  }}
                >
                  The ram in the thicket
                </button>
              ) : null}

              {chapter.index === 30 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusLocation('hebron')
                    openPanel('map')
                  }}
                >
                  Hebron on the map
                </button>
              ) : null}
            </>
          )}
        </div>

        {isLast ? (
          <div className="abraham-closing">
            <p className="abraham-closing__kicker">The promise continues</p>
            <p className="abraham-closing__title">The story of Isaac and Jacob awaits.</p>
            <p className="abraham-closing__text">
              Abraham is buried in the cave he bought, and the promise passes to his son. Genesis
              turns next to Isaac, to twins who struggle before they are born, and to a household
              through which the promise becomes a people.
            </p>
            <div className="abraham-closing__actions">
              <a className="cta" href="#jacob" data-cursor="Continue to Isaac, Jacob and Esau">
                <span className="cta__dot" aria-hidden="true" />
                Continue to Isaac, Jacob and Esau
              </a>
              <button type="button" className="c-link" onClick={() => goToChapter(0)}>
                Return to the beginning
              </button>
              <button type="button" className="c-link" onClick={panel('family')}>
                The family tree
              </button>
              <button type="button" className="c-link" onClick={panel('journey')}>
                The whole journey
              </button>
              <a className="c-link" href="#after-eden">
                Back to the world after Eden
              </a>
            </div>
          </div>
        ) : null}
      </motion.div>

      {chapter.hint ? (
        <p className="abraham-chapter__hint" aria-hidden="true">
          {chapter.hint}
        </p>
      ) : null}
    </section>
  )
}
