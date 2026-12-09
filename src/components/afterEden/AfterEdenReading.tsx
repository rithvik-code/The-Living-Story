import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  ACTS,
  AFTER_EDEN_CHAPTERS,
  AFTER_EDEN_PROFILES,
  AFTER_EDEN_TRANSLATION_NOTE,
  GENEALOGY,
} from '../../data/afterEden'
import { setReading } from '../../lib/afterEden/afterEdenStore'

/**
 * Reading mode: Genesis 4–11 as a calm, printable page. Scripture first,
 * commentary after it, and never mixed.
 */
export function AfterEdenReading() {
  const close = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    close.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setReading(false)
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
      className="c-reading after-reading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="after-reading-title"
    >
      <div className="c-reading__bar">
        <span className="c-reading__mark">The World After Eden · Reading mode</span>
        <button ref={close} type="button" className="c-link" onClick={() => setReading(false)}>
          Return to the story
        </button>
      </div>

      <article className="c-reading__article">
        <header className="c-reading__head">
          <p className="day__eyebrow">Genesis 4–11 · Douay–Rheims</p>
          <h1 className="c-reading__title" id="after-reading-title">
            The world after Eden
          </h1>
          <p className="lede">
            Cain and Abel, the generations, the flood and Babel. The sacred text is given
            first. Commentary follows it, and is never presented as Scripture.
          </p>
          <nav className="after-reading__acts" aria-label="The four movements">
            {ACTS.map((act) => (
              <button
                key={act.key}
                type="button"
                className="c-link"
                onClick={() =>
                  document.getElementById(`reading-${act.range[0]}`)?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                {act.numeral} · {act.title}
              </button>
            ))}
          </nav>
        </header>

        {AFTER_EDEN_CHAPTERS.map((chapter) => (
          <section
            className="c-reading__day"
            key={chapter.index}
            id={`reading-${chapter.index}`}
            aria-labelledby={`after-reading-${chapter.index}`}
          >
            <p className="c-reading__index">
              {chapter.numeral} · {chapter.verseRef}
            </p>
            <h2 className="c-reading__daytitle" id={`after-reading-${chapter.index}`}>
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
              <div className="c-reading__verses after-reading__dialogue">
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
          <p className="c-reading__index">Genesis 5</p>
          <h2 className="c-reading__daytitle">The generations, as the text gives them</h2>
          <table className="after-reading__table">
            <caption className="c-reading__note">
              Names, ages and years as printed in Genesis 5. No dates are inferred.
            </caption>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">In the Douay–Rheims</th>
                <th scope="col">Reference</th>
                <th scope="col">Years given</th>
              </tr>
            </thead>
            <tbody>
              {GENEALOGY.map((node) => (
                <tr key={node.id}>
                  <th scope="row">{node.name}</th>
                  <td>{node.douay}</td>
                  <td>{node.reference}</td>
                  <td>{node.lifespan ? node.lifespan : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="c-reading__day">
          <p className="c-reading__index">Four people</p>
          <h2 className="c-reading__daytitle">Cain, Abel, Enoch and Noah</h2>
          {(['cain', 'abel', 'enoch', 'noah'] as const).map((id) => {
            const profile = AFTER_EDEN_PROFILES[id]
            return (
              <div key={id} className="after-reading__profile">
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
          <p>{AFTER_EDEN_TRANSLATION_NOTE}</p>
          <p>
            The environments are artistic settings. The ark, the city and the tower are
            reconstructions in the proportions and materials the text gives; they are not
            archaeological claims. The map is schematic, and uncertain places are labelled
            as uncertain.
          </p>
          <p>
            The project does not present disputed historical or scientific questions as
            Catholic teaching. Genesis 4–11 is read here as revelation about sin, judgment,
            covenant and mercy.
          </p>
        </footer>
      </article>
    </motion.div>
  )
}
