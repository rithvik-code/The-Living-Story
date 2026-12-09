import { useSyncExternalStore } from 'react'
import {
  ABRAHAM_FAMILY,
  ABRAHAM_FAMILY_EDGES,
  FAMILY_NODE_BY_ID,
  type Certainty,
} from '../../data/abrahamPeople'
import { familyStore, focusPerson, openPanel } from '../../lib/abraham/abrahamStore'
import { goToChapter } from '../../lib/abraham/abrahamControls'

const CERTAINTY_LABEL: Record<Certainty, string> = {
  explicit: 'Stated in the text',
  inferred: 'Inferred from the text',
  traditional: 'Traditional identification',
}

/** Where each name is best met in this experience. */
const FIRST_CHAPTER: Record<string, number> = {
  terah: 2,
  haran: 2,
  nahor: 2,
  milcah: 2,
  abraham: 3,
  sarah: 9,
  lot: 11,
  hagar: 17,
  keturah: 32,
  ishmael: 18,
  isaac: 25,
  rebekah: 31,
  bathuel: 31,
  laban: 31,
}

const POSITION: Record<string, [number, number]> = {
  terah: [50, 9],
  haran: [18, 27],
  nahor: [66, 27],
  milcah: [76, 27],
  abraham: [38, 27],
  sarah: [49, 27],
  lot: [16, 45],
  hagar: [32, 45],
  keturah: [43, 45],
  bathuel: [72, 45],
  ishmael: [26, 64],
  isaac: [44, 64],
  rebekah: [55, 64],
  laban: [74, 64],
}

/** The families of Genesis 11–25, as data and as a drawing. */
export function AbrahamFamilyTree() {
  const selected = useSyncExternalStore(familyStore.subscribe, familyStore.get, familyStore.get)
  const node = selected ? FAMILY_NODE_BY_ID[selected] : FAMILY_NODE_BY_ID.abraham
  if (!node) return null

  return (
    <div className="abraham-family">
      <div className="abraham-family__frame">
        <svg
          className="abraham-family__svg"
          viewBox="0 0 100 76"
          role="img"
          aria-label="Family tree of Abraham, with the certainty of each relationship marked"
        >
          {ABRAHAM_FAMILY_EDGES.map((edge, index) => {
            const from = POSITION[edge.from]
            const to = POSITION[edge.to]
            if (!from || !to) return null
            const active = edge.from === node.id || edge.to === node.id
            if (edge.kind === 'spouse') {
              return (
                <line
                  key={index}
                  x1={from[0]}
                  y1={from[1]}
                  x2={to[0]}
                  y2={to[1]}
                  stroke={active ? '#ffe6b4' : '#8a7a5e'}
                  strokeWidth={active ? 0.5 : 0.3}
                  opacity={active ? 0.95 : 0.5}
                />
              )
            }
            const midY = (from[1] + to[1]) / 2
            return (
              <path
                key={index}
                d={`M${from[0]} ${from[1]} C${from[0]} ${midY} ${to[0]} ${midY} ${to[0]} ${to[1]}`}
                fill="none"
                stroke={active ? '#ffe6b4' : '#8a7a5e'}
                strokeWidth={active ? 0.45 : 0.26}
                strokeDasharray={edge.certainty === 'explicit' ? undefined : '0.9 0.9'}
                opacity={active ? 0.95 : 0.55}
              />
            )
          })}

          {ABRAHAM_FAMILY.map((item) => {
            const p = POSITION[item.id]
            if (!p) return null
            const active = item.id === node.id
            return (
              <g
                key={item.id}
                transform={`translate(${p[0]} ${p[1]})`}
                className="abraham-family__node"
                role="button"
                tabIndex={0}
                aria-label={`${item.name}, ${CERTAINTY_LABEL[item.certainty]}`}
                onClick={() => focusPerson(item.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    focusPerson(item.id)
                  }
                }}
              >
                <circle r={active ? 3.4 : 2.8} fill={active ? '#ffe6b4' : '#2a2419'} opacity={active ? 0.2 : 0.5} />
                <circle
                  r={item.sex === 'female' ? 1.5 : 1.6}
                  fill={active ? '#fff4d8' : item.emphasis ? '#e8cfa0' : '#c9b48a'}
                  stroke="#2a2419"
                  strokeWidth={0.16}
                />
                <text
                  y={-3.6}
                  textAnchor="middle"
                  fontSize={item.emphasis || active ? 2.1 : 1.9}
                  fill={active ? '#fff6e0' : '#2f2719'}
                  style={{ fontFamily: 'var(--font-label, sans-serif)', letterSpacing: '0.03em' }}
                >
                  {item.name}
                </text>
              </g>
            )
          })}
        </svg>

        <p className="abraham-family__legend">
          Solid line: stated in the text · dashed line: traditional or inferred ·
          circle: male · smaller circle: female
        </p>
      </div>

      <aside className="abraham-family__detail" aria-live="polite">
        <p className="label">{CERTAINTY_LABEL[node.certainty]}</p>
        <h3 className="abraham-family__title">
          {node.name}
          {node.douay && node.douay !== node.name ? <span> · {node.douay} in the Douay–Rheims</span> : null}
        </h3>
        <p className="abraham-family__ref">{node.reference}</p>
        <p className="abraham-family__body">{node.note}</p>

        <p className="label">Marriages and children in the text</p>
        <ul className="abraham-family__links">
          {ABRAHAM_FAMILY_EDGES.filter((edge) => edge.from === node.id || edge.to === node.id).map(
            (edge, index) => {
              const other = FAMILY_NODE_BY_ID[edge.from === node.id ? edge.to : edge.from]
              if (!other) return null
              return (
                <li key={index}>
                  <button type="button" className="c-link" onClick={() => focusPerson(other.id)}>
                    {edge.kind === 'spouse' ? 'Married to' : edge.from === node.id ? 'Parent of' : 'Child of'}{' '}
                    {other.name}
                  </button>
                  <span className="abraham-family__edge-ref">{edge.reference}</span>
                </li>
              )
            },
          )}
        </ul>

        <div className="abraham-family__actions">
          <button
            type="button"
            className="c-link"
            onClick={() => {
              openPanel('none')
              goToChapter(FIRST_CHAPTER[node.id] ?? 3)
            }}
          >
            Meet {node.name} in the story
          </button>
          <button type="button" className="c-link" onClick={() => openPanel('family')}>
            The whole tree
          </button>
        </div>

        <p className="abraham-family__note">
          No relationship is invented. Where Genesis states a bond, it is marked as stated; where a
          later tradition supplies an identification, it is marked as traditional. The drawing is a
          schematic, not a chronology.
        </p>
      </aside>
    </div>
  )
}
