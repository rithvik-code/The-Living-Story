import { useSyncExternalStore } from 'react'
import {
  JACOB_FAMILY,
  JACOB_FAMILY_EDGES,
  JACOB_FAMILY_BY_ID,
  type Certainty,
} from '../../data/jacobPeople'
import { familyStore, focusPerson, openPanel, patchWorld } from '../../lib/jacob/jacobStore'
import { goToChapter } from '../../lib/jacob/jacobControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const CERTAINTY_LABEL: Record<Certainty, string> = {
  explicit: 'Stated in the text',
  inferred: 'Inferred from the text',
  traditional: 'Traditional identification',
}

const GENERATIONS = ['The parents', 'Jacob, Esau and the household', 'The twelve sons and Dinah']

/** Where each name is best met in this experience. */
const FIRST_CHAPTER: Record<string, number> = {
  isaac: 2,
  rebekah: 2,
  laban: 16,
  esau: 4,
  jacob: 4,
  leah: 17,
  rachel: 16,
  bilhah: 18,
  zilpah: 18,
  reuben: 18,
  simeon: 27,
  levi: 27,
  judah: 18,
  issachar: 18,
  zebulun: 18,
  dinah: 27,
  joseph: 18,
  benjamin: 29,
  dan: 18,
  naphtali: 18,
  gad: 18,
  asher: 18,
}

const POSITION: Record<string, [number, number]> = {
  isaac: [44, 12],
  rebekah: [56, 12],
  laban: [100, 12],
  esau: [16, 40],
  jacob: [36, 40],
  leah: [48, 40],
  rachel: [60, 40],
  bilhah: [72, 40],
  zilpah: [84, 40],
  reuben: [8, 72],
  simeon: [16, 72],
  levi: [24, 72],
  judah: [32, 72],
  issachar: [40, 72],
  zebulun: [48, 72],
  dinah: [56, 72],
  joseph: [64, 72],
  benjamin: [72, 72],
  dan: [80, 72],
  naphtali: [88, 72],
  gad: [96, 72],
  asher: [104, 72],
}

/** The families of Genesis 25–36, as data and as a three-generation drawing. */
export function JacobFamilyTree() {
  const selected = useSyncExternalStore(familyStore.subscribe, familyStore.get, familyStore.get)
  const node = (selected ? JACOB_FAMILY_BY_ID[selected] : null) ?? JACOB_FAMILY_BY_ID.jacob
  if (!node) return null

  return (
    <div className="jacob-family">
      <div className="jacob-family__frame">
        <svg
          className="jacob-family__svg"
          viewBox="0 0 120 90"
          role="img"
          aria-label="Family tree of Isaac and Jacob, with the certainty of each relationship marked"
        >
          {GENERATIONS.map((label, index) => (
            <g key={label}>
              <text x={1} y={[9, 35, 67][index]} fontSize="2.4" fill="#3a3122" opacity="0.55">
                {['I', 'II', 'III'][index]}
              </text>
              <text x={4.4} y={[9, 35, 67][index]} fontSize="1.85" fill="#3a3122" opacity="0.45">
                {label}
              </text>
            </g>
          ))}

          {JACOB_FAMILY_EDGES.map((edge, index) => {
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
                  strokeWidth={active ? 0.5 : 0.28}
                  opacity={active ? 0.95 : 0.4}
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
                strokeWidth={active ? 0.42 : 0.2}
                strokeDasharray={edge.certainty === 'explicit' ? undefined : '0.9 0.9'}
                opacity={active ? 0.9 : 0.38}
              />
            )
          })}

          {JACOB_FAMILY.map((item) => {
            const p = POSITION[item.id]
            if (!p) return null
            const active = item.id === node.id
            return (
              <g
                key={item.id}
                transform={`translate(${p[0]} ${p[1]})`}
                className="jacob-family__node"
                role="button"
                tabIndex={0}
                aria-label={`${item.name}, ${CERTAINTY_LABEL[item.certainty]}`}
                onClick={() => {
                  worldAudio.cue('select')
                  focusPerson(item.id)
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    focusPerson(item.id)
                  }
                }}
              >
                <circle r={active ? 3.6 : 3} fill={active ? '#ffe6b4' : '#2a2419'} opacity={active ? 0.2 : 0.42} />
                <circle
                  r={item.sex === 'female' ? 1.6 : 1.8}
                  fill={active ? '#fff4d8' : item.emphasis ? '#e8cfa0' : '#c9b48a'}
                  stroke="#2a2419"
                  strokeWidth={0.14}
                />
                <text
                  y={-3.9}
                  textAnchor="middle"
                  fontSize={item.emphasis || active ? 2.4 : 2.15}
                  fill={active ? '#fff6e0' : '#2f2719'}
                  style={{ fontFamily: 'var(--font-label, sans-serif)', letterSpacing: '0.03em' }}
                >
                  {item.name}
                </text>
              </g>
            )
          })}
        </svg>

        <p className="jacob-family__legend">
          Solid line: stated in the text · dashed line: traditional or inferred · circle: male ·
          smaller circle: female · generations marked I–III
        </p>
      </div>

      <aside className="jacob-family__detail" aria-live="polite">
        <p className="label">{CERTAINTY_LABEL[node.certainty]}</p>
        <h3 className="jacob-family__title">
          {node.name}
          {node.douay && node.douay !== node.name ? <span> · {node.douay} in the Douay–Rheims</span> : null}
        </h3>
        <p className="jacob-family__ref">{node.reference}</p>
        <p className="jacob-family__body">{node.note}</p>

        <p className="label">Marriages and children in the text</p>
        <ul className="jacob-family__links">
          {JACOB_FAMILY_EDGES.filter((edge) => edge.from === node.id || edge.to === node.id).map(
            (edge, index) => {
              const other = JACOB_FAMILY_BY_ID[edge.from === node.id ? edge.to : edge.from]
              if (!other) return null
              return (
                <li key={index}>
                  <button type="button" className="c-link" onClick={() => focusPerson(other.id)}>
                    {edge.kind === 'spouse' ? 'Married to' : edge.from === node.id ? 'Parent of' : 'Child of'}{' '}
                    {other.name}
                  </button>
                  <span className="jacob-family__edge-ref">{edge.reference}</span>
                </li>
              )
            },
          )}
        </ul>

        <div className="jacob-family__actions">
          <button
            type="button"
            className="c-link"
            onClick={() => {
              patchWorld({ panel: 'none' })
              goToChapter(FIRST_CHAPTER[node.id] ?? 2)
            }}
          >
            Meet {node.name} in the story
          </button>
          <button type="button" className="c-link" onClick={() => openPanel('family')}>
            The whole tree
          </button>
          {node.generation === 2 ? (
            <button type="button" className="c-link" onClick={() => openPanel('tribes')}>
              The twelve sons as tribes
            </button>
          ) : null}
        </div>

        <p className="jacob-family__note">
          No relationship is invented. Where Genesis states a bond, it is marked as stated; where a
          later tradition supplies an identification, it is marked as traditional. The drawing is a
          schematic, not a chronology.
        </p>
      </aside>
    </div>
  )
}
