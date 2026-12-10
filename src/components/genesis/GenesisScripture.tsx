import { useMemo, useState } from 'react'
import { GENESIS_BIBLE } from '../../data/genesisBible'
import {
  CONNECTION_LABEL,
  GENESIS_COVERAGE,
  GENESIS_COVERAGE_BY_CHAPTER,
  GENESIS_STORY_BY_ID,
} from '../../data/genesisIndex'
import { chapterReading } from '../../lib/genesis/genesisReader'
import { openReading, setChapter } from '../../lib/genesis/genesisStore'

interface Hit {
  chapter: number
  verse: number
  text: string
}

const search = (query: string): Hit[] => {
  const q = query.trim().toLowerCase()
  if (q.length < 3) return []
  const hits: Hit[] = []
  for (let chapter = 1; chapter <= 50; chapter++) {
    for (const verse of GENESIS_BIBLE[chapter] ?? []) {
      if (verse.text.toLowerCase().includes(q)) hits.push({ chapter, verse: verse.n, text: verse.text })
    }
  }
  return hits
}

export function GenesisScripture() {
  const [query, setQuery] = useState('')
  const [chapter, setLocalChapter] = useState(1)
  const hits = useMemo(() => search(query), [query])
  const reading = chapterReading(chapter)
  const coverage = GENESIS_COVERAGE_BY_CHAPTER[chapter] ?? GENESIS_COVERAGE[0]
  const story = GENESIS_STORY_BY_ID[coverage.storyId]

  return (
    <div className="gx-scripture">
      <div className="gx-scripture__search">
        <label className="gx-search">
          <span>Search the text of Genesis 1–50</span>
          <input
            type="search"
            value={query}
            placeholder="Try “covenant”, “dream”, “Machpelah”…"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <p className="gx-body">
          The search reads the Douay–Rheims text exactly as it is stored, including its older
          spellings. {query.trim().length >= 3 ? `${hits.length} verses found.` : 'Type at least three letters.'}
        </p>
        {hits.length ? (
          <ul className="gx-hits">
            {hits.slice(0, 40).map((hit) => (
              <li key={`${hit.chapter}-${hit.verse}`}>
                <button type="button" className="gx-link" onClick={() => openReading(hit.chapter)}>
                  Genesis {hit.chapter}:{hit.verse}
                </button>
                <span>{hit.text}</span>
              </li>
            ))}
            {hits.length > 40 ? <li className="gx-hits__more">Showing the first 40 of {hits.length}.</li> : null}
          </ul>
        ) : null}
      </div>

      <div className="gx-scripture__chapters">
        <p className="gx-person-detail__label">Chapters</p>
        <ol className="gx-chapter-picker" aria-label="Choose a chapter">
          {GENESIS_COVERAGE.map((row) => {
            const movement =
              row.chapter <= 11 ? 'creation' : row.chapter <= 25 ? 'abraham' : row.chapter <= 36 ? 'jacob' : 'joseph'
            return (
              <li key={row.chapter}>
                <button
                  type="button"
                  className="gx-chapter gx-chapter--small"
                  data-movement={movement}
                  data-coverage={row.coverage}
                  data-selected={row.chapter === chapter}
                  aria-pressed={row.chapter === chapter}
                  onClick={() => {
                    setLocalChapter(row.chapter)
                    setChapter(row.chapter)
                  }}
                >
                  {row.chapter}
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <article className="gx-scripture__chapter">
        <header>
          <p className="gx-eyebrow">
            Genesis {chapter} · {coverage.verses}
          </p>
          <h3 className="gx-h3">{coverage.title}</h3>
          <p className="gx-body">{coverage.narrative}</p>
          <p className="gx-scripture__meta">
            {coverage.coverage === 'full'
              ? 'Full scene in the experience'
              : coverage.coverage === 'partial'
                ? 'Part staged, part given in reading'
                : 'Reading entry'}{' '}
            · {reading.verses.length} verses · {story ? story.title : 'Reading only'}
          </p>
        </header>

        <div className="gx-scripture__preview">
          {reading.verses.slice(0, 4).map((verse) => (
            <p key={verse.n}>
              <span className="gx-scripture__v">{chapter}:{verse.n}</span> {verse.text}
            </p>
          ))}
          {reading.verses.length > 4 ? <p className="gx-scripture__more">…</p> : null}
        </div>

        <div className="gx-scripture__actions">
          <button type="button" className="gx-btn gx-btn--gold" onClick={() => openReading(chapter)}>
            Read Genesis {chapter} in full
          </button>
          <button type="button" className="gx-btn" onClick={() => openReading(chapter, true)}>
            Open with the Catholic panel
          </button>
          {story && story.status === 'implemented' ? (
            <a className="gx-link" href={story.route}>
              Open the experience
            </a>
          ) : null}
        </div>

        {reading.crossReferences.length ? (
          <section className="gx-scripture__cross">
            <p className="gx-person-detail__label">Biblical connections</p>
            <ul>
              {reading.crossReferences.map((cross) => (
                <li key={`${cross.reference}-${cross.label}`}>
                  <span className="gx-connection__type">{CONNECTION_LABEL[cross.type as keyof typeof CONNECTION_LABEL] ?? cross.type}</span>
                  <strong>{cross.label}</strong> — {cross.reference}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </div>
  )
}
