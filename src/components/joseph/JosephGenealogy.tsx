import { useSyncExternalStore } from 'react'
import {
  JOSEPH_TRIBES,
  TRIBAL_TREATMENT,
  JUDAH_LINE,
} from '../../data/josephPeople'
import { tribeStore, focusTribe } from '../../lib/joseph/josephStore'
import { goToChapter } from '../../lib/joseph/josephControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const MOTHERS = [
  { id: 'leah', name: 'Leah', note: 'Six sons and a daughter' },
  { id: 'rachel', name: 'Rachel', note: 'Joseph and Benjamin' },
  { id: 'bilhah', name: 'Bilhah', note: 'Rachel’s handmaid · two sons' },
  { id: 'zilpah', name: 'Zilpah', note: 'Leah’s handmaid · two sons' },
] as const

/**
 * The twelve sons and the special place of Joseph's two sons. The tribal
 * territories belong to later books and are not drawn back into Genesis.
 */
export function JosephTribes() {
  const selected = useSyncExternalStore(tribeStore.subscribe, tribeStore.get, tribeStore.get)

  return (
    <div className="joseph-tribes">
      <div className="joseph-tribes__mothers">
        {MOTHERS.map((mother) => (
          <div key={mother.id}>
            <strong>{mother.name}</strong>
            <span>{mother.note}</span>
          </div>
        ))}
      </div>

      <ul className="joseph-tribes__list">
        {JOSEPH_TRIBES.map((tribe) => (
          <li key={tribe.id} data-open={selected === tribe.id} data-joseph={tribe.id === 'joseph'}>
            <button
              type="button"
              className="joseph-tribes__head"
              aria-expanded={selected === tribe.id}
              onClick={() => {
                worldAudio.cue('hover')
                focusTribe(selected === tribe.id ? null : tribe.id)
              }}
            >
              <span className="joseph-tribes__num">{String(tribe.order).padStart(2, '0')}</span>
              <span className="joseph-tribes__name">{tribe.name}</span>
              <span className="joseph-tribes__douay">{tribe.douay}</span>
              <span className="joseph-tribes__mother">{tribe.mother}</span>
            </button>
            {selected === tribe.id ? (
              <div className="joseph-tribes__body">
                <p>{tribe.note}</p>
                <p className="joseph-tribes__meaning">{tribe.meaning}</p>
                <p className="c-panel__note">{tribe.blessing} · Douay–Rheims</p>
                <button
                  type="button"
                  className="c-link"
                  onClick={() => goToChapter(34)}
                >
                  The blessing scene →
                </button>
              </div>
            ) : null}
          </li>
        ))}
      </ul>

      <div className="joseph-tribes__treatment">
        <p className="label">Joseph, Ephraim and Manasseh</p>
        {TRIBAL_TREATMENT.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="joseph-genealogy__short">
        <p className="label">Judah’s line to David and to Christ</p>
        <p>
          Perez, son of Judah and Tamar, stands in the genealogy of David (Ruth 4:18–22) and of
          Jesus (Matthew 1:3–16). Genesis 38 does not make that later claim itself.
        </p>
      </div>
    </div>
  )
}

/** The Judah–Perez–David–Christ line, with every reference given. */
export function JosephGenealogy() {
  return (
    <div className="joseph-genealogy">
      <p className="c-panel__note">
        This is a genealogy supplied by later Scripture, not a claim Genesis 38 makes for itself.
        The line runs through real people, with failure and mercy in it, and the Church reads it as
        part of the preparation for the birth of Christ.
      </p>
      <ol className="joseph-genealogy__line">
        {JUDAH_LINE.map((entry, index) => (
          <li key={`${entry.name}-${index}`} data-kind={entry.kind}>
            <span className="joseph-genealogy__index">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>
                {entry.name}
                {entry.douay && entry.douay !== entry.name ? (
                  <span className="joseph-genealogy__douay"> · {entry.douay}</span>
                ) : null}
              </h3>
              <p className="joseph-genealogy__ref">{entry.reference}</p>
              <p>{entry.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="c-panel__note">
        Note on Matthew 1: the genealogy is Joseph’s, and Joseph is the husband of Mary, not the
        biological father of Jesus. The Church confesses the virginal conception and reads the
        genealogy as the legal and royal line of the Messiah.
      </p>
    </div>
  )
}
