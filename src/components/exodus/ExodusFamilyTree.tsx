import { useSyncExternalStore } from 'react'
import {
  EXODUS_FAMILY,
  EXODUS_FAMILY_EDGES,
  EXODUS_FAMILY_BY_ID,
  type Certainty,
} from '../../data/exodusPeople'
import { familyStore, focusPerson, openPanel, patchWorld } from '../../lib/exodus/exodusStore'
import { goToChapter } from '../../lib/exodus/exodusControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const CERTAINTY_LABEL: Record<Certainty, string> = {
  explicit: 'Stated in the text',
  inferred: 'Inferred from the text',
  traditional: 'Traditional identification',
}

const GENERATIONS = [
  'Levi, son of Jacob',
  'Caath',
  'Amram and Jochabed',
  'Moses, Aaron and Miriam',
  'The children',
]

/** Family bonds are drawn. Narrative roles are listed separately. */
const NARRATIVE_ROLES: Array<{ name: string; role: string; reference: string }> = [
  { name: 'Pharaoh', role: 'The unnamed king; not a relative', reference: 'Exodus 1:8–22 · 5:1–6:30' },
  { name: 'Pharaoh’s daughter', role: 'Draws Moses from the river; not a blood relative', reference: 'Exodus 2:5–10' },
  { name: 'Shiphrah', role: 'Hebrew midwife before the king', reference: 'Exodus 1:15–21' },
  { name: 'Puah', role: 'Hebrew midwife before the king', reference: 'Exodus 1:15–21' },
  { name: 'The elders of Israel', role: 'Gathered by Moses and Aaron; they believe', reference: 'Exodus 3:16 · 4:29–31' },
]

export function ExodusFamilyTree() {
  const selected = useSyncExternalStore(familyStore.subscribe, familyStore.get, familyStore.get)
  const node = selected ? EXODUS_FAMILY_BY_ID[selected] : null
  const bonds = selected
    ? EXODUS_FAMILY_EDGES.filter((edge) => edge.from === selected || edge.to === selected)
    : []

  return (
    <div className="exodus-family">
      <div className="exodus-family__legend" aria-label="Certainty">
        {(['explicit', 'inferred', 'traditional'] as Certainty[]).map((kind) => (
          <span key={kind} data-kind={kind}>
            {CERTAINTY_LABEL[kind]}
          </span>
        ))}
      </div>

      <div className="exodus-family__rows">
        {GENERATIONS.map((label, generation) => {
          const members = EXODUS_FAMILY.filter((entry) => entry.generation === generation)
          if (!members.length) return null
          return (
            <section key={label} className="exodus-family__row" aria-label={label}>
              <p className="exodus-family__gen">{label}</p>
              <div className="exodus-family__nodes">
                {members.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    className="exodus-family__node"
                    data-selected={entry.id === selected}
                    data-emphasis={entry.emphasis}
                    data-sex={entry.sex}
                    data-certainty={entry.certainty}
                    onClick={() => {
                      worldAudio.cue('hover')
                      focusPerson(entry.id)
                    }}
                  >
                    <span className="exodus-family__name">{entry.name}</span>
                    {entry.douay && entry.douay !== entry.name ? (
                      <span className="exodus-family__douay">{entry.douay}</span>
                    ) : null}
                  </button>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {node ? (
        <div className="exodus-family__detail" role="region" aria-live="polite">
          <h3>{node.name}</h3>
          <p className="exodus-family__meta">
            {node.reference} · {CERTAINTY_LABEL[node.certainty]}
            {node.douay && node.douay !== node.name ? ` · Douay–Rheims: ${node.douay}` : ''}
          </p>
          <p>{node.note}</p>

          <p className="label">Bonds in this tree</p>
          {bonds.length ? (
            <ul className="exodus-family__bonds">
              {bonds.map((edge, index) => {
                const otherId = edge.from === node.id ? edge.to : edge.from
                const other = EXODUS_FAMILY_BY_ID[otherId]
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
            <p className="c-panel__note">No family bond is recorded for this person in Exodus 1–6.</p>
          )}

          <div className="exodus-family__actions">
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
            <button type="button" className="c-link" onClick={() => openPanel('name')}>
              The divine Name
            </button>
          </div>
        </div>
      ) : (
        <p className="c-panel__note">Select a name to see the text’s own description of the bond.</p>
      )}

      <div className="exodus-family__narrative">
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
