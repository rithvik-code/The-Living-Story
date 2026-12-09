import { motion } from 'framer-motion'
import { GENEALOGY, type AfterEdenChapter } from '../../data/afterEden'
import { RevealWords } from '../type/Reveal'
import { useReducedMotion } from '../../lib/hooks/useReducedMotion'
import { openPanel, openDiscovery, focusGeneration } from '../../lib/afterEden/afterEdenStore'
import { continueStory, enterExploration, goToChapter } from '../../lib/afterEden/afterEdenControls'
import { worldAudio } from '../../lib/audio/worldAudio'

/**
 * One movement of Genesis 4–11. The world sits behind it; this is the voice
 * that names what the eye is seeing, and the door to the wider text.
 */
export function AfterEdenChapterSection({ chapter }: { chapter: AfterEdenChapter }) {
  const reduced = useReducedMotion()
  const isOpening = chapter.index === 0
  const isLast = chapter.index === 20

  const panel = (kind: 'scripture' | 'theology' | 'genealogy' | 'map') => () => {
    worldAudio.cue('select')
    openPanel(kind)
  }

  return (
    <section
      className={`after-chapter${isOpening ? ' after-chapter--gate' : ''}`}
      id={`world-${chapter.index}`}
      data-index={chapter.index}
      data-act={chapter.act}
      data-align={chapter.align}
      aria-labelledby={`world-title-${chapter.index}`}
    >
      <motion.div
        className="after-chapter__content"
        initial={reduced ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-16% 0px' }}
        transition={{ duration: 1.2, ease: [0.22, 0.61, 0.24, 1] }}
      >
        <p className="day__eyebrow">
          <span>{chapter.eyebrow}</span>
          <span className="day__ref">{chapter.verseRef}</span>
        </p>

        <h2 className="after-chapter__title" id={`world-title-${chapter.index}`}>
          <RevealWords text={chapter.title} />
        </h2>

        {chapter.subtitle ? (
          <p className="after-chapter__subtitle">
            {chapter.subtitle}
            <span className="after-tag">Editorial text · not Scripture</span>
          </p>
        ) : null}

        <blockquote className="day__quote">
          <p>“{chapter.quote}”</p>
          <cite>{chapter.quoteRef} · Douay–Rheims</cite>
        </blockquote>

        <div className="after-chapter__actions">
          {isOpening ? (
            <>
              <button type="button" className="cta" onClick={continueStory} data-cursor="Continue the story">
                <span className="cta__dot" aria-hidden="true" />
                Continue the story
              </button>
              <button type="button" className="c-link" onClick={enterExploration}>
                Explore the world
              </button>
              <button type="button" className="c-link" onClick={panel('scripture')}>
                Open the Scripture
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
              {chapter.index === 1 ? (
                <>
                  <button
                    type="button"
                    className="c-link"
                    onClick={() => {
                      worldAudio.cue('select')
                      openPanel('cain')
                    }}
                  >
                    Who is Cain?
                  </button>
                  <button
                    type="button"
                    className="c-link"
                    onClick={() => {
                      worldAudio.cue('select')
                      openPanel('abel')
                    }}
                  >
                    Who is Abel?
                  </button>
                </>
              ) : null}
              {chapter.index === 2 ? (
                <>
                  <button
                    type="button"
                    className="c-link"
                    onClick={() => {
                      worldAudio.cue('select')
                      openDiscovery('altar-cain')
                    }}
                  >
                    Cain’s offering
                  </button>
                  <button
                    type="button"
                    className="c-link"
                    onClick={() => {
                      worldAudio.cue('select')
                      openDiscovery('altar-abel')
                    }}
                  >
                    Abel’s offering
                  </button>
                </>
              ) : null}
              {chapter.index === 6 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    focusGeneration('adam')
                    openPanel('genealogy')
                  }}
                >
                  Walk the genealogy
                </button>
              ) : null}
              {chapter.index === 7 ? (
                <>
                  <button
                    type="button"
                    className="c-link"
                    onClick={() => {
                      worldAudio.cue('select')
                      openPanel('enoch')
                    }}
                  >
                    Who is Enoch?
                  </button>
                  <button
                    type="button"
                    className="c-link"
                    onClick={() => {
                      worldAudio.cue('select')
                      openPanel('noah')
                    }}
                  >
                    Who is Noah?
                  </button>
                </>
              ) : null}
              {chapter.index === 9 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    openPanel('noah')
                  }}
                >
                  Who is Noah?
                </button>
              ) : null}
              {[10, 11, 15].includes(chapter.index) ? (
                <button type="button" className="c-link" onClick={enterExploration}>
                  {chapter.index === 10 ? 'Walk around the ark' : 'Explore this place'}
                </button>
              ) : null}
              {chapter.index === 13 ? (
                <>
                  <button type="button" className="c-link" onClick={panel('scripture')}>
                    What the text says
                  </button>
                  <button type="button" className="c-link" onClick={enterExploration}>
                    Walk inside the ark
                  </button>
                </>
              ) : null}
              {[16, 17, 18, 19].includes(chapter.index) ? (
                <button type="button" className="c-link" onClick={panel('map')}>
                  Find it on the map
                </button>
              ) : null}
              {chapter.index === 15 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    worldAudio.cue('select')
                    openDiscovery('rainbow')
                  }}
                >
                  The sign of the covenant
                </button>
              ) : null}
            </>
          )}
        </div>

        {chapter.index === 6 || chapter.index === 7 ? (
          <div className="after-ribbon" aria-label="The generations of Genesis 5">
            <p className="after-ribbon__label">The line, in order</p>
            <div className="after-ribbon__names">
              {GENEALOGY.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  className="after-ribbon__name"
                  data-emphasis={Boolean(node.emphasis)}
                  onClick={() => {
                    worldAudio.cue('select')
                    focusGeneration(node.id)
                    openPanel('genealogy')
                  }}
                >
                  {node.name}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {isLast ? (
          <div className="after-closing">
            <p className="after-closing__kicker">Part 05</p>
            <p className="after-closing__title">The story of a promise.</p>
            <p className="after-closing__text">
              The city is behind them and the road is open. Genesis turns next to a
              family in Mesopotamia, and to a call that begins the story of Israel.
            </p>
            <div className="after-closing__actions">
              <a className="cta" href="#abraham" data-cursor="Continue to Abraham">
                <span className="cta__dot" aria-hidden="true" />
                Continue to Abraham and the Promise
              </a>
              <button type="button" className="c-link" onClick={() => goToChapter(0)}>
                Return to the beginning
              </button>
              <button type="button" className="c-link" onClick={panel('map')}>
                The world map
              </button>
              <a className="c-link" href="#eden">
                Back to the garden
              </a>
            </div>
          </div>
        ) : null}
      </motion.div>

      {chapter.hint ? (
        <p className="after-chapter__hint" aria-hidden="true">
          {chapter.hint}
        </p>
      ) : null}
    </section>
  )
}
