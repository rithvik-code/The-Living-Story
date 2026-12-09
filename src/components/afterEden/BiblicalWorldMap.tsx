import { useRef, useState } from 'react'
import { useSyncExternalStore } from 'react'
import { BIBLICAL_LOCATIONS, LOCATION_BY_ID, type MapConfidence } from '../../data/afterEden'
import { mapStore, focusLocation, openPanel } from '../../lib/afterEden/afterEdenStore'
import { goToChapter } from '../../lib/afterEden/afterEdenControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const CONFIDENCE_LABEL: Record<MapConfidence, string> = {
  textual: 'Named in the text',
  traditional: 'Traditional association',
  uncertain: 'Uncertain location',
}

const CONFIDENCE_TONE: Record<MapConfidence, string> = {
  textual: '#e9d7ae',
  traditional: '#d8b98a',
  uncertain: '#b8a98f',
}

/**
 * The first version of the project's world map: a schematic atlas of the world
 * of Genesis 4–11. Positions are composed for reading, not measured.
 */
export function BiblicalWorldMap() {
  const selected = useSyncExternalStore(mapStore.subscribe, mapStore.get, mapStore.get)
  const location = selected ? LOCATION_BY_ID[selected] : null
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number } | null>(null)

  const zoom = (factor: number) => {
    setView((current) => ({
      ...current,
      scale: Math.min(2.6, Math.max(1, Number((current.scale * factor).toFixed(2)))),
    }))
  }

  const reset = () => setView({ scale: 1, x: 0, y: 0 })

  return (
    <div className="after-map">
      <div className="after-map__frame">
        <svg
          className="after-map__svg"
          viewBox="0 0 100 72"
          role="img"
          aria-label="Schematic map of the world of Genesis 4–11"
          onPointerDown={(event) => {
            drag.current = { x: event.clientX, y: event.clientY }
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerMove={(event) => {
            if (!drag.current) return
            const dx = event.clientX - drag.current.x
            const dy = event.clientY - drag.current.y
            drag.current = { x: event.clientX, y: event.clientY }
            setView((current) => ({ ...current, x: current.x + dx, y: current.y + dy }))
          }}
          onPointerUp={() => {
            drag.current = null
          }}
          onPointerCancel={() => {
            drag.current = null
          }}
          onWheel={(event) => {
            setView((current) => {
              const next = current.scale * (event.deltaY > 0 ? 0.92 : 1.08)
              return { ...current, scale: Math.min(2.6, Math.max(1, Number(next.toFixed(2)))) }
            })
          }}
          style={{ cursor: drag.current ? 'grabbing' : 'grab' }}
        >
          <defs>
            <radialGradient id="after-map-sand" cx="50%" cy="45%" r="70%">
              <stop offset="0%" stopColor="#b9a075" />
              <stop offset="60%" stopColor="#a08a62" />
              <stop offset="100%" stopColor="#7f6c4d" />
            </radialGradient>
            <linearGradient id="after-map-sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3f6068" />
              <stop offset="100%" stopColor="#2c4a52" />
            </linearGradient>
            <pattern id="after-map-dunes" width="3" height="1.4" patternUnits="userSpaceOnUse">
              <path d="M0 1 Q0.75 0.2 1.5 1 T3 1" fill="none" stroke="#8e7a56" strokeWidth="0.12" opacity="0.5" />
            </pattern>
          </defs>

          <g transform={`translate(${view.x / 8} ${view.y / 8}) translate(50 36) scale(${view.scale}) translate(-50 -36)`}>
            <rect x="-40" y="-30" width="180" height="140" fill="url(#after-map-sand)" />
            <rect x="-40" y="-30" width="180" height="140" fill="url(#after-map-dunes)" opacity="0.5" />

            {/* the great sea */}
            <path
              d="M-22 2 C2 4 16 8 26 16 C34 23 30 30 16 33 C2 36 -8 30 -16 20 C-20 14 -24 8 -22 2 Z"
              fill="url(#after-map-sea)"
              opacity="0.95"
            />
            <path d="M40 62 C54 58 66 60 74 66 C66 72 50 74 40 70 Z" fill="url(#after-map-sea)" opacity="0.9" />

            {/* rivers */}
            <path d="M46 18 C48 28 48 36 52 46 C56 56 58 64 62 72" fill="none" stroke="#7fb0b4" strokeWidth="0.7" opacity="0.8" />
            <path d="M54 22 C56 30 56 38 60 46 C64 54 66 60 70 68" fill="none" stroke="#7fb0b4" strokeWidth="0.55" opacity="0.7" />

            {/* mountains */}
            {[
              [40, 20],
              [44, 17],
              [48, 21],
              [36, 24],
              [52, 18],
            ].map(([x, y], index) => (
              <path
                key={index}
                d={`M${x - 2} ${y + 1.6} L${x} ${y - 1.4} L${x + 2} ${y + 1.6} Z`}
                fill="#6f6149"
                opacity="0.85"
              />
            ))}

            {/* desert marks and the eastern hills */}
            {[58, 64, 70, 76].map((x, index) => (
              <path
                key={x}
                d={`M${x} ${52 + index * 2} q1.6 -1.2 3.2 0`}
                fill="none"
                stroke="#7d6a4b"
                strokeWidth="0.35"
                opacity="0.7"
              />
            ))}

            {/* story connections */}
            <g stroke="#e7cf9f" strokeWidth="0.22" strokeDasharray="0.9 0.9" opacity="0.55">
              <line x1="63" y1="58" x2="74" y2="62" />
              <line x1="74" y1="62" x2="82" y2="55" />
              <line x1="69" y1="51" x2="63" y2="58" />
              <line x1="60" y1="40" x2="55" y2="44" />
              <line x1="55" y1="44" x2="44" y2="22" />
            </g>

            {BIBLICAL_LOCATIONS.map((item) => {
              const active = item.id === selected
              return (
                <g
                  key={item.id}
                  transform={`translate(${item.point.x} ${item.point.y})`}
                  className="after-map__marker"
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.name}, ${CONFIDENCE_LABEL[item.confidence]}`}
                  onClick={(event) => {
                    event.stopPropagation()
                    worldAudio.cue('select')
                    focusLocation(item.id)
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      focusLocation(item.id)
                    }
                  }}
                >
                  <circle r={active ? 2.4 : 1.7} fill={CONFIDENCE_TONE[item.confidence]} opacity={active ? 0.35 : 0.18} />
                  <circle
                    r={active ? 1.1 : 0.75}
                    fill={active ? '#fff4d8' : CONFIDENCE_TONE[item.confidence]}
                    stroke="#2a2419"
                    strokeWidth="0.16"
                  />
                  <text
                    y={-2.2}
                    textAnchor="middle"
                    fontSize="1.7"
                    fill={active ? '#fff6e0' : '#3a3122'}
                    style={{ fontFamily: 'var(--font-label, sans-serif)', letterSpacing: '0.04em' }}
                  >
                    {item.name}
                  </text>
                </g>
              )
            })}
          </g>
        </svg>

        <div className="after-map__controls">
          <button type="button" className="c-btn" onClick={() => zoom(1.25)} aria-label="Zoom in">
            +
          </button>
          <button type="button" className="c-btn" onClick={() => zoom(0.8)} aria-label="Zoom out">
            −
          </button>
          <button type="button" className="c-btn" onClick={reset}>
            Reset
          </button>
        </div>

        <p className="after-map__caption">
          Schematic map · positions composed for reading, not measured · drag to pan, scroll to zoom
        </p>
      </div>

      <aside className="after-map__detail" aria-live="polite">
        {location ? (
          <>
            <p className="label">{CONFIDENCE_LABEL[location.confidence]}</p>
            <h3 className="after-map__title">{location.name}</h3>
            {location.biblicalName && location.biblicalName !== location.name ? (
              <p className="after-map__douay">In the text: “{location.biblicalName}”</p>
            ) : null}
            <p className="after-map__region">{location.region}</p>
            <p className="after-map__body">{location.description}</p>

            <p className="after-map__note">{location.confidenceNote}</p>

            <p className="label">Scripture</p>
            <ul className="after-map__refs">
              {location.scripture.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ul>

            {location.characters.length ? (
              <>
                <p className="label">Connected to</p>
                <p className="after-map__characters">{location.characters.join(' · ')}</p>
              </>
            ) : null}

            {location.stories.length ? (
              <>
                <p className="label">In this experience</p>
                <div className="after-map__stories">
                  {location.stories.map((story) => (
                    <button
                      key={story.chapter}
                      type="button"
                      className="c-link"
                      onClick={() => {
                        focusLocation(null)
                        openPanel('none')
                        goToChapter(story.chapter)
                      }}
                    >
                      {story.label} →
                    </button>
                  ))}
                </div>
              </>
            ) : null}
          </>
        ) : (
          <>
            <p className="label">The world of Genesis 4–11</p>
            <h3 className="after-map__title">An atlas, not a survey</h3>
            <p className="after-map__body">
              Nine places from the first eleven chapters of Genesis. Select a marker to read what
              the text says about it, and what is not known.
            </p>
            <p className="after-map__note">
              The map is a schematic. No precise coordinates are claimed, and uncertain places are
              labelled as uncertain or as traditional associations.
            </p>
            <ul className="after-map__legend">
              {(Object.keys(CONFIDENCE_LABEL) as MapConfidence[]).map((kind) => (
                <li key={kind}>
                  <span className="after-map__dot" style={{ background: CONFIDENCE_TONE[kind] }} />
                  {CONFIDENCE_LABEL[kind]}
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>
    </div>
  )
}
