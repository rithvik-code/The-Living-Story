import { motion } from 'framer-motion'
import type { EdenChapter } from '../../data/eden'
import { RevealWords } from '../type/Reveal'
import { useReducedMotion } from '../../lib/hooks/useReducedMotion'
import { openEdenPanel, openDiscovery } from '../../lib/eden/edenStore'
import { enterExploration, enterGarden, goToChapter } from '../../lib/eden/edenControls'
import { gardenAudio } from '../../lib/audio/gardenAudio'

interface EdenChapterProps {
  chapter: EdenChapter
}

/**
 * One movement of Genesis 2–3. The world sits behind it; this is the voice
 * that names what the eye is seeing, and the door to the wider text.
 */
export function EdenChapterSection({ chapter }: EdenChapterProps) {
  const reduced = useReducedMotion()
  const isGate = chapter.index === 0
  const isLast = chapter.index === 8

  const panel = (kind: 'scripture' | 'theology') => () => {
    gardenAudio.cue('select')
    openEdenPanel(kind)
  }

  return (
    <section
      className={`eden-chapter${isGate ? ' eden-chapter--gate' : ''}`}
      id={`eden-${chapter.index}`}
      data-index={chapter.index}
      data-align={chapter.align}
      aria-labelledby={`eden-title-${chapter.index}`}
    >
      <motion.div
        className="eden-chapter__content"
        initial={reduced ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-16% 0px' }}
        transition={{ duration: 1.2, ease: [0.22, 0.61, 0.24, 1] }}
      >
        <p className="day__eyebrow">
          <span>{chapter.eyebrow}</span>
          <span className="day__ref">{chapter.verseRef}</span>
        </p>

        <h2 className="eden-chapter__title" id={`eden-title-${chapter.index}`}>
          <RevealWords text={chapter.title} />
        </h2>

        {chapter.subtitle ? (
          <p className="eden-chapter__subtitle">
            {chapter.subtitle}
            <span className="eden-tag">Editorial description · not Scripture</span>
          </p>
        ) : null}

        <blockquote className="day__quote">
          <p>“{chapter.quote}”</p>
          <cite>
            {chapter.quoteRef} · Douay–Rheims
          </cite>
        </blockquote>

        <div className="eden-chapter__actions">
          {isGate ? (
            <>
              <button type="button" className="cta" onClick={enterGarden} data-cursor="Enter the garden">
                <span className="cta__dot" aria-hidden="true" />
                Enter the garden
              </button>
              <button type="button" className="c-link" onClick={enterExploration}>
                Explore freely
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
              {chapter.index === 2 || chapter.index === 3 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    gardenAudio.cue('select')
                    openEdenPanel(chapter.index === 2 ? 'adam' : 'eve')
                  }}
                >
                  {chapter.index === 2 ? 'Who is Adam?' : 'Who is Eve?'}
                </button>
              ) : null}
              {chapter.index === 4 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    gardenAudio.cue('select')
                    openDiscovery('tree-life')
                  }}
                >
                  The tree of life
                </button>
              ) : null}
              {chapter.index === 4 ? (
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    gardenAudio.cue('select')
                    openDiscovery('tree-knowledge')
                  }}
                >
                  The other tree
                </button>
              ) : null}
              {chapter.index === 8 ? (
                <button type="button" className="c-link" onClick={enterExploration}>
                  Walk in the garden again
                </button>
              ) : null}
            </>
          )}
        </div>

        {isLast ? (
          <div className="eden-closing">
            <p className="eden-closing__text">
              The garden is behind them. The promise is ahead. The story continues
              outside Eden — the first family, the first altar, the flood, and the
              world that waits for the Redeemer.
            </p>
            <div className="eden-closing__actions">
              <a className="cta" href="#after-eden" data-cursor="Continue to Part Four">
                <span className="cta__dot" aria-hidden="true" />
                The world after Eden
              </a>
              <button type="button" className="c-link" onClick={() => goToChapter(0)}>
                Return to the gate
              </button>
              <a className="c-link" href="#genesis">
                Back to the Creation
              </a>
            </div>
          </div>
        ) : null}
      </motion.div>

      {chapter.hint ? (
        <p className="eden-chapter__hint" aria-hidden="true">
          {chapter.hint}
        </p>
      ) : null}
    </section>
  )
}
