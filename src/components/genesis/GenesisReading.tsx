import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useSyncExternalStore } from 'react'
import { GENESIS_MOVEMENTS, GENESIS_TRANSLATION_NOTE } from '../../data/genesisIndex'
import { VULGATE_NOTE, chapterReading, verseLabel } from '../../lib/genesis/genesisReader'
import { closeReading, genesisIndex, openReading, setCatholic } from '../../lib/genesis/genesisStore'
import type { GenesisMovement } from '../../data/genesisIndex'

const TRADITION: Record<GenesisMovement['id'], string> = {
  creation:
    'The Easter Vigil begins with Genesis 1, and the Church has long read the seven days as the shape of the week and of rest. Genesis 3:15 is read in the liturgy as the first promise of a Redeemer, not as a completed prophecy whose meaning is exhausted before the Gospel.',
  abraham:
    'Abraham is named in the Roman Canon (Eucharistic Prayer I), and the Church reads his faith with Paul as the pattern of justification. The binding of Isaac has been read in Christian tradition as a figure of the Father who gives the Son, while the text itself first speaks of Abraham’s test.',
  jacob:
    'Jacob’s ladder is read in Christian tradition as a figure of Christ (John 1:51), and the blessing of Judah has been read as a messianic promise. The Church does not require every detail of Jacob’s life to be an allegory.',
  joseph:
    'Joseph’s forgiveness is read as a pattern of mercy, and his preservation of his family as an example of providence. Christian tradition has also seen in him a figure of Christ, but that reading is labelled as typology and is not forced on the text.',
}

export function GenesisReading({ chapter }: { chapter: number }) {
  const close = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()
  const state = useSyncExternalStore(genesisIndex.subscribe, genesisIndex.get, genesisIndex.get)
  const catholic = state.catholic
  const reading = chapterReading(chapter)
  const movement = GENESIS_MOVEMENTS.find((item) => item.id === reading.movement)
  const blocks = reading.blocks
  const ccc = blocks.flatMap((block) => block.catechism)
  const uniqueCcc = ccc.filter(
    (note, index) => ccc.findIndex((item) => item.ref === note.ref && item.summary === note.summary) === index,
  )
  const interpretations = blocks.map((block) => block.interpretation).filter(Boolean)

  useEffect(() => {
    close.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      const target = event.target instanceof Element ? event.target : null
      const editing = Boolean(target?.closest('input, select, textarea, [contenteditable="true"]'))
      if (event.key === 'Escape') {
        closeReading()
        return
      }
      if (editing) return
      if (event.key === 'ArrowRight' && chapter < 50) openReading(chapter + 1)
      if (event.key === 'ArrowLeft' && chapter > 1) openReading(chapter - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [chapter])

  return (
    <motion.div
      className="gx-reading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0.1 : 0.35 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gx-reading-title"
    >
      <div className="gx-reading__bar">
        <span className="gx-reading__mark">
          Genesis {chapter} · Douay–Rheims
        </span>
        <div className="gx-reading__nav">
          <button
            type="button"
            className="gx-icon gx-icon--wide"
            disabled={chapter <= 1}
            onClick={() => openReading(chapter - 1)}
          >
            ← Genesis {chapter - 1}
          </button>
          <button
            type="button"
            className="gx-icon gx-icon--wide"
            disabled={chapter >= 50}
            onClick={() => openReading(chapter + 1)}
          >
            Genesis {chapter + 1} →
          </button>
          <button ref={close} type="button" className="gx-link" onClick={closeReading}>
            Return to the index
          </button>
        </div>
      </div>

      <article className="gx-reading__article">
        <header className="gx-reading__head">
          <p className="gx-eyebrow">
            {movement?.numeral} · {movement?.bookRange} · {reading.verses.length} verses
          </p>
          <h1 className="gx-reading__title" id="gx-reading-title">
            Genesis {chapter}
          </h1>
          <p className="gx-reading__subtitle">{reading.coverage.title}</p>
          <p className="gx-reading__lede">
            {reading.coverage.narrative}.{' '}
            {reading.coverage.coverage === 'full'
              ? 'This chapter is staged in the experience.'
              : reading.coverage.coverage === 'partial'
                ? 'Part of this chapter is staged; the rest is given here in reading.'
                : 'This passage is given here in reading; it was not built as a scene.'}
          </p>

          <div className="gx-reading__controls">
            <button
              type="button"
              className="gx-btn"
              onClick={() => openReading(Math.max(1, chapter - 1))}
              disabled={chapter <= 1}
            >
              Previous
            </button>
            <label className="gx-reading__jump">
              <span>Chapter</span>
              <select value={chapter} onChange={(event) => openReading(Number(event.target.value))}>
                {Array.from({ length: 50 }, (_, index) => index + 1).map((value) => (
                  <option key={value} value={value}>
                    Genesis {value}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              className="gx-btn"
              onClick={() => openReading(Math.min(50, chapter + 1))}
              disabled={chapter >= 50}
            >
              Next
            </button>
          </div>
        </header>

        <section className="gx-reading__text" aria-label={`Genesis ${chapter}, Douay–Rheims`}>
          {reading.verses.map((verse) => (
            <p key={verse.n}>
              <span className="gx-reading__v">{verseLabel(chapter, verse.n)}</span>
              <span>{verse.text}</span>
            </p>
          ))}
          {VULGATE_NOTE[chapter] ? <p className="gx-reading__vulgate">{VULGATE_NOTE[chapter]}</p> : null}
        </section>

        <div className="gx-reading__panelbar">
          <button
            type="button"
            className="gx-btn gx-btn--gold"
            aria-expanded={catholic}
            onClick={() => setCatholic(!catholic)}
          >
            {catholic ? 'Close the Catholic panel' : 'Open the Catholic panel'}
          </button>
          <a className="gx-link" href={reading.story?.route ?? '#genesis-complete'}>
            {reading.story ? `${reading.story.title} experience` : 'Back to the index'}
          </a>
        </div>

        <CatholicPanel
          open={catholic}
          chapter={chapter}
          tradition={TRADITION[reading.movement]}
          ccc={uniqueCcc}
          interpretations={interpretations}
          note={reading.note}
          connections={reading.crossReferences}
          themes={reading.themes}
        />

        {blocks.length ? (
          <section className="gx-reading__commentary" aria-label="Commentary">
            <p className="gx-person-detail__label">Commentary — the work of this project, not Scripture</p>
            {blocks.map((block) => (
              <div key={`${block.source}-${block.verseRef}`} className="gx-reading__block">
                <p className="gx-reading__blockref">{block.verseRef}</p>
                {block.commentary.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </section>
        ) : null}

        <footer className="gx-reading__foot">
          <p>{GENESIS_TRANSLATION_NOTE}</p>
          <p>
            Catholic teaching is given as a summary with the Catechism reference, never as a
            quotation. Sacred Tradition, historical context and visual interpretation are kept in
            separate sections so that the sacred text is never mixed with commentary.
          </p>
        </footer>
      </article>
    </motion.div>
  )
}

interface CatholicPanelProps {
  open: boolean
  chapter: number
  tradition: string
  ccc: Array<{ ref: string; summary: string }>
  interpretations: string[]
  note?: string
  connections: Array<{ label: string; reference: string; type: string; note: string }>
  themes: Array<{ id: string; title: string }>
}

function CatholicPanel({
  open,
  chapter,
  tradition,
  ccc,
  interpretations,
  note,
  connections,
  themes,
}: CatholicPanelProps) {
  if (!open) return null

  return (
    <section className="gx-catholic" aria-label="Catholic understanding" id="gx-catholic-panel">
      <header className="gx-catholic__head">
        <p className="gx-eyebrow">Genesis {chapter} · Catholic understanding</p>
        <h2 className="gx-h3">The text, the Church, and the reader</h2>
        <p>
          The six sections below are deliberately separate. Sacred Scripture is above. What follows
          is interpretation, teaching, tradition and context — never a substitute for the text.
        </p>
      </header>

      <div className="gx-catholic__grid">
        <section>
          <h3>1. Catholic teaching</h3>
          {ccc.length ? (
            <ul>
              {ccc.map((item) => (
                <li key={`${item.ref}-${item.summary}`}>
                  <strong>{item.ref}</strong>
                  <span>{item.summary}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              No chapter-specific Catechism note has been attached to this passage in this project.
              The themes of the chapter are still listed below; the absence of a note is not a
              judgement that the chapter has no Catholic reading.
            </p>
          )}
        </section>

        <section>
          <h3>2. Sacred Tradition and liturgy</h3>
          <p>{tradition}</p>
          <p className="gx-catholic__caution">
            This is a short orientation, not a survey of the Fathers and not a liturgical text.
          </p>
        </section>

        <section>
          <h3>3. Biblical connections</h3>
          {connections.length ? (
            <ul>
              {connections.map((connection) => (
                <li key={`${connection.reference}-${connection.label}`}>
                  <strong>{connection.label}</strong>
                  <span>{connection.reference}</span>
                  <span>{connection.note}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>No cross-reference has been attached to this chapter yet.</p>
          )}
          {themes.length ? (
            <p className="gx-catholic__themes">
              Themes: {themes.map((theme) => theme.title).join(' · ')}
            </p>
          ) : null}
        </section>

        <section>
          <h3>4. Historical and scholarly context</h3>
          {interpretations.length ? (
            interpretations.map((text) => <p key={text}>{text}</p>)
          ) : (
            <p>
              No scene note has been written for this chapter. The reading entries in this project
              do not offer a historical reconstruction; disputed questions are left open.
            </p>
          )}
          {note ? <p className="gx-catholic__caution">{note}</p> : null}
        </section>

        <section>
          <h3>5. Visual interpretation</h3>
          {interpretations.length ? (
            <p>
              Where this chapter is staged, the environment is an artistic reconstruction in the
              materials the text suggests. It is not an archaeological claim, and God is never
              depicted.
            </p>
          ) : (
            <p>
              This chapter was not built as a scene, so there is no visual interpretation to offer.
              The absence is deliberate rather than an omission.
            </p>
          )}
        </section>

        <section>
          <h3>6. How to read this page</h3>
          <p>
            Scripture first; then the Church’s teaching; then the wider biblical connections; then
            historical context; then the visual note. Where the project is uncertain, it says so.
            Where a connection is Christian typology rather than the plain sense of the text, it is
            labelled as typology.
          </p>
        </section>
      </div>
    </section>
  )
}
