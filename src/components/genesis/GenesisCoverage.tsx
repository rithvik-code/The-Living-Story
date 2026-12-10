import { useMemo, useState, useSyncExternalStore } from 'react'
import {
  GENESIS_COVERAGE,
  GENESIS_STORY_BY_ID,
  GENESIS_PERSON_BY_ID,
  GENESIS_PLACE_BY_ID,
  type Coverage,
} from '../../data/genesisIndex'
import { genesisIndex, openReading, setChapter } from '../../lib/genesis/genesisStore'

type Filter = 'all' | Coverage | 'creation' | 'abraham' | 'jacob' | 'joseph'

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All 50' },
  { id: 'full', label: 'Full scene' },
  { id: 'partial', label: 'Partial scene' },
  { id: 'reading', label: 'Reading entry' },
  { id: 'creation', label: '1–11' },
  { id: 'abraham', label: '12–25' },
  { id: 'jacob', label: '26–36' },
  { id: 'joseph', label: '37–50' },
]

const COVERAGE_LABEL: Record<Coverage, string> = {
  full: 'Full scene',
  partial: 'Partial scene',
  reading: 'Reading entry',
}

const movementOf = (chapter: number) =>
  chapter <= 11 ? 'creation' : chapter <= 25 ? 'abraham' : chapter <= 36 ? 'jacob' : 'joseph'

const count = (coverage: Coverage) => GENESIS_COVERAGE.filter((row) => row.coverage === coverage).length

export function GenesisCoverage() {
  const state = useSyncExternalStore(genesisIndex.subscribe, genesisIndex.get, genesisIndex.get)
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(
    () =>
      GENESIS_COVERAGE.filter((row) => {
        if (filter === 'all') return true
        if (filter === 'full' || filter === 'partial' || filter === 'reading') {
          return row.coverage === filter
        }
        return movementOf(row.chapter) === filter
      }),
    [filter],
  )

  const selected =
    GENESIS_COVERAGE.find((row) => row.chapter === state.chapter) ?? GENESIS_COVERAGE[0]
  const story = GENESIS_STORY_BY_ID[selected.storyId]

  return (
    <section className="gx-coverage" id="gx-coverage" aria-labelledby="gx-coverage-title">
      <header className="gx-section-head">
        <p className="gx-eyebrow">Chapter by chapter</p>
        <h2 className="gx-h2" id="gx-coverage-title">
          Every chapter of Genesis, accounted for
        </h2>
        <p className="gx-lede">
          All fifty chapters can be read in full. A full scene means the chapter is staged in one of
          the experiences; a partial scene means part of it is staged and the rest is given in
          reading; a reading entry means the passage is given as Scripture with a note and was not
          built as a scene. Nothing is silently skipped.
        </p>
        <dl className="gx-coverage__counts">
          <div>
            <dt>Full scenes</dt>
            <dd>{count('full')}</dd>
          </div>
          <div>
            <dt>Partial</dt>
            <dd>{count('partial')}</dd>
          </div>
          <div>
            <dt>Reading entries</dt>
            <dd>{count('reading')}</dd>
          </div>
          <div>
            <dt>Readable</dt>
            <dd>{GENESIS_COVERAGE.length}</dd>
          </div>
        </dl>
      </header>

      <div className="gx-coverage__body">
        <div className="gx-coverage__gridwrap">
          <div className="gx-coverage__chips" role="group" aria-label="Filter chapters">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="gx-chip"
                data-active={filter === item.id}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <ol className="gx-coverage__grid" aria-label="Genesis chapters">
            {visible.map((row) => {
              const movement = movementOf(row.chapter)
              return (
                <li key={row.chapter}>
                  <button
                    type="button"
                    className="gx-chapter"
                    data-movement={movement}
                    data-coverage={row.coverage}
                    data-selected={row.chapter === state.chapter}
                    aria-pressed={row.chapter === state.chapter}
                    aria-label={`Genesis ${row.chapter}: ${row.title}. ${COVERAGE_LABEL[row.coverage]}.`}
                    title={`Genesis ${row.chapter} — ${row.title}`}
                    onClick={() => setChapter(row.chapter)}
                    onDoubleClick={() => openReading(row.chapter)}
                  >
                    <span className="gx-chapter__n">{row.chapter}</span>
                    <span className="gx-chapter__dot" aria-hidden="true" />
                  </button>
                </li>
              )
            })}
          </ol>

          <p className="gx-coverage__key">
            <span className="gx-key gx-key--full">Full scene</span>
            <span className="gx-key gx-key--partial">Partial scene</span>
            <span className="gx-key gx-key--reading">Reading entry</span>
          </p>
          <p className="gx-coverage__hint">
            Select a chapter to inspect it. Double-click, or use the buttons, to read the text.
          </p>
        </div>

        <aside className="gx-chapter-detail" aria-live="polite">
          <p className="gx-eyebrow">
            Genesis {selected.chapter} · {selected.verses}
          </p>
          <h3 className="gx-chapter-detail__title">{selected.title}</h3>
          <p className="gx-chapter-detail__narrative">{selected.narrative}</p>

          <dl className="gx-chapter-detail__meta">
            <div>
              <dt>Coverage</dt>
              <dd>{COVERAGE_LABEL[selected.coverage]}</dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>{story ? story.title : 'Reading only'}</dd>
            </div>
            <div>
              <dt>Modes</dt>
              <dd>{story ? story.modes.join(' · ') : 'reading'}</dd>
            </div>
          </dl>

          {selected.characters.length ? (
            <p className="gx-chapter-detail__line">
              <span>People</span>{' '}
              {selected.characters
                .map((id) => GENESIS_PERSON_BY_ID[id]?.name)
                .filter(Boolean)
                .join(' · ')}
            </p>
          ) : null}

          {selected.locations.length ? (
            <p className="gx-chapter-detail__line">
              <span>Places</span>{' '}
              {selected.locations
                .map((id) => GENESIS_PLACE_BY_ID[id]?.name)
                .filter(Boolean)
                .join(' · ')}
            </p>
          ) : null}

          {selected.note ? <p className="gx-chapter-detail__note">{selected.note}</p> : null}

          <div className="gx-chapter-detail__actions">
            <button
              type="button"
              className="gx-btn gx-btn--gold"
              onClick={() => openReading(selected.chapter)}
            >
              Read Genesis {selected.chapter}
            </button>
            {story && story.status === 'implemented' ? (
              <a className="gx-link" href={story.route}>
                Open the experience
              </a>
            ) : null}
          </div>
        </aside>
      </div>
    </section>
  )
}
