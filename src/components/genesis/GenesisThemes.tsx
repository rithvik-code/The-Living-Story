import { useState } from 'react'
import {
  CONNECTION_LABEL,
  GENESIS_STORY_BY_ID,
  GENESIS_THEMES,
  type ConnectionType,
} from '../../data/genesisIndex'
import { openReading } from '../../lib/genesis/genesisStore'

const TYPES: ConnectionType[] = ['direct', 'wider', 'catholic', 'typology']

const HUBS: Record<ConnectionType, { x: number; y: number; label: string }> = {
  direct: { x: 10, y: 8, label: 'Direct' },
  wider: { x: 90, y: 8, label: 'Wider' },
  catholic: { x: 10, y: 48, label: 'Catholic' },
  typology: { x: 90, y: 48, label: 'Typology' },
}

const positions = GENESIS_THEMES.map((theme, index) => {
  const angle = (index / GENESIS_THEMES.length) * Math.PI * 2 - Math.PI / 2
  return {
    id: theme.id,
    x: 50 + Math.cos(angle) * 27,
    y: 28 + Math.sin(angle) * 17,
  }
})

const chapterOf = (reference: string) => Number(reference.match(/Genesis (\d+)/)?.[1] ?? 1)

export function GenesisThemes() {
  const [selected, setSelected] = useState('providence')
  const theme = GENESIS_THEMES.find((item) => item.id === selected) ?? GENESIS_THEMES[0]

  return (
    <div className="gx-themes">
      <div className="gx-graph">
        <svg viewBox="0 0 100 56" role="img" aria-label="The theological themes of Genesis and their connection types">
          {GENESIS_THEMES.map((item) => {
            const point = positions.find((position) => position.id === item.id)!
            const types = new Set(item.connections.map((connection) => connection.type))
            return (
              <g key={item.id}>
                {[...types].map((type) => (
                  <line
                    key={type}
                    className="gx-graph__edge"
                    data-type={type}
                    data-active={item.id === selected}
                    x1={point.x}
                    y1={point.y}
                    x2={HUBS[type].x}
                    y2={HUBS[type].y}
                  />
                ))}
              </g>
            )
          })}

          {TYPES.map((type) => (
            <g key={type}>
              <rect
                className="gx-graph__hub"
                data-type={type}
                x={HUBS[type].x - 7}
                y={HUBS[type].y - 3.2}
                width={14}
                height={6.4}
                rx={3.2}
              />
              <text className="gx-graph__hublabel" x={HUBS[type].x} y={HUBS[type].y + 1.2}>
                {HUBS[type].label}
              </text>
            </g>
          ))}

          {GENESIS_THEMES.map((item) => {
            const point = positions.find((position) => position.id === item.id)!
            return (
              <g
                key={item.id}
                className="gx-graph__theme"
                data-active={item.id === selected}
                onClick={() => setSelected(item.id)}
                role="button"
                tabIndex={0}
                aria-label={`${item.title} theme`}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelected(item.id)
                  }
                }}
              >
                <circle cx={point.x} cy={point.y} r={item.id === selected ? 2.4 : 1.6} />
                <text x={point.x} y={point.y + 5} className="gx-graph__themelabel">
                  {item.title}
                </text>
              </g>
            )
          })}
        </svg>
        <p className="gx-graph__note">
          Every line is one labelled connection in the data. Select a theme in the graph or the list.
        </p>
      </div>

      <div className="gx-themes__body">
        <ul className="gx-themes__list">
          {GENESIS_THEMES.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className="gx-theme"
                data-active={item.id === selected}
                aria-pressed={item.id === selected}
                onClick={() => setSelected(item.id)}
              >
                <span>{item.title}</span>
                <em>{item.connections.length}</em>
              </button>
            </li>
          ))}
        </ul>

        <article className="gx-theme-detail">
          <p className="gx-eyebrow">A thread through Genesis</p>
          <h3 className="gx-h3">{theme.title}</h3>
          <p className="gx-body">{theme.summary}</p>

          <ul className="gx-connections">
            {theme.connections.map((connection) => {
              const story = GENESIS_STORY_BY_ID[connection.story]
              return (
                <li key={`${connection.reference}-${connection.label}`} data-type={connection.type}>
                  <p className="gx-connection__type">{CONNECTION_LABEL[connection.type]}</p>
                  <p className="gx-connection__label">{connection.label}</p>
                  <p className="gx-connection__ref">{connection.reference}</p>
                  <p className="gx-connection__note">{connection.note}</p>
                  <div className="gx-connection__actions">
                    <button
                      type="button"
                      className="gx-link"
                      onClick={() => openReading(chapterOf(connection.reference))}
                    >
                      Read the passage
                    </button>
                    {story ? (
                      <a className="gx-link" href={story.route}>
                        {story.title}
                      </a>
                    ) : null}
                  </div>
                </li>
              )
            })}
          </ul>
        </article>
      </div>
    </div>
  )
}
