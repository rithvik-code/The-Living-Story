import { GENESIS_VERSE_COUNT } from '../../data/genesisBible'
import {
  GENESIS_MOVEMENTS,
  GENESIS_PEOPLE,
  GENESIS_PLACES,
  GENESIS_STORIES,
} from '../../data/genesisIndex'
import { lastReadChapter, openReading } from '../../lib/genesis/genesisStore'

const RESUME = (() => lastReadChapter())()

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function GenesisHero() {
  const resume = RESUME
  const implemented = GENESIS_STORIES.filter((story) => story.status === 'implemented').length

  return (
    <section className="gx-hero" aria-labelledby="gx-hero-title">
      <div className="gx-hero__inner">
        <p className="gx-eyebrow">
          <span>The Book of Genesis</span>
          <span aria-hidden="true">·</span>
          <span>50 chapters</span>
          <span aria-hidden="true">·</span>
          <span>Four movements</span>
        </p>

        <h1 className="gx-hero__title" id="gx-hero-title">
          GENESIS
        </h1>

        <p className="gx-hero__sub">
          From the beginning of creation to the family of Israel in Egypt — one book, told in five
          connected experiences and gathered here into a single index.
        </p>

        <p className="gx-hero__lede">
          Genesis is not a collection of separate stories. A promise is given in a garden, carried
          through a flood and a scattering, entrusted to Abraham, wrestled over by Jacob, and
          preserved through Joseph in Egypt. This page lets you follow that one thread: by story,
          by person, by place, by time, by theme, or by chapter and verse.
        </p>

        <div className="gx-hero__actions">
          <a className="gx-btn gx-btn--gold" href="#genesis">
            Begin at the beginning
          </a>
          {resume ? (
            <button type="button" className="gx-btn" onClick={() => openReading(resume)}>
              Resume at Genesis {resume}
            </button>
          ) : (
            <button type="button" className="gx-btn" onClick={() => openReading(1)}>
              Read Genesis 1
            </button>
          )}
          <button type="button" className="gx-btn gx-btn--quiet" onClick={() => scrollTo('gx-coverage')}>
            Open the chapter index
          </button>
        </div>

        <dl className="gx-hero__stats">
          <div>
            <dt>Experiences</dt>
            <dd>{implemented}</dd>
          </div>
          <div>
            <dt>Chapters</dt>
            <dd>50</dd>
          </div>
          <div>
            <dt>Verses</dt>
            <dd>{GENESIS_VERSE_COUNT.toLocaleString('en-GB')}</dd>
          </div>
          <div>
            <dt>People</dt>
            <dd>{GENESIS_PEOPLE.length}</dd>
          </div>
          <div>
            <dt>Places</dt>
            <dd>{GENESIS_PLACES.length}</dd>
          </div>
        </dl>

        <ol className="gx-hero__rail" aria-label="The four movements">
          {GENESIS_MOVEMENTS.map((movement) => (
            <li key={movement.id}>
              <span className="gx-hero__numeral">{movement.numeral}</span>
              <span className="gx-hero__range">{movement.bookRange}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="gx-hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <span className="gx-hero__line" />
      </div>
    </section>
  )
}
