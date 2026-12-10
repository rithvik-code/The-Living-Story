import { useState } from 'react'
import {
  CONFIDENCE_LABEL,
  GENESIS_PLACES,
  GENESIS_PLACE_BY_ID,
  GENESIS_ROUTES,
  GENESIS_STORY_BY_ID,
  type GenesisPlace,
  type PlaceConfidence,
} from '../../data/genesisIndex'
import { openReading } from '../../lib/genesis/genesisStore'

const CONFIDENCE_COLOR: Record<PlaceConfidence, string> = {
  supported: '#e3c98f',
  traditional: '#c8a154',
  uncertain: '#b8a48a',
  artistic: '#8f7238',
}

const routePoints = (route: (typeof GENESIS_ROUTES)[number]) =>
  route.places
    .map((id) => GENESIS_PLACE_BY_ID[id])
    .filter((place): place is GenesisPlace => Boolean(place))
    .map((place) => `${place.point.x},${place.point.y}`)

export function GenesisWorldMap() {
  const [routeId, setRouteId] = useState<string>('abraham')
  const [placeId, setPlaceId] = useState<string>('hebron')
  const route = GENESIS_ROUTES.find((item) => item.id === routeId) ?? GENESIS_ROUTES[0]
  const place = GENESIS_PLACE_BY_ID[placeId] ?? GENESIS_PLACES[0]
  const routeSet = new Set(route.places)

  return (
    <div className="gx-map">
      <div className="gx-map__main">
        <div className="gx-map__canvas">
          <svg viewBox="0 0 100 72" role="img" aria-label="Schematic map of the places of Genesis">
            <defs>
              <pattern id="gx-grid" width="5" height="5" patternUnits="userSpaceOnUse">
                <path d="M 5 0 L 0 0 0 5" fill="none" stroke="rgba(241,233,216,0.06)" strokeWidth="0.15" />
              </pattern>
              <radialGradient id="gx-land" cx="45%" cy="45%" r="60%">
                <stop offset="0%" stopColor="rgba(200,161,84,0.14)" />
                <stop offset="100%" stopColor="rgba(200,161,84,0)" />
              </radialGradient>
            </defs>
            <rect width="100" height="72" fill="url(#gx-grid)" />
            <ellipse cx="42" cy="40" rx="42" ry="30" fill="url(#gx-land)" />

            <path
              className="gx-map__coast"
              d="M 6 20 C 14 26, 18 34, 20 44 C 22 52, 26 60, 30 68"
              fill="none"
            />
            <path
              className="gx-map__river"
              d="M 44 18 C 46 26, 42 34, 43 42 C 44 50, 40 58, 42 66"
              fill="none"
            />
            <path
              className="gx-map__river"
              d="M 45 66 C 48 62, 54 60, 58 62"
              fill="none"
            />

            {GENESIS_ROUTES.map((item) => {
              const active = item.id === route.id
              const points = routePoints(item)
              if (points.length < 2) return null
              return (
                <polyline
                  key={item.id}
                  className="gx-map__route"
                  data-active={active}
                  points={points.join(' ')}
                />
              )
            })}

            {GENESIS_PLACES.map((item) => {
              const onRoute = routeSet.has(item.id)
              const selected = item.id === place.id
              return (
                <g
                  key={item.id}
                  className="gx-map__pin"
                  data-on={onRoute}
                  data-selected={selected}
                  onClick={() => setPlaceId(item.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.name}. ${CONFIDENCE_LABEL[item.confidence]}.`}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setPlaceId(item.id)
                    }
                  }}
                >
                  <circle cx={item.point.x} cy={item.point.y * 0.72} r={3.2} fill="transparent" />
                  <circle
                    cx={item.point.x}
                    cy={item.point.y * 0.72}
                    r={selected ? 1.7 : onRoute ? 1.25 : 0.9}
                    fill={CONFIDENCE_COLOR[item.confidence]}
                    stroke={selected ? 'rgba(253,251,244,0.9)' : 'rgba(6,6,10,0.7)'}
                    strokeWidth={selected ? 0.5 : 0.25}
                  />
                  <text
                    x={item.point.x + 1.8}
                    y={item.point.y * 0.72 + 0.9}
                    className="gx-map__label"
                    data-on={onRoute}
                    data-selected={selected}
                  >
                    {item.name}
                  </text>
                </g>
              )
            })}
          </svg>
          <p className="gx-map__scale">
            Schematic only. Positions are relative, not coordinates, and the map is not to scale.
          </p>
        </div>

        <aside className="gx-map__detail" aria-live="polite">
          <p className="gx-eyebrow">{route.name}</p>
          <h3 className="gx-h3">{route.person}</h3>
          <p className="gx-body">{route.note}</p>
          <p className="gx-map__ref">{route.reference}</p>

          <p className="gx-person-detail__label">The route</p>
          <ol className="gx-map__steps">
            {route.places.map((id, index) => {
              const step = GENESIS_PLACE_BY_ID[id]
              return (
                <li key={`${id}-${index}`}>
                  <button
                    type="button"
                    className="gx-link"
                    onClick={() => setPlaceId(id)}
                    data-selected={id === place.id}
                  >
                    {step?.name ?? id}
                  </button>
                  {step ? <span>{CONFIDENCE_LABEL[step.confidence]}</span> : null}
                </li>
              )
            })}
          </ol>
        </aside>
      </div>

      <div className="gx-map__routes" role="group" aria-label="Journeys">
        {GENESIS_ROUTES.map((item) => (
          <button
            key={item.id}
            type="button"
            className="gx-route"
            data-active={item.id === route.id}
            aria-pressed={item.id === route.id}
            onClick={() => setRouteId(item.id)}
          >
            <span className="gx-route__name">{item.name}</span>
            <span className="gx-route__ref">{item.reference}</span>
          </button>
        ))}
      </div>

      <div className="gx-map__place">
        <div>
          <p className="gx-eyebrow">{place.kind} · {place.region}</p>
          <h3 className="gx-h3">{place.name}</h3>
          {place.douay ? <p className="gx-map__douay">Douay–Rheims: {place.douay}</p> : null}
          <p className="gx-body">{place.description}</p>
          <p className="gx-map__confidence" data-confidence={place.confidence}>
            <strong>{CONFIDENCE_LABEL[place.confidence]}</strong> — {place.confidenceNote}
          </p>
        </div>
        <div>
          <p className="gx-person-detail__label">Scripture</p>
          <ul className="gx-map__scripture">
            {place.scripture.map((reference) => (
              <li key={reference}>{reference}</li>
            ))}
          </ul>
          <p className="gx-person-detail__label">Read it</p>
          <div className="gx-chiprow">
            {place.stories.map((id) => {
              const story = GENESIS_STORY_BY_ID[id]
              if (!story) return null
              const chapter = place.scripture[0]?.match(/Genesis (\d+)/)?.[1]
              return (
                <button
                  key={`${id}-${chapter}`}
                  type="button"
                  className="gx-chip gx-chip--small"
                  onClick={() => openReading(Number(chapter ?? story.chapters[0]))}
                >
                  {story.title}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="gx-map__legend">
        {(['supported', 'traditional', 'uncertain'] as PlaceConfidence[]).map((key) => (
          <span key={key} data-confidence={key}>
            <i style={{ background: CONFIDENCE_COLOR[key] }} /> {CONFIDENCE_LABEL[key]}
          </span>
        ))}
      </div>
    </div>
  )
}
