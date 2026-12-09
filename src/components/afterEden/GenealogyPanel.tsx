import { useSyncExternalStore } from 'react'
import { GENEALOGY, GENEALOGY_BY_ID } from '../../data/afterEden'
import { genealogyStore, focusGeneration, openPanel } from '../../lib/afterEden/afterEdenStore'
import { goToChapter } from '../../lib/afterEden/afterEdenControls'

/**
 * The genealogy of Genesis 5, as data rather than hardcoded drawings.
 * Step down the line, or jump to any name; the detail is the text, not a story.
 */
export function GenealogyPanel() {
  const selected = useSyncExternalStore(genealogyStore.subscribe, genealogyStore.get, genealogyStore.get)
  const node = selected ? GENEALOGY_BY_ID[selected] : GENEALOGY[0]
  if (!node) return null
  const index = GENEALOGY.findIndex((item) => item.id === node.id)
  const father = node.father ? GENEALOGY_BY_ID[node.father] : null

  return (
    <div className="after-genealogy">
      <div className="after-genealogy__rail" role="list" aria-label="Generations of Genesis 5">
        {GENEALOGY.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="listitem"
            className="after-genealogy__name"
            data-active={item.id === node.id}
            data-emphasis={Boolean(item.emphasis)}
            onClick={() => focusGeneration(item.id)}
            aria-current={item.id === node.id ? 'true' : undefined}
          >
            <span className="after-genealogy__step">{String(i + 1).padStart(2, '0')}</span>
            <span className="after-genealogy__label">{item.name}</span>
          </button>
        ))}
      </div>

      <div className="after-genealogy__detail">
        <p className="label">{node.reference}</p>
        <h3 className="after-genealogy__heading">
          {node.name}
          {node.douay !== node.name ? <span> · {node.douay} in the Douay–Rheims</span> : null}
        </h3>

        <div className="after-genealogy__stats">
          <div>
            <span className="label">Father</span>
            <strong>{father ? father.name : '—'}</strong>
          </div>
          <div>
            <span className="label">Age at his son’s birth</span>
            <strong>{node.ageAtSon ? `${node.ageAtSon} years` : 'not given'}</strong>
          </div>
          <div>
            <span className="label">Years given in Genesis 5</span>
            <strong>{node.lifespan ? `${node.lifespan} years` : 'not given'}</strong>
          </div>
        </div>

        <p className="after-genealogy__note">{node.note}</p>
        {node.emphasis ? <p className="after-genealogy__flag">Given special emphasis in the narrative</p> : null}

        <div className="after-genealogy__nav">
          <button
            type="button"
            className="c-link"
            disabled={index <= 0}
            onClick={() => focusGeneration(GENEALOGY[index - 1].id)}
          >
            Earlier generation
          </button>
          <button
            type="button"
            className="c-link"
            disabled={index >= GENEALOGY.length - 1}
            onClick={() => focusGeneration(GENEALOGY[index + 1].id)}
          >
            Later generation
          </button>
        </div>

        <p className="c-panel__note">
          The numbers are given as the text gives them. They are not converted into a modern
          chronology, and no dates are inferred from them.
        </p>

        <div className="after-genealogy__links">
          {node.emphasis && node.id === 'enoch' ? (
            <button type="button" className="c-link" onClick={() => openPanel('enoch')}>
              The profile of Enoch
            </button>
          ) : null}
          {node.id === 'noah' ? (
            <button type="button" className="c-link" onClick={() => openPanel('noah')}>
              The profile of Noah
            </button>
          ) : null}
          <button
            type="button"
            className="c-link"
            onClick={() => {
              openPanel('none')
              goToChapter(6)
            }}
          >
            Read the generations
          </button>
        </div>
      </div>
    </div>
  )
}
