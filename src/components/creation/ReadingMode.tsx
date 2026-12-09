import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { CREATION_DAYS, TRANSLATION_NOTE } from '../../data/creation'
import { patchUI } from '../../lib/creation/uiStore'

/**
 * Reading mode: the whole narrative without motion, on a calm page.
 * This is the accessible, printable version of the experience.
 */
export function ReadingMode() {
  const close = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    close.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') patchUI({ reading: false })
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <motion.div
      className="c-reading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reading-title"
    >
      <div className="c-reading__bar">
        <span className="c-reading__mark">The Creation · Reading mode</span>
        <button
          ref={close}
          type="button"
          className="c-link"
          onClick={() => patchUI({ reading: false })}
        >
          Return to the film
        </button>
      </div>

      <article className="c-reading__article">
        <header className="c-reading__head">
          <p className="day__eyebrow">Genesis 1–2 · Douay–Rheims</p>
          <h1 className="c-reading__title" id="reading-title">
            In the beginning
          </h1>
          <p className="lede">
            Seven days, one creation. The text is given first; the commentary
            follows it, and is never mixed with it.
          </p>
        </header>

        {CREATION_DAYS.map((day) => (
          <section className="c-reading__day" key={day.index} aria-labelledby={`reading-day-${day.index}`}>
            <p className="c-reading__index">
              {day.index === 0 ? 'Before the days' : `Day ${day.numeral}`} · {day.verseRef}
            </p>
            <h2 className="c-reading__daytitle" id={`reading-day-${day.index}`}>
              {day.title.toLowerCase()}
            </h2>

            <div className="c-reading__verses">
              {day.verses.map((verse) => (
                <p key={verse.ref}>
                  <span className="c-reading__vref">{verse.ref}</span> {verse.text}
                </p>
              ))}
            </div>

            <div className="c-reading__commentary">
              <p className="label">Commentary</p>
              {day.commentary.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="c-reading__note">{day.interpretation}</p>

              <ul className="c-reading__ccc">
                {day.catechism.map((note) => (
                  <li key={note.ref}>
                    <strong>{note.ref}</strong> — {note.summary}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <footer className="c-reading__foot">
          <p>{TRANSLATION_NOTE}</p>
          <p>
            The scenes in the film are artistic interpretations. They are offered
            as an aid to attention, not as a record of events.
          </p>
        </footer>
      </article>
    </motion.div>
  )
}
