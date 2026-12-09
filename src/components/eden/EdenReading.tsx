import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { EDEN_CHAPTERS, EDEN_PROFILES, EDEN_TRANSLATION_NOTE } from '../../data/eden'
import { setEdenReading } from '../../lib/eden/edenStore'

/**
 * Reading mode: Genesis 2–3 as a calm, printable page. Scripture first,
 * commentary after it, and never mixed.
 */
export function EdenReading() {
  const close = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    close.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setEdenReading(false)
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
      className="c-reading eden-reading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="eden-reading-title"
    >
      <div className="c-reading__bar">
        <span className="c-reading__mark">The Garden · Reading mode</span>
        <button ref={close} type="button" className="c-link" onClick={() => setEdenReading(false)}>
          Return to the garden
        </button>
      </div>

      <article className="c-reading__article">
        <header className="c-reading__head">
          <p className="day__eyebrow">Genesis 2–3 · Douay–Rheims</p>
          <h1 className="c-reading__title" id="eden-reading-title">
            The garden of Eden
          </h1>
          <p className="lede">
            Paradise, humanity and the fall. The sacred text is given first.
            Commentary follows it, and is never presented as Scripture.
          </p>
        </header>

        {EDEN_CHAPTERS.map((chapter) => (
          <section className="c-reading__day" key={chapter.index} aria-labelledby={`eden-reading-${chapter.index}`}>
            <p className="c-reading__index">
              {chapter.numeral} · {chapter.verseRef}
            </p>
            <h2 className="c-reading__daytitle" id={`eden-reading-${chapter.index}`}>
              {chapter.title.toLowerCase()}
            </h2>

            <div className="c-reading__verses">
              {chapter.verses.map((verse) => (
                <p key={verse.ref}>
                  <span className="c-reading__vref">{verse.ref}</span> {verse.text}
                </p>
              ))}
            </div>

            {chapter.dialogue ? (
              <div className="c-reading__verses eden-reading__dialogue">
                <p className="label">The words of Scripture</p>
                {chapter.dialogue.map((line) => (
                  <p key={line.ref}>
                    <span className="c-reading__vref">{line.ref}</span> {line.text}
                  </p>
                ))}
              </div>
            ) : null}

            <div className="c-reading__commentary">
              <p className="label">Commentary</p>
              {chapter.commentary.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="c-reading__note">{chapter.interpretation}</p>

              <ul className="c-reading__ccc">
                {chapter.catechism.map((note) => (
                  <li key={note.ref}>
                    <strong>{note.ref}</strong> — {note.summary}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <section className="c-reading__day">
          <p className="c-reading__index">Two people</p>
          <h2 className="c-reading__daytitle">Adam and Eve</h2>
          {(['adam', 'eve'] as const).map((id) => {
            const profile = EDEN_PROFILES[id]
            return (
              <div key={id} className="eden-reading__profile">
                <h3>{profile.name}</h3>
                <p className="c-reading__note">{profile.line}</p>
                {profile.sections.map((section) => (
                  <p key={section.label}>
                    <strong>{section.label}.</strong> {section.text}
                  </p>
                ))}
              </div>
            )
          })}
        </section>

        <footer className="c-reading__foot">
          <p>{EDEN_TRANSLATION_NOTE}</p>
          <p>
            The garden you walk in is an artistic setting, not a reconstruction.
            The Church does not ask us to place Eden on a map; she asks us to read
            what God has revealed about the beginning of humanity.
          </p>
        </footer>
      </article>
    </motion.div>
  )
}
