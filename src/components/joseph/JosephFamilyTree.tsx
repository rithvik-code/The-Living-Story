import { useSyncExternalStore } from 'react'
import {
  JOSEPH_FAMILY,
  JOSEPH_FAMILY_EDGES,
  JOSEPH_FAMILY_BY_ID,
  type Certainty,
} from '../../data/josephPeople'
import { familyStore, focusPerson, openPanel, patchWorld } from '../../lib/joseph/josephStore'
import { goToChapter } from '../../lib/joseph/josephControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const CERTAINTY_LABEL: Record<Certainty, string> = {
  explicit: 'Stated in the text',
  inferred: 'Inferred from the text',
  traditional: 'Traditional identification',
}

const GENERATIONS = ['Jacob and the mothers', 'The sons and daughters', 'The grandchildren']

/** Family bonds are drawn. Narrative roles are listed separately. */
const NARRATIVE_ROLES: Array<{ name: string; role: string; reference: string }> = [
  { name: 'Putiphar', role: 'Joseph’s master; later his jailer', reference: 'Genesis 39:1–20' },
  { name: 'Putiphar’s wife', role: 'Accuser, not a relative', reference: 'Genesis 39:7–20' },
  { name: 'Pharaoh', role: 'King and host, not a relative', reference: 'Genesis 41–47' },
  { name: 'The cupbearer', role: 'Fellow prisoner; forgets Joseph', reference: 'Genesis 40' },
  { name: 'The baker', role: 'Fellow prisoner', reference: 'Genesis 40' },
]

export function JosephFamilyTree() {
  const selected = useSyncExternalStore(familyStore.subscribe, familyStore.get, familyStore.get)
  const node = selected ? JOSEPH_FAMILY_BY_ID[selected] : null
  const bonds = selected
    ? JOSEPH_FAMILY_EDGES.filter((edge) => edge.from === selected || edge.to === selected)
    : []

  return (
    <div className="joseph-family">
      <div className="joseph-family__legend" aria-label="Certainty">
        {(['explicit', 'inferred', 'traditional'] as Certainty[]).map((kind) => (
          <span key={kind} data-kind={kind}>
            {CERTAINTY_LABEL[kind]}
          </span>
        ))}
      </div>

      <div className="joseph-family__rows">
        {GENERATIONS.map((label, generation) => {
          const members = JOSEPH_FAMILY.filter((entry) => entry.generation === generation)
          return (
            <section key={label} className="joseph-family__row" aria-label={label}>
              <p className="joseph-family__gen">{label}</p>
              <div className="joseph-family__nodes">
                {members.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    className="joseph-family__node"
                    data-selected={entry.id === selected}
                    data-emphasis={entry.emphasis}
                    data-sex={entry.sex}
                    data-certainty={entry.certainty}
                    onClick={() => {
                      worldAudio.cue('hover')
                      focusPerson(entry.id)
                    }}
                  >
                    <span className="joseph-family__name">{entry.name}</span>
                    {entry.douay && entry.douay !== entry.name ? (
                      <span className="joseph-family__douay">{entry.douay}</span>
                    ) : null}
                  </button>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {node ? (
        <div className="joseph-family__detail" role="region" aria-live="polite">
          <h3>{node.name}</h3>
          <p className="joseph-family__meta">
            {node.reference} · {CERTAINTY_LABEL[node.certainty]}
            {node.douay && node.douay !== node.name ? ` · Douay–Rheims: ${node.douay}` : ''}
          </p>
          <p>{node.note}</p>

          <p className="label">Bonds in this tree</p>
          {bonds.length ? (
            <ul className="joseph-family__bonds">
              {bonds.map((edge, index) => {
                const otherId = edge.from === node.id ? edge.to : edge.from
                const other = JOSEPH_FAMILY_BY_ID[otherId]
                return (
                  <li key={`${edge.from}-${edge.to}-${index}`}>
                    <button type="button" className="c-link" onClick={() => focusPerson(otherId)}>
                      {other?.name ?? otherId}
                    </button>
                    <span>
                      {edge.kind === 'parent'
                        ? edge.from === node.id
                          ? 'parent of'
                          : 'child of'
                        : 'spouse'}{' '}
                      · {edge.reference} · {CERTAINTY_LABEL[edge.certainty]}
                    </span>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="c-panel__note">No family bond is recorded for this person in the Genesis text.</p>
          )}

          <div className="joseph-family__actions">
            <button
              type="button"
              className="c-link"
              onClick={() => {
                patchWorld({ panel: 'none' })
                goToChapter(0)
              }}
            >
              Begin the story →
            </button>
            <button type="button" className="c-link" onClick={() => openPanel('genealogy')}>
              Judah’s line to Christ
            </button>
          </div>
        </div>
      ) : (
        <p className="c-panel__note">Select a name to see the text’s own description of the bond.</p>
      )}

      <div className="joseph-family__narrative">
        <p className="label">Narrative relationships, not family</p>
        <p className="c-panel__note">
          These are real relationships in the story, and they are not blood or marriage bonds. They
          are kept apart from the tree above.
        </p>
        <ul>
          {NARRATIVE_ROLES.map((role) => (
            <li key={role.name}>
              <strong>{role.name}</strong> — {role.role} <span>{role.reference}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
