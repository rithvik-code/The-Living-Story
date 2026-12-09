import { useRef, useState, useSyncExternalStore } from 'react'
import {
  JACOB_JOURNEY,
  JACOB_LOCATION_BY_ID,
  JACOB_LOCATIONS,
  CONFIDENCE_LABEL,
  JOURNEY_BY_LOCATION,
  type LocationConfidence,
} from '../../data/jacobPeople'
import {
  mapStore,
  focusLocation,
  journeyStore,
  focusJourney,
  openPanel,
} from '../../lib/jacob/jacobStore'
import { goToChapter } from '../../lib/jacob/jacobControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const TONE: Record<LocationConfidence, string> = {
  supported: '#e9d7ae',
  traditional: '#d8b98a',
  uncertain: '#b8a98f',
  artistic: '#9fb0b4',
}

const ORDER: LocationConfidence[] = ['supported', 'traditional', 'uncertain', 'artistic']

/**
 * Hand-placed label anchors. Several places sit within a few map units of one
 * another, so each name is offset away from its neighbours instead of always
 * sitting directly above the dot.
 */
const LABEL: Record<string, { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }> = {
  beersheba: { dx: 0, dy: 4.4, anchor: 'middle' },
  gerar: { dx: -2.4, dy: 0.7, anchor: 'end' },
  hebron: { dx: -2.4, dy: 2.4, anchor: 'end' },
  bethel: { dx: -2, dy: -2.4, anchor: 'end' },
  shechem: { dx: -2.2, dy: -1.4, anchor: 'end' },
  haran: { dx: -2.2, dy: -1.4, anchor: 'end' },
  'paddan-aram': { dx: -2.4, dy: -0.3, anchor: 'end' },
  mahanaim: { dx: 2.4, dy: -1.6, anchor: 'start' },
  jabbok: { dx: -2, dy: 3, anchor: 'end' },
  peniel: { dx: 2.4, dy: 1.6, anchor: 'start' },
  succoth: { dx: 2.4, dy: 3.6, anchor: 'start' },
  seir: { dx: 2.4, dy: -1, anchor: 'start' },
  edom: { dx: 2.6, dy: 1.8, anchor: 'start' },
}

/**
 * The journey of Isaac, Jacob and Esau on the project's schematic map.
 * Locations and the order of the narrative come from data, not from this
 * component.
 */
export function JacobJourneyMap() {
  const selected = useSyncExternalStore(mapStore.subscribe, mapStore.get, mapStore.get)
  const step = useSyncExternalStore(journeyStore.subscribe, journeyStore.get, journeyStore.get)
  const location = selected ? JACOB_LOCATION_BY_ID[selected] : null
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number } | null>(null)

  const route = JACOB_JOURNEY.reduce<Array<[number, number]>>((acc, entry) => {
    const point = JACOB_LOCATION_BY_ID[entry.location]
    if (!point) return acc
    const last = acc[acc.length - 1]
    if (!last || last[0] !== point.point.x || last[1] !== point.point.y) {
      acc.push([point.point.x, point.point.y])
    }
    return acc
  }, [])

  const activeStep = JACOB_JOURNEY[Math.min(JACOB_JOURNEY.length - 1, Math.max(0, step))]

  return (
    <div className="jacob-map">
      <div className="jacob-map__frame">
        <svg
          className="jacob-map__svg"
          viewBox="0 14 100 62"
          role="img"
          aria-label="Schematic map of the journeys of Isaac and Jacob, with confidence labels for each place"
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
            <radialGradient id="jacob-map-sand" cx="50%" cy="45%" r="70%">
              <stop offset="0%" stopColor="#b9a075" />
              <stop offset="60%" stopColor="#a08a62" />
              <stop offset="100%" stopColor="#7f6c4d" />
            </radialGradient>
            <linearGradient id="jacob-map-sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3f6068" />
              <stop offset="100%" stopColor="#2c4a52" />
            </linearGradient>
            <pattern id="jacob-map-dunes" width="3" height="1.4" patternUnits="userSpaceOnUse">
              <path d="M0 1 Q0.75 0.2 1.5 1 T3 1" fill="none" stroke="#8e7a56" strokeWidth="0.12" opacity="0.5" />
            </pattern>
          </defs>

          <g transform={`translate(${view.x / 8} ${view.y / 8}) translate(50 36) scale(${view.scale}) translate(-50 -36)`}>
            <rect x="-40" y="-30" width="180" height="140" fill="url(#jacob-map-sand)" />
            <rect x="-40" y="-30" width="180" height="140" fill="url(#jacob-map-dunes)" opacity="0.5" />

            {/* the great sea and the Dead Sea */}
            <path
              d="M-24 -2 C0 0 14 6 24 16 C32 24 28 32 14 34 C0 36 -10 28 -18 18 C-22 12 -26 4 -24 -2 Z"
              fill="url(#jacob-map-sea)"
              opacity="0.95"
            />
            <path d="M46 60 C50 57 54 58 55 62 C54 67 48 68 46 64 Z" fill="url(#jacob-map-sea)" opacity="0.9" />

            {/* the Euphrates and the Jordan */}
            <path d="M66 20 C64 28 62 34 60 40 C58 48 56 54 52 64" fill="none" stroke="#7fb0b4" strokeWidth="0.7" opacity="0.8" />
            <path d="M46 42 C47 48 47 54 46 60 C45.6 64 45 68 45 71" fill="none" stroke="#7fb0b4" strokeWidth="0.55" opacity="0.75" />

            {/* mountains */}
            {[
              [58, 30],
              [62, 27],
              [54, 32],
              [43, 21],
              [47, 18],
              [60, 62],
            ].map(([x, y], index) => (
              <path
                key={index}
                d={`M${x - 2} ${y + 1.6} L${x} ${y - 1.4} L${x + 2} ${y + 1.6} Z`}
                fill="#6f6149"
                opacity="0.85"
              />
            ))}

            {/* the journey, in narrative order */}
            <polyline
              points={route.map(([x, y]) => `${x},${y}`).join(' ')}
              fill="none"
              stroke="#ffe6b4"
              strokeWidth="0.4"
              strokeDasharray="1.1 0.9"
              opacity="0.75"
            />

            {JACOB_JOURNEY.map((entry) => {
              const point = JACOB_LOCATION_BY_ID[entry.location]
              if (!point) return null
              return (
                <g key={`step-${entry.order}`} transform={`translate(${point.point.x} ${point.point.y})`}>
                  <circle
                    r={activeStep?.order === entry.order ? 2.8 : 1.9}
                    fill={activeStep?.order === entry.order ? '#ffe6b4' : 'none'}
                    opacity={activeStep?.order === entry.order ? 0.26 : 0}
                  />
                  <circle r={0.5} fill="#ffe6b4" opacity={0.85} />
                </g>
              )
            })}

            {JACOB_LOCATIONS.map((item) => {
              const active = item.id === selected
              const label = LABEL[item.id] ?? { dx: 0, dy: -3.2, anchor: 'middle' as const }
              return (
                <g
                  key={item.id}
                  transform={`translate(${item.point.x} ${item.point.y})`}
                  className="jacob-map__marker"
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
                  <circle r={active ? 3.2 : 2.6} fill={TONE[item.confidence]} opacity={active ? 0.3 : 0.14} />
                  <circle
                    r={active ? 1.2 : 0.85}
                    fill={active ? '#fff4d8' : TONE[item.confidence]}
                    stroke="#2a2419"
                    strokeWidth="0.16"
                  />
                  <text
                    x={label.dx}
                    y={label.dy}
                    textAnchor={label.anchor}
                    fontSize="2"
                    fill={active ? '#fff6e0' : '#3a3122'}
                    stroke={active ? '#3a3122' : 'rgba(196, 176, 138, 0.85)'}
                    strokeWidth="0.28"
                    paintOrder="stroke"
                    style={{ fontFamily: 'var(--font-label, sans-serif)', letterSpacing: '0.04em' }}
                  >
                    {item.name}
                  </text>
                </g>
              )
            })}
          </g>
        </svg>

        <div className="jacob-map__controls">
          <button
            type="button"
            className="c-btn"
            onClick={() =>
              setView((current) => ({
                ...current,
                scale: Math.min(2.6, Number((current.scale * 1.25).toFixed(2))),
              }))
            }
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            type="button"
            className="c-btn"
            onClick={() =>
              setView((current) => ({
                ...current,
                scale: Math.max(1, Number((current.scale * 0.8).toFixed(2))),
              }))
            }
            aria-label="Zoom out"
          >
            −
          </button>
          <button type="button" className="c-btn" onClick={() => setView({ scale: 1, x: 0, y: 0 })}>
            Reset
          </button>
        </div>

        <p className="jacob-map__caption">
          Schematic map · positions composed for reading, not measured · drag to pan, scroll to zoom
        </p>
      </div>

      <aside className="jacob-map__detail" aria-live="polite">
        {location ? (
          <>
            <p className="label">{CONFIDENCE_LABEL[location.confidence]}</p>
            <h3 className="jacob-map__title">{location.name}</h3>
            {location.biblicalName && location.biblicalName !== location.name ? (
              <p className="jacob-map__douay">In the text: “{location.biblicalName}”</p>
            ) : null}
            <p className="jacob-map__region">{location.region}</p>
            <p className="jacob-map__body">{location.description}</p>
            <p className="jacob-map__note">{location.confidenceNote}</p>

            <p className="label">Scripture</p>
            <ul className="jacob-map__refs">
              {location.scripture.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ul>

            <p className="label">In the journey</p>
            <div className="jacob-map__stories">
              {(JOURNEY_BY_LOCATION[location.id] ??
                location.stories.map((story) => ({
                  order: 0,
                  location: location.id,
                  chapter: story.chapter,
                  label: story.label,
                  scripture: '',
                  note: '',
                }))
              ).map((entry) => (
                <button
                  key={`${entry.order}-${entry.chapter}`}
                  type="button"
                  className="c-link"
                  onClick={() => {
                    focusLocation(null)
                    openPanel('none')
                    goToChapter(entry.chapter)
                  }}
                >
                  {entry.label} · {entry.scripture} →
                </button>
              ))}
            </div>

            <p className="label">Connected to</p>
            <p className="jacob-map__characters">{location.characters.join(' · ')}</p>
          </>
        ) : (
          <>
            <p className="label">Journey mode</p>
            <h3 className="jacob-map__title">The road from Beersheba to Hebron</h3>
            <p className="jacob-map__body">
              Step through the narrative in order. Each place carries the confidence of its
              identification, and the stories it belongs to.
            </p>

            <ol className="jacob-map__journey">
              {JACOB_JOURNEY.map((entry, index) => (
                <li key={entry.order} data-active={index === step}>
                  <button
                    type="button"
                    className="jacob-map__step"
                    onClick={() => {
                      worldAudio.cue('select')
                      focusJourney(index)
                      focusLocation(entry.location)
                    }}
                  >
                    <span className="jacob-map__step-num">{String(entry.order).padStart(2, '0')}</span>
                    <span>
                      <strong>{entry.label}</strong>
                      <em>{entry.scripture}</em>
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            {activeStep ? (
              <div className="jacob-map__now">
                <p className="label">Step {String(activeStep.order).padStart(2, '0')}</p>
                <p>{activeStep.note}</p>
                <button
                  type="button"
                  className="c-link"
                  onClick={() => {
                    openPanel('none')
                    goToChapter(activeStep.chapter)
                  }}
                >
                  Open this chapter →
                </button>
              </div>
            ) : null}

            <ul className="jacob-map__legend">
              {ORDER.map((kind) => (
                <li key={kind}>
                  <span className="jacob-map__dot" style={{ background: TONE[kind] }} />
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
