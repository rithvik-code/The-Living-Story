import { useSyncExternalStore } from 'react'
import {
  JOSEPH_JOURNEY,
  JOSEPH_LOCATION_BY_ID,
  CONFIDENCE_LABEL,
  type LocationConfidence,
} from '../../data/josephPeople'
import {
  journeyStore,
  focusJourney,
  mapStore,
  focusLocation,
  openPanel,
} from '../../lib/joseph/josephStore'
import { goToChapter } from '../../lib/joseph/josephControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const TONE: Record<LocationConfidence, string> = {
  supported: '#e9d7ae',
  traditional: '#d8b98a',
  uncertain: '#b8a98f',
  artistic: '#9fb0b4',
}

const ORDER: LocationConfidence[] = ['supported', 'traditional', 'uncertain', 'artistic']

/**
 * A schematic map, not a survey. The line follows the narrative order and
 * each place carries the confidence of its identification.
 */
export function JosephJourneyMap() {
  const step = useSyncExternalStore(journeyStore.subscribe, journeyStore.get, journeyStore.get)
  const selectedLocation = useSyncExternalStore(mapStore.subscribe, mapStore.get, mapStore.get)
  const current = JOSEPH_JOURNEY[Math.min(JOSEPH_JOURNEY.length - 1, Math.max(0, step))]
  const place = JOSEPH_LOCATION_BY_ID[current.location]
  const selected = selectedLocation ? JOSEPH_LOCATION_BY_ID[selectedLocation] : null
  const shown = selected ?? place

  return (
    <div className="joseph-journey">
      <div className="joseph-journey__map">
        <svg viewBox="0 0 100 72" role="img" aria-label="Schematic map of the journey of Joseph">
          <defs>
            <linearGradient id="joseph-sea" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#31494c" />
              <stop offset="100%" stopColor="#22363a" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="100" height="72" fill="#141a1c" />
          <path d="M0 30 C18 26 30 34 44 32 C56 30 64 34 76 30 L100 34 L100 72 L0 72 Z" fill="#2a2c22" opacity="0.75" />
          <path d="M10 52 C22 46 34 50 46 44 C58 39 70 46 84 42" fill="none" stroke="#3a4a4c" strokeWidth="7" opacity="0.55" />
          <text x="8" y="60" className="joseph-journey__sea">EGYPT</text>
          <text x="50" y="22" className="joseph-journey__sea">CANAAN</text>

          <polyline
            points={JOSEPH_JOURNEY.map((entry) => {
              const location = JOSEPH_LOCATION_BY_ID[entry.location]
              return location ? `${location.point.x},${location.point.y}` : ''
            })
              .filter(Boolean)
              .join(' ')}
            fill="none"
            stroke="#c9a86a"
            strokeWidth="0.6"
            strokeDasharray="1.6 1.4"
            opacity="0.8"
          />

          {Object.values(JOSEPH_LOCATION_BY_ID).map((location) => (
            <g key={location.id}>
              <circle
                cx={location.point.x}
                cy={location.point.y}
                r={selectedLocation === location.id ? 1.5 : 0.9}
                fill={TONE[location.confidence]}
                stroke={selectedLocation === location.id ? '#fff2d4' : '#1a1a16'}
                strokeWidth="0.25"
                onClick={() => {
                  worldAudio.cue('hover')
                  focusLocation(location.id)
                }}
                style={{ cursor: 'pointer' }}
              />
              <text
                x={location.point.x + 1.4}
                y={location.point.y + 0.8}
                className="joseph-journey__label"
                data-active={selectedLocation === location.id}
              >
                {location.name}
              </text>
            </g>
          ))}

          {JOSEPH_JOURNEY.map((entry) => {
            const location = JOSEPH_LOCATION_BY_ID[entry.location]
            if (!location) return null
            return (
              <text
                key={`${entry.order}-${entry.location}`}
                x={location.point.x - 1.6}
                y={location.point.y - 1.2}
                className="joseph-journey__num"
              >
                {entry.order}
              </text>
            )
          })}
        </svg>
      </div>

      <div className="joseph-journey__legend">
        {ORDER.map((kind) => (
          <span key={kind}>
            <i style={{ background: TONE[kind] }} />
            {CONFIDENCE_LABEL[kind]}
          </span>
        ))}
      </div>

      <div className="joseph-journey__steps" role="group" aria-label="Journey steps">
        {JOSEPH_JOURNEY.map((entry) => (
          <button
            key={entry.order}
            type="button"
            className="joseph-journey__step"
            data-active={entry.order === current.order}
            onClick={() => {
              worldAudio.cue('hover')
              focusJourney(entry.order - 1)
              focusLocation(entry.location)
            }}
          >
            <span>{String(entry.order).padStart(2, '0')}</span>
            {entry.label}
          </button>
        ))}
      </div>

      {shown ? (
        <div className="joseph-journey__detail" role="region" aria-live="polite">
          <p className="label">{CONFIDENCE_LABEL[shown.confidence]}</p>
          <h3>{shown.name}</h3>
          <p className="joseph-journey__ref">{shown.scripture.join(' · ')}</p>
          <p>{shown.description}</p>
          <p className="c-panel__note">{shown.confidenceNote}</p>
          <div className="joseph-journey__actions">
            <button
              type="button"
              className="c-link"
              onClick={() => {
                const story = shown.stories[0]
                if (story) goToChapter(story.chapter)
              }}
            >
              Go to this scene →
            </button>
            <button type="button" className="c-link" onClick={() => openPanel('family')}>
              The people here
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
