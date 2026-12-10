import { GENESIS_MOVEMENTS } from '../../data/genesisIndex'
import { beginMovement, openReading } from '../../lib/genesis/genesisStore'

const FIRST_CHAPTER: Record<string, number> = {
  creation: 1,
  abraham: 12,
  jacob: 25,
  joseph: 37,
}

export function GenesisMovements() {
  return (
    <section className="gx-movements" id="gx-movements" aria-labelledby="gx-movements-title">
      <header className="gx-section-head">
        <p className="gx-eyebrow">The shape of the book</p>
        <h2 className="gx-h2" id="gx-movements-title">
          Four movements, one promise
        </h2>
        <p className="gx-lede">
          Genesis is read here in the order the book gives it. Each movement has its own experience;
          the seams between them are named, not hidden.
        </p>
      </header>

      <ol className="gx-movement-list">
        {GENESIS_MOVEMENTS.map((movement, index) => (
          <li
            className="gx-movement"
            key={movement.id}
            style={{ ['--gx-accent' as string]: movement.accent }}
          >
            <div className="gx-movement__side">
              <p className="gx-movement__numeral">{movement.numeral}</p>
              <p className="gx-movement__range">{movement.bookRange}</p>
              <p className="gx-movement__reference">{movement.reference}</p>
            </div>

            <div className="gx-movement__body">
              <h3 className="gx-movement__title">{movement.title}</h3>
              <p className="gx-movement__sub">{movement.subtitle}</p>
              <p className="gx-movement__summary">{movement.summary}</p>

              <ul className="gx-movement__beats">
                {movement.beats.slice(0, 6).map((beat) => (
                  <li key={beat.reference}>
                    <span>{beat.label}</span>
                    <em>{beat.reference}</em>
                  </li>
                ))}
              </ul>

              <div className="gx-movement__actions">
                <button
                  type="button"
                  className="gx-btn gx-btn--gold"
                  onClick={() => beginMovement(movement.id)}
                >
                  Enter the movement
                </button>
                <button
                  type="button"
                  className="gx-btn"
                  onClick={() => openReading(FIRST_CHAPTER[movement.id] ?? 1)}
                >
                  Read from Genesis {FIRST_CHAPTER[movement.id] ?? 1}
                </button>
                <a className="gx-link" href={movement.route}>
                  Open the experience
                </a>
              </div>
            </div>

            <span className="gx-movement__index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
