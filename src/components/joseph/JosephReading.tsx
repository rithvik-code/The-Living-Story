import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  JOSEPH_ACTS,
  JOSEPH_CHAPTERS,
  JOSEPH_TRANSLATION_NOTE,
} from '../../data/joseph'
import {
  JOSEPH_FAMILY,
  JOSEPH_JOURNEY,
  JOSEPH_PROFILES,
  JOSEPH_LOCATIONS,
  JOSEPH_TRIBES,
  JUDAH_LINE,
  CONFIDENCE_LABEL,
  type JosephProfileId,
} from '../../data/josephPeople'
import { setReading } from '../../lib/joseph/josephStore'

const PROFILE_ORDER: JosephProfileId[] = [
  'joseph',
  'jacob',
  'rachel',
  'judah',
  'reuben',
  'simeon',
  'levi',
  'benjamin',
  'dan',
  'naphtali',
  'gad',
  'asher',
  'issachar',
  'zebulun',
  'tamar',
  'er',
  'onan',
  'perez',
  'zerah',
  'potiphar',
  'potiphars-wife',
  'pharaoh',
  'cupbearer',
  'baker',
  'aseneth',
  'manasseh',
  'ephraim',
]

/**
 * Reading mode: Genesis 37–50 as a calm, printable page. Scripture first,
 * commentary after it, and never mixed.
 */
export function JosephReading() {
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
      className="c-reading joseph-reading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="joseph-reading-title"
    >
      <div className="c-reading__bar">
        <span className="c-reading__mark">Joseph · Reading mode</span>
        <button ref={close} type="button" className="c-link" onClick={() => setReading(false)}>
          Return to the story
        </button>
      </div>

      <article className="c-reading__article">
        <header className="c-reading__head">
          <p className="day__eyebrow">Genesis 37:1–50:26 · Douay–Rheims</p>
          <h1 className="c-reading__title" id="joseph-reading-title">
            Joseph: dreams, betrayal and forgiveness
          </h1>
          <p className="lede">
            The last long story of Genesis: a favoured son sold into Egypt, raised up to save the
            nations, and given the grace to forgive the brothers who wronged him. The sacred text is
            given first. Commentary follows it, and is never presented as Scripture.
          </p>
          <nav className="joseph-reading__acts" aria-label="The movements">
            {JOSEPH_ACTS.map((act) => (
              <button
                key={act.key}
                type="button"
                className="c-link"
                onClick={() =>
                  document
                    .getElementById(`joseph-reading-${act.range[0]}`)
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                {act.numeral} · {act.title}
              </button>
            ))}
          </nav>
        </header>

        {JOSEPH_CHAPTERS.map((chapter) => (
          <section
            className="c-reading__day"
            key={chapter.index}
            id={`joseph-reading-${chapter.index}`}
            aria-labelledby={`joseph-reading-h-${chapter.index}`}
          >
            <p className="c-reading__index">
              {chapter.numeral} · {chapter.verseRef}
            </p>
            <h2 className="c-reading__daytitle" id={`joseph-reading-h-${chapter.index}`}>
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
          <h2 className="c-reading__daytitle">From Hebron to Egypt, in narrative order</h2>
          <table className="joseph-reading__table">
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
              {JOSEPH_JOURNEY.map((step) => {
                const place = JOSEPH_LOCATIONS.find((item) => item.id === step.location)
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
          <h2 className="c-reading__daytitle">The household of Jacob</h2>
          <table className="joseph-reading__table">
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
              {JOSEPH_FAMILY.map((node) => (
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
          <h2 className="c-reading__daytitle">The house of Israel, with Joseph carried by two tribes</h2>
          <table className="joseph-reading__table">
            <caption className="c-reading__note">
              Genesis lists twelve sons; later tribal lists count Ephraim and Manasseh in Joseph’s
              place. The tribal territories belong to the books that follow.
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
              {JOSEPH_TRIBES.map((tribe) => (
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
          <p className="c-reading__index">The line of Judah</p>
          <h2 className="c-reading__daytitle">From Perez to David and to Christ</h2>
          <table className="joseph-reading__table">
            <caption className="c-reading__note">
              Supplied by later Scripture (Ruth 4 and Matthew 1), not claimed by Genesis 38 itself.
            </caption>
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Name</th>
                <th scope="col">In the Douay–Rheims</th>
                <th scope="col">Reference</th>
              </tr>
            </thead>
            <tbody>
              {JUDAH_LINE.map((entry, index) => (
                <tr key={`${entry.name}-${index}`}>
                  <td>{String(index + 1).padStart(2, '0')}</td>
                  <th scope="row">{entry.name}</th>
                  <td>{entry.douay ?? '—'}</td>
                  <td>{entry.reference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="c-reading__day">
          <p className="c-reading__index">Twenty-seven people</p>
          <h2 className="c-reading__daytitle">The characters of Genesis 37–50</h2>
          {PROFILE_ORDER.map((id) => {
            const profile = JOSEPH_PROFILES[id]
            return (
              <div key={id} className="joseph-reading__profile">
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
                <ul className="joseph-reading__relations">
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
          <p>{JOSEPH_TRANSLATION_NOTE}</p>
          <p>
            The environments are artistic settings. Canaan, Dothan, the Shephelah, Egypt and Goshen
            are composed in the materials and proportions the text suggests; they are not
            archaeological claims. The map is schematic, and uncertain places are labelled as
            uncertain.
          </p>
          <p>
            God is never depicted. The dreams are shown as symbols and not as visions with a visible
            God; the sheaves, stars, cows and ears of corn are the images Genesis gives, and the
            interpretation is always attributed to God. Where the Church has read Joseph as a figure
            of Christ, that reading is labelled as Christian tradition and never forced on the text.
          </p>
          <p>
            Genesis 38 is read with restraint. The text is given, the deaths of Er and Onan are
            reported and not staged, and Tamar is not given invented words. The project does not
            present disputed historical questions as Catholic teaching. Genesis 37–50 is read as
            revelation about providence, chastity, forgiveness and the preservation of a family
            through whom the promise would continue.
          </p>
        </footer>
      </article>
    </motion.div>
  )
}
