import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  ABRAHAM_ACTS,
  ABRAHAM_CHAPTERS,
  ABRAHAM_TRANSLATION_NOTE,
} from '../../data/abraham'
import {
  ABRAHAM_FAMILY,
  ABRAHAM_JOURNEY,
  ABRAHAM_PROFILES,
  CONFIDENCE_LABEL,
  ABRAHAM_LOCATIONS,
} from '../../data/abrahamPeople'
import { setReading } from '../../lib/abraham/abrahamStore'

const PROFILE_ORDER = [
  'abraham',
  'sarah',
  'lot',
  'hagar',
  'ishmael',
  'isaac',
  'melchizedek',
  'rebekah',
  'visitors',
] as const

/**
 * Reading mode: Genesis 12–25 as a calm, printable page. Scripture first,
 * commentary after it, and never mixed.
 */
export function AbrahamReading() {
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
      className="c-reading abraham-reading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="abraham-reading-title"
    >
      <div className="c-reading__bar">
        <span className="c-reading__mark">Abraham and the Promise · Reading mode</span>
        <button ref={close} type="button" className="c-link" onClick={() => setReading(false)}>
          Return to the story
        </button>
      </div>

      <article className="c-reading__article">
        <header className="c-reading__head">
          <p className="day__eyebrow">Genesis 11:27–25:11 · Douay–Rheims</p>
          <h1 className="c-reading__title" id="abraham-reading-title">
            Abraham and the Promise
          </h1>
          <p className="lede">
            The call, the land, the covenant, the son, and the test. The sacred text is given first.
            Commentary follows it, and is never presented as Scripture.
          </p>
          <nav className="abraham-reading__acts" aria-label="The movements">
            {ABRAHAM_ACTS.map((act) => (
              <button
                key={act.key}
                type="button"
                className="c-link"
                onClick={() =>
                  document.getElementById(`abraham-reading-${act.range[0]}`)?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                {act.numeral} · {act.title}
              </button>
            ))}
          </nav>
        </header>

        {ABRAHAM_CHAPTERS.map((chapter) => (
          <section
            className="c-reading__day"
            key={chapter.index}
            id={`abraham-reading-${chapter.index}`}
            aria-labelledby={`abraham-reading-h-${chapter.index}`}
          >
            <p className="c-reading__index">
              {chapter.numeral} · {chapter.verseRef}
            </p>
            <h2 className="c-reading__daytitle" id={`abraham-reading-h-${chapter.index}`}>
              {chapter.title.toLowerCase()}
            </h2>

            <div className="c-reading__verses">
              {chapter.verses.map((verse) => (
                <p key={verse.ref}>
                  <span className="c-reading__vref">{verse.ref}</span> {verse.text}
                </p>
              ))}
            </div>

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
          <p className="c-reading__index">The journey</p>
          <h2 className="c-reading__daytitle">From Ur to Hebron, in narrative order</h2>
          <table className="abraham-reading__table">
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
              {ABRAHAM_JOURNEY.map((step) => {
                const place = ABRAHAM_LOCATIONS.find((item) => item.id === step.location)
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
          <h2 className="c-reading__daytitle">The households of Genesis 11–25</h2>
          <table className="abraham-reading__table">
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
              {ABRAHAM_FAMILY.map((node) => (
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
          <p className="c-reading__index">Nine people</p>
          <h2 className="c-reading__daytitle">The characters of the promise</h2>
          {PROFILE_ORDER.map((id) => {
            const profile = ABRAHAM_PROFILES[id]
            return (
              <div key={id} className="abraham-reading__profile">
                <h3>{profile.name}</h3>
                <p className="c-reading__note">
                  {profile.line} · {profile.reference}
                </p>
                {profile.altNames.length ? (
                  <p className="c-reading__note">Also called: {profile.altNames.join(' · ')}</p>
                ) : null}
                {profile.sections.map((section) => (
                  <p key={section.label}>
                    <strong>{section.label}.</strong> {section.text}
                  </p>
                ))}
                <ul className="abraham-reading__relations">
                  {profile.relationships.map((relation) => (
                    <li key={relation.name}>
                      <strong>{relation.name}</strong> — {relation.relation} ({relation.reference};{' '}
                      {relation.certainty})
                    </li>
                  ))}
                </ul>
                {profile.tradition ? <p className="c-reading__note">{profile.tradition}</p> : null}
              </div>
            )
          })}
        </section>

        <footer className="c-reading__foot">
          <p>{ABRAHAM_TRANSLATION_NOTE}</p>
          <p>
            The environments are artistic settings. Ur, Haran, the Egyptian town, the oaks of Mamre and
            the mountain of Moriah are composed in the materials and proportions the text suggests;
            they are not archaeological claims. The map is schematic, and uncertain places are
            labelled as uncertain.
          </p>
          <p>
            God is never depicted. The three visitors at Mamre are shown as travellers, and the
            Trinitarian reading of them is presented as a tradition of Christian reading, not as a
            description in the text.
          </p>
          <p>
            The project does not present disputed historical questions as Catholic teaching. Genesis
            12–25 is read here as revelation about promise, faith, covenant and providence.
          </p>
        </footer>
      </article>
    </motion.div>
  )
}
