import {
  CHRONOLOGY_LABEL,
  GENESIS_STORY_BY_ID,
  GENESIS_TIMELINE,
  type GenesisTimelineEntry,
} from '../../data/genesisIndex'
import { openReading } from '../../lib/genesis/genesisStore'

const ERAS: Array<GenesisTimelineEntry['era']> = [
  'Beginnings',
  'The patriarchs',
  'Israel in Egypt',
]

const ERA_NOTE: Record<GenesisTimelineEntry['era'], string> = {
  Beginnings:
    'The text gives no absolute dates before the patriarchs. The ages in the genealogies are given, but they are not converted here into a calendar year.',
  'The patriarchs':
    'Some entries are dated by the ages the text gives (Abraham is 75 when he leaves Haran, 100 at Isaac’s birth); others are placed only in narrative order.',
  'Israel in Egypt':
    'Joseph is 17 when his story begins, 30 when he stands before Pharaoh, and 110 when he dies. Genesis gives no date for the Exodus that follows.',
}

const chapterOf = (reference: string) => Number(reference.match(/Genesis (\d+)/)?.[1] ?? 1)

export function GenesisTimeline() {
  return (
    <div className="gx-time">
      <div className="gx-time__intro">
        <p className="gx-body">
          This is the order of the narrative and the ages the text gives — not a reconstruction of
          world history. Each entry carries the basis on which it is placed; where Genesis gives no
          date, the entry says so.
        </p>
        <ul className="gx-time__basis">
          {(Object.keys(CHRONOLOGY_LABEL) as Array<keyof typeof CHRONOLOGY_LABEL>).map((key) => (
            <li key={key} data-basis={key}>
              {CHRONOLOGY_LABEL[key]}
            </li>
          ))}
        </ul>
      </div>

      <div className="gx-time__rail" aria-hidden="true">
        {GENESIS_TIMELINE.map((entry) => (
          <span key={entry.id} data-era={entry.era} title={`${entry.label} (${entry.reference})`} />
        ))}
      </div>

      {ERAS.map((era) => (
        <section className="gx-time__era" key={era} aria-labelledby={`gx-era-${era.replace(/\s/g, '-')}`}>
          <header>
            <h3 className="gx-h3" id={`gx-era-${era.replace(/\s/g, '-')}`}>
              {era}
            </h3>
            <p>{ERA_NOTE[era]}</p>
          </header>

          <ol className="gx-time__list">
            {GENESIS_TIMELINE.filter((entry) => entry.era === era).map((entry) => {
              const story = GENESIS_STORY_BY_ID[entry.story]
              return (
                <li key={entry.id}>
                  <span className="gx-time__order">{String(entry.order).padStart(2, '0')}</span>
                  <div className="gx-time__body">
                    <p className="gx-time__label">
                      {entry.label}
                      <span className="gx-time__ref">{entry.reference}</span>
                    </p>
                    <p className="gx-time__basis" data-basis={entry.basis}>
                      {CHRONOLOGY_LABEL[entry.basis]}
                    </p>
                    <p className="gx-time__note">{entry.note}</p>
                  </div>
                  <div className="gx-time__actions">
                    <button
                      type="button"
                      className="gx-link"
                      onClick={() => openReading(chapterOf(entry.reference))}
                    >
                      Read
                    </button>
                    {story ? (
                      <a className="gx-link" href={story.route}>
                        Story
                      </a>
                    ) : null}
                  </div>
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </div>
  )
}
