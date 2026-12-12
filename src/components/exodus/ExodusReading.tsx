import { useEffect, useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  EXODUS_ACTS,
  EXODUS_CHAPTERS,
  EXODUS_DIVINE_NAME,
  EXODUS_TIMELINE,
  EXODUS_TRANSLATION_NOTE,
} from '../../data/exodus'
import {
  EXODUS_FAMILY,
  EXODUS_JOURNEY,
  EXODUS_LOCATIONS,
  CONFIDENCE_LABEL,
} from '../../data/exodusPeople'
import { setReading } from '../../lib/exodus/exodusStore'

/**
 * Reading mode: Exodus 1–6 as a calm, printable page. Scripture first,
 * commentary after it, and never mixed.
 */
export function ExodusReading() {
  const close = useRef<HTMLButtonElement>(null)

  /**
   * The story sections overlap on purpose, so that each movement can carry the
   * verses it needs. A reading page should not print a verse twice: keep the
   * first appearance, and let later movements show only what is new.
   */
  const chapters = useMemo(() => {
    const seen = new Set<string>()
    return EXODUS_CHAPTERS.map((chapter) => {
      const verses = chapter.verses.filter((verse) => {
        if (seen.has(verse.ref)) return false
        seen.add(verse.ref)
        return true
      })
      return { chapter, verses }
    })
  }, [])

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
      className="c-reading exodus-reading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="exodus-reading-title"
    >
      <div className="c-reading__bar">
        <span className="c-reading__mark">Exodus · Reading mode</span>
        <button ref={close} type="button" className="c-link" onClick={() => setReading(false)}>
          Return to the story
        </button>
      </div>

      <article className="c-reading__article">
        <header className="c-reading__head">
          <p className="day__eyebrow">Exodus 1:1–6:30 · Douay–Rheims</p>
          <h1 className="c-reading__title" id="exodus-reading-title">
            Moses: from Egypt to the burning bush
          </h1>
          <p className="lede">
            A people enslaved, a child drawn out of the river, a fugitive at a well, and a voice
            from a bush that burns and is not consumed. The sacred text is given first. Commentary
            follows it, and is never presented as Scripture.
          </p>
          <nav className="exodus-reading__acts" aria-label="The movements">
            {EXODUS_ACTS.map((act) => (
              <button
                key={act.key}
                type="button"
                className="c-link"
                onClick={() =>
                  document
                    .getElementById(`exodus-reading-${act.range[0]}`)
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                {act.numeral} · {act.title}
              </button>
            ))}
          </nav>
        </header>

        {chapters.map(({ chapter, verses }) => (
          <section
            className="c-reading__day"
            key={chapter.index}
            id={`exodus-reading-${chapter.index}`}
            aria-labelledby={`exodus-reading-h-${chapter.index}`}
          >
            <p className="c-reading__index">
              {chapter.numeral || '—'} · {chapter.verseRef}
            </p>
            <h2 className="c-reading__daytitle" id={`exodus-reading-h-${chapter.index}`}>
              {chapter.title.toLowerCase()}
            </h2>

            {verses.length ? (
              <div className="c-reading__verses">
                {verses.map((verse) => (
                  <p key={verse.ref}>
                    <span className="c-reading__vref">{verse.ref}</span> {verse.text}
                  </p>
                ))}
              </div>
            ) : chapter.verses.length ? (
              <p className="c-reading__note">
                These verses are given with the movement above.
              </p>
            ) : (
              <p className="c-reading__note">
                This is an editorial transition, not a verse of Scripture. The text resumes below.
              </p>
            )}

            <div className="c-reading__commentary">
              <p className="label">Commentary</p>
              {chapter.commentary.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="c-reading__note">{chapter.interpretation}</p>

              {chapter.catechism.length ? (
                <ul className="c-reading__ccc">
                  {chapter.catechism.map((note, index) => (
                    <li key={`${note.ref}-${index}`}>
                      <strong>{note.ref}</strong> — {note.summary}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ))}

        <section className="c-reading__day">
          <p className="c-reading__index">The Name</p>
          <h2 className="c-reading__daytitle">Exodus 3:13–22 and the divine Name</h2>
          {EXODUS_DIVINE_NAME.map((stage) => (
            <div key={stage.id} className="exodus-reading__name">
              <p className="label">{stage.label}</p>
              <h3>{stage.title}</h3>
              <p>{stage.body}</p>
              {stage.quote ? (
                <blockquote className="exodus-name__quote">
                  “{stage.quote}”
                  <cite>{stage.quoteRef} · Douay–Rheims</cite>
                </blockquote>
              ) : null}
            </div>
          ))}
          <p className="c-reading__note">
            The letters YHWH are a scholarly convention for the four consonants of the divine name,
            not a pronunciation. The Douay–Rheims gives “I AM WHO AM.” No single English rendering is
            presented here as definitive.
          </p>
        </section>

        <section className="c-reading__day">
          <p className="c-reading__index">The journey</p>
          <h2 className="c-reading__daytitle">Egypt, Madian and Horeb, in narrative order</h2>
          <table className="exodus-reading__table">
            <caption className="c-reading__note">
              The order of the narrative, not a travel itinerary. Each place carries the confidence
              of its identification.
            </caption>
            <thead>
              <tr>
                <th scope="col">Step</th>
                <th scope="col">Place</th>
                <th scope="col">Scripture</th>
                <th scope="col">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {EXODUS_JOURNEY.map((step) => {
                const place = EXODUS_LOCATIONS.find((item) => item.id === step.location)
                return (
                  <tr key={`${step.order}-${step.location}`}>
                    <td>{String(step.order).padStart(2, '0')}</td>
                    <th scope="row">{step.label}</th>
                    <td>{step.scripture}</td>
                    <td>{place ? CONFIDENCE_LABEL[place.confidence] : '—'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>

        <section className="c-reading__day">
          <p className="c-reading__index">The family</p>
          <h2 className="c-reading__daytitle">The house of Levi, and the household of Moses</h2>
          <table className="exodus-reading__table">
            <caption className="c-reading__note">
              Relationships as the text gives them. Where a bond is traditional or inferred, it is
              marked in the family tree, not stated here as fact.
            </caption>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">In the Douay–Rheims</th>
                <th scope="col">Reference</th>
                <th scope="col">Basis</th>
              </tr>
            </thead>
            <tbody>
              {EXODUS_FAMILY.map((node) => (
                <tr key={node.id}>
                  <th scope="row">{node.name}</th>
                  <td>{node.douay ?? '—'}</td>
                  <td>{node.reference}</td>
                  <td>{node.certainty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="c-reading__day">
          <p className="c-reading__index">The timeline</p>
          <h2 className="c-reading__daytitle">What the text dates, and what it does not</h2>
          <table className="exodus-reading__table">
            <caption className="c-reading__note">
              The narrative order is clear. The absolute dates are not given, and the project does
              not supply them.
            </caption>
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Event</th>
                <th scope="col">Reference</th>
                <th scope="col">Basis</th>
              </tr>
            </thead>
            <tbody>
              {EXODUS_TIMELINE.map((entry) => (
                <tr key={entry.id}>
                  <td>{String(entry.order).padStart(2, '0')}</td>
                  <th scope="row">{entry.label}</th>
                  <td>{entry.reference}</td>
                  <td>{entry.basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <footer className="c-reading__foot">
          <p className="c-reading__note">{EXODUS_TRANSLATION_NOTE}</p>
          <p className="c-reading__note">
            This reading covers Exodus 1–6 only. The plagues, the Passover, the crossing of the sea
            and Sinai are not included in this part.
          </p>
        </footer>
      </article>
    </motion.div>
  )
}
