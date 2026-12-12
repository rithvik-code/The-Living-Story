import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { GENESIS_VERSE_COUNT } from '../../data/genesisBible'
import {
  GENESIS_COMPLETION,
  GENESIS_MOVEMENTS,
  GENESIS_PEOPLE,
  GENESIS_PLACES,
  GENESIS_TIMELINE,
} from '../../data/genesisIndex'
import { setTab } from '../../lib/genesis/genesisStore'

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export function GenesisCompletion() {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const reduced = useReducedMotion()

  return (
    <section className="gx-complete" id="gx-complete" aria-labelledby="gx-complete-title">
      <div className="gx-montage" aria-hidden="true">
        {GENESIS_MOVEMENTS.map((movement) => (
          <div
            key={movement.id}
            className="gx-montage__panel"
            style={{ ['--gx-accent' as string]: movement.accent }}
          >
            <span className="gx-montage__numeral">{movement.numeral}</span>
            <span className="gx-montage__range">{movement.bookRange}</span>
            <span className="gx-montage__title">{movement.title}</span>
          </div>
        ))}
      </div>

      <div className="gx-complete__inner">
        <p className="gx-eyebrow">The end of the beginning</p>
        <h2 className="gx-complete__title" id="gx-complete-title">
          GENESIS — COMPLETE
        </h2>
        <p className="gx-complete__sub">{GENESIS_COMPLETION.subtitle}</p>
        <p className="gx-complete__body">{GENESIS_COMPLETION.body}</p>

        <dl className="gx-complete__stats">
          <div>
            <dt>Chapters</dt>
            <dd>50</dd>
          </div>
          <div>
            <dt>Verses read</dt>
            <dd>{GENESIS_VERSE_COUNT.toLocaleString('en-GB')}</dd>
          </div>
          <div>
            <dt>Movements</dt>
            <dd>4</dd>
          </div>
          <div>
            <dt>People</dt>
            <dd>{GENESIS_PEOPLE.length}</dd>
          </div>
          <div>
            <dt>Places</dt>
            <dd>{GENESIS_PLACES.length}</dd>
          </div>
          <div>
            <dt>Timeline entries</dt>
            <dd>{GENESIS_TIMELINE.length}</dd>
          </div>
        </dl>

        <div className="gx-complete__actions">
          <button
            type="button"
            className="gx-btn gx-btn--gold"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Set the summary down' : 'Pull up the summary'}
          </button>
          <button
            type="button"
            className="gx-btn"
            onClick={() => {
              setTab('time')
              scrollTo('gx-explorer')
            }}
          >
            Walk the timeline
          </button>
          <button
            type="button"
            className="gx-btn"
            onClick={() => {
              setTab('people')
              scrollTo('gx-explorer')
            }}
          >
            See the family tree
          </button>
          <button
            type="button"
            className="gx-btn"
            onClick={() => {
              setTab('places')
              scrollTo('gx-explorer')
            }}
          >
            Open the map
          </button>
        </div>

        <motion.div
          className="gx-pullup"
          initial={false}
          animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.6, ease: [0.22, 0.61, 0.24, 1] }}
          aria-hidden={!open}
        >
          <div className="gx-pullup__inner">
            <p className="gx-pullup__title">One book, from a garden to a coffin in Egypt</p>
            <p>
              Genesis begins with a word that makes a world and ends with a promise that has not yet
              become a nation. Between those ends: a garden lost, a flood, a scattering, a call out
              of Haran, a covenant cut in the dark, a son nearly lost on a mountain, a ladder in a
              dream, a night of wrestling, a coat, a pit, a prison, a famine — and a family forgiven.
            </p>
            <p>
              The Church reads this whole book as the beginning of one history of salvation, ordered
              to Christ. This project does not claim to have told every verse as a scene. It has,
              however, given every chapter a place to be read.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="gx-teaser" aria-label="After Genesis: the Book of Exodus">
        <div className="gx-teaser__inner">
          <p className="gx-eyebrow">After Genesis</p>
          {step >= 1 ? <p className="gx-teaser__line">{GENESIS_COMPLETION.exodus.first}</p> : null}
          {step >= 2 ? <p className="gx-teaser__line gx-teaser__line--warm">{GENESIS_COMPLETION.exodus.second}</p> : null}
          {step >= 3 ? (
            <div className="gx-teaser__final">
              <h2 className="gx-teaser__title">{GENESIS_COMPLETION.exodus.title}</h2>
              <p className="gx-teaser__sub">{GENESIS_COMPLETION.exodus.subtitle}</p>
              <p className="gx-teaser__note">{GENESIS_COMPLETION.exodus.note}</p>
            </div>
          ) : null}

          {step < 3 ? (
            <button type="button" className="gx-btn gx-btn--gold" onClick={() => setStep((value) => value + 1)}>
              Turn the page
            </button>
          ) : (
            <div className="gx-teaser__actions">
              <a className="gx-btn gx-btn--gold" href="#exodus">
                Enter the Book of Exodus
              </a>
              <button type="button" className="gx-btn" onClick={() => setStep(0)}>
                Begin the tease again
              </button>
              <a className="gx-link" href="#genesis-complete">
                Back to the index
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
