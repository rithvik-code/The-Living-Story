import { useSyncExternalStore } from 'react'
import { TWELVE_TRIBES } from '../../data/jacobPeople'
import { tribeStore, focusTribe } from '../../lib/jacob/jacobStore'
import { goToChapter } from '../../lib/jacob/jacobControls'
import { patchWorld } from '../../lib/jacob/jacobStore'
import { worldAudio } from '../../lib/audio/worldAudio'

const MOTHERS = [
  { id: 'leah', name: 'Leah', note: 'Six sons and a daughter' },
  { id: 'rachel', name: 'Rachel', note: 'Two sons' },
  { id: 'bilhah', name: 'Bilhah', note: 'Rachel’s handmaid · two sons' },
  { id: 'zilpah', name: 'Zilpah', note: 'Leah’s handmaid · two sons' },
] as const

/**
 * The twelve sons as Genesis lists them, grouped by mother. The tribal
 * territories belong to later books and are not drawn back into this list.
 */
export function TwelveTribes() {
  const selected = useSyncExternalStore(tribeStore.subscribe, tribeStore.get, tribeStore.get)
  const tribe = TWELVE_TRIBES.find((entry) => entry.id === selected) ?? TWELVE_TRIBES[0]

  return (
    <div className="jacob-tribes">
      <div className="jacob-tribes__grid">
        {MOTHERS.map((mother) => {
          const children = TWELVE_TRIBES.filter((entry) => entry.motherId === mother.id)
          return (
            <section key={mother.id} className="jacob-tribes__group" aria-label={`Sons of ${mother.name}`}>
              <header className="jacob-tribes__mother">
                <span className="jacob-tribes__count">{String(children.length).padStart(2, '0')}</span>
                <div>
                  <h3>{mother.name}</h3>
                  <p>{mother.note}</p>
                </div>
              </header>
              <ul className="jacob-tribes__list">
                {children.map((entry) => (
                  <li key={entry.id}>
                    <button
                      type="button"
                      className="jacob-tribes__item"
                      data-active={entry.id === tribe.id}
                      aria-pressed={entry.id === tribe.id}
                      onClick={() => {
                        worldAudio.cue('select')
                        focusTribe(entry.id)
                      }}
                    >
                      <span className="jacob-tribes__order">{String(entry.order).padStart(2, '0')}</span>
                      <span className="jacob-tribes__name">{entry.name}</span>
                      <span className="jacob-tribes__douay">{entry.douay}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <aside className="jacob-tribes__detail" aria-live="polite">
        <p className="label">Son {String(tribe.order).padStart(2, '0')} of twelve</p>
        <h3 className="jacob-tribes__title">{tribe.name}</h3>
        <p className="jacob-tribes__douay-line">
          {tribe.douay !== tribe.name ? `“${tribe.douay}” in the Douay–Rheims · ` : ''}
          son of {tribe.mother}
        </p>
        <p className="label">The name given at birth</p>
        <blockquote className="jacob-tribes__meaning">
          {tribe.meaning.replace(/[“”]/g, '')}
        </blockquote>
        <p className="jacob-tribes__note">{tribe.note}</p>

        <p className="label">Jacob’s blessing</p>
        <p className="jacob-tribes__blessing">{tribe.blessing}</p>

        <div className="jacob-tribes__actions">
          <button
            type="button"
            className="c-link"
            onClick={() => {
              patchWorld({ panel: 'none' })
              goToChapter(18)
            }}
          >
            The children are born →
          </button>
          <button
            type="button"
            className="c-link"
            onClick={() => {
              patchWorld({ panel: 'none' })
              goToChapter(31)
            }}
          >
            The house of Israel →
          </button>
        </div>

        <p className="jacob-tribes__policy">
          Genesis gives the twelve sons and their mothers. The tribes, their territories and their
          later history are organised in Exodus, Numbers and Joshua; this panel does not read those
          arrangements back into the family list.
        </p>
      </aside>
    </div>
  )
}
