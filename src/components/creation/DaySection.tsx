import { motion } from 'framer-motion'
import type { CreationDay } from '../../data/creation'
import { RevealWords } from '../type/Reveal'
import { useReducedMotion } from '../../lib/hooks/useReducedMotion'
import { openPanel } from './controls'

interface DaySectionProps {
  day: CreationDay
  align: 'left' | 'right' | 'center'
  hint?: string
}

/**
 * The story card for one day. The world lives behind it; this is the voice
 * that names what the eye is seeing.
 */
export function DaySection({ day, align, hint }: DaySectionProps) {
  const reduced = useReducedMotion()

  return (
    <section
      className="creation-scene"
      id={`day-${day.index}`}
      data-day={day.index}
      data-align={align}
      aria-labelledby={`day-${day.index}-title`}
    >
      <motion.div
        className="day__content"
        initial={reduced ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-18% 0px' }}
        transition={{ duration: 1.1, ease: [0.22, 0.61, 0.24, 1] }}
      >
        <p className="day__eyebrow">
          <span>{day.eyebrow}</span>
          <span className="day__ref">{day.verseRef}</span>
        </p>

        <h2 className="day__title" id={`day-${day.index}-title`}>
          <RevealWords text={day.title} />
        </h2>

        <blockquote className="day__quote">
          <p>“{day.quote}”</p>
          <cite>{day.quoteRef} · Douay–Rheims</cite>
        </blockquote>

        <div className="day__actions">
          <button type="button" className="c-link" onClick={() => openPanel('scripture')}>
            Read the passage
          </button>
          <button type="button" className="c-link" onClick={() => openPanel('context')}>
            Context &amp; meaning
          </button>
        </div>
      </motion.div>

      {hint ? (
        <p className="day__hint" aria-hidden="true">
          {hint}
        </p>
      ) : null}
    </section>
  )
}
