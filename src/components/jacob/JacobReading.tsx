import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  JACOB_ACTS,
  JACOB_CHAPTERS,
  JACOB_TRANSLATION_NOTE,
} from '../../data/jacob'
import {
  JACOB_FAMILY,
  JACOB_JOURNEY,
  JACOB_PROFILES,
  JACOB_LOCATIONS,
  CONFIDENCE_LABEL,
  TWELVE_TRIBES,
  type JacobProfileId,
} from '../../data/jacobPeople'
import { setReading } from '../../lib/jacob/jacobStore'

const PROFILE_ORDER: JacobProfileId[] = [
  'isaac',
  'rebekah',
  'esau',
  'jacob',
  'laban',
  'leah',
  'rachel',
  'dinah',
  'reuben',
  'simeon',
  'levi',
  'judah',
  'dan',
  'naphtali',
  'gad',
  'asher',
  'issachar',
  'zebulun',
  'joseph',
  'benjamin',
]

/**
 * Reading mode: Genesis 25–36 as a calm, printable page. Scripture first,
 * commentary after it, and never mixed.
 */
export function JacobReading() {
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
      className="c-reading jacob-reading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="jacob-reading-title"
    >
      <div className="c-reading__bar">
        <span className="c-reading__mark">Isaac, Jacob and Esau · Reading mode</span>
        <button ref={close} type="button" className="c-link" onClick={() => setReading(false)}>
          Return to the story
        </button>
      </div>

      <article className="c-reading__article">
        <header className="c-reading__head">
          <p className="day__eyebrow">Genesis 25:19–36:43 · Douay–Rheims</p>
          <h1 className="c-reading__title" id="jacob-reading-title">
            Isaac, Jacob and Esau
          </h1>
          <p className="lede">
            The promise passes to a second generation, and then to twins who spend their lives
            learning what it costs. The sacred text is given first. Commentary follows it, and is
            never presented as Scripture.
          </p>
          <nav className="jacob-reading__acts" aria-label="The movements">
            {JACOB_ACTS.map((act) => (
              <button
                key={act.key}
                type="button"
                className="c-link"
                onClick={() =>
                  document.getElementById(`jacob-reading-${act.range[0]}`)?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                {act.numeral} · {act.title}
              </button>
            ))}
          </nav>
        </header>

        {JACOB_CHAPTERS.map((chapter) => (
          <section
            className="c-reading__day"
            key={chapter.index}
            id={`jacob-reading-${chapter.index}`}
            aria-labelledby={`jacob-reading-h-${chapter.index}`}
          >
            <p className="c-reading__index">
              {chapter.numeral} · {chapter.verseRef}
            </p>
            <h2 className="c-reading__daytitle" id={`jacob-reading-h-${chapter.index}`}>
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
                {chapter.catechism.map((note, index) => (
                  <li key={`${note.ref}-${index}`}>
                    <strong>{note.ref}</strong> — {note.summary}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <section className="c-reading__day">
          <p className="c-reading__index">The journey</p>
          <h2 className="c-reading__daytitle">From Beersheba to Hebron, in narrative order</h2>
          <table className="jacob-reading__table">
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
              {JACOB_JOURNEY.map((step) => {
                const place = JACOB_LOCATIONS.find((item) => item.id === step.location)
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
          <h2 className="c-reading__daytitle">The households of Genesis 25–36</h2>
          <table className="jacob-reading__table">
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
              {JACOB_FAMILY.map((node) => (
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
          <p className="c-reading__index">The twelve sons</p>
          <h2 className="c-reading__daytitle">The house of Israel, grouped by mother</h2>
          <table className="jacob-reading__table">
            <caption className="c-reading__note">
              Genesis lists the sons by mother. The tribes and their territories belong to the books
              that follow; this table stays with the family list.
            </caption>
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Son</th>
                <th scope="col">In the Douay–Rheims</th>
                <th scope="col">Mother</th>
                <th scope="col">The name</th>
              </tr>
            </thead>
            <tbody>
              {TWELVE_TRIBES.map((tribe) => (
                <tr key={tribe.id}>
                  <td>{String(tribe.order).padStart(2, '0')}</td>
                  <th scope="row">{tribe.name}</th>
                  <td>{tribe.douay}</td>
                  <td>{tribe.mother}</td>
                  <td>{tribe.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="c-reading__day">
          <p className="c-reading__index">Twenty people</p>
          <h2 className="c-reading__daytitle">The characters of the promise</h2>
          {PROFILE_ORDER.map((id) => {
            const profile = JACOB_PROFILES[id]
            return (
              <div key={id} className="jacob-reading__profile">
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
                <ul className="jacob-reading__relations">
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
          <p>{JACOB_TRANSLATION_NOTE}</p>
          <p>
            The environments are artistic settings. Beersheba, Gerar, Bethel, Haran, the Jabbok and
            the hills of Seir are composed in the materials and proportions the text suggests; they
            are not archaeological claims. The map is schematic, and uncertain places are labelled
            as uncertain.
          </p>
          <p>
            God is never depicted. The stairway at Bethel is a structure of light and stone, the
            angels are points of light, and the opponent at the Jabbok is a figure without a face or
            a name, because the text gives none. Where the Church has read a scene as a figure of
            Christ, that reading is labelled as Christian tradition.
          </p>
          <p>
            Genesis 34 is read here with restraint. The text is given, the violation is not staged,
            and Dinah is not given invented words. The project does not present disputed historical
            questions as Catholic teaching. Genesis 25–36 is read as revelation about promise,
            providence, struggle and reconciliation.
          </p>
        </footer>
      </article>
    </motion.div>
  )
}
