import { useSyncExternalStore } from 'react'
import {
  EXODUS_JOURNEY,
  EXODUS_LOCATION_BY_ID,
  CONFIDENCE_LABEL,
  type LocationConfidence,
} from '../../data/exodusPeople'
import {
  journeyStore,
  focusJourney,
  mapStore,
  focusLocation,
  openPanel,
} from '../../lib/exodus/exodusStore'
import { goToChapter } from '../../lib/exodus/exodusControls'
import { worldAudio } from '../../lib/audio/worldAudio'

const TONE: Record<LocationConfidence, string> = {
  biblical: '#e9d7ae',
  traditional: '#d8b98a',
  proposed: '#c9b18a',
  uncertain: '#b8a98f',
  artistic: '#9fb0b4',
}

const ORDER: LocationConfidence[] = ['biblical', 'traditional', 'proposed', 'uncertain', 'artistic']

/**
 * A schematic map, not a survey. The line follows the narrative order and
 * each place carries the confidence of its identification. Only the journey
 * of Exodus 1–6 is drawn; the wilderness route belongs to a later part.
 */
export function ExodusJourneyMap() {
  const step = useSyncExternalStore(journeyStore.subscribe, journeyStore.get, journeyStore.get)
  const selectedLocation = useSyncExternalStore(mapStore.subscribe, mapStore.get, mapStore.get)
  const current = EXODUS_JOURNEY[Math.min(EXODUS_JOURNEY.length - 1, Math.max(0, step))]
  const place = EXODUS_LOCATION_BY_ID[current.location]
  const selected = selectedLocation ? EXODUS_LOCATION_BY_ID[selectedLocation] : null
  const shown = selected ?? place

  return (
    <div className="exodus-journey">
      <div className="exodus-journey__map">
        <svg viewBox="0 0 100 72" role="img" aria-label="Schematic map of the journey of Moses in Exodus 1–6">
          <defs>
            <linearGradient id="exodus-sea" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#31494c" />
              <stop offset="100%" stopColor="#22363a" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="100" height="72" fill="#141a1c" />
          <path d="M0 42 C16 44 26 38 38 44 C50 50 58 46 68 50 L72 72 L0 72 Z" fill="#2a2c22" opacity="0.75" />
          <path d="M62 0 L66 22 L60 48 L70 72 L100 72 L100 0 Z" fill="#22281e" opacity="0.5" />
          <path d="M74 6 C70 24 78 40 74 60 L86 70" fill="none" stroke="#3a4a4c" strokeWidth="4" opacity="0.5" />
          <text x="8" y="62" className="exodus-journey__sea">EGYPT</text>
          <text x="60" y="16" className="exodus-journey__sea">MADIAN</text>
          <text x="84" y="40" className="exodus-journey__sea">HOREB</text>

          <polyline
            points={EXODUS_JOURNEY.map((entry) => {
              const location = EXODUS_LOCATION_BY_ID[entry.location]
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

          {Object.values(EXODUS_LOCATION_BY_ID).map((location) => (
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
                className="exodus-journey__label"
                data-active={selectedLocation === location.id}
              >
                {location.name}
              </text>
            </g>
          ))}

          {EXODUS_JOURNEY.map((entry) => {
            const location = EXODUS_LOCATION_BY_ID[entry.location]
            if (!location) return null
            return (
              <text
                key={`${entry.order}-${entry.location}`}
                x={location.point.x - 1.6}
                y={location.point.y - 1.2}
                className="exodus-journey__num"
              >
                {entry.order}
              </text>
            )
          })}
        </svg>
      </div>

      <div className="exodus-journey__legend">
        {ORDER.map((kind) => (
          <span key={kind}>
            <i style={{ background: TONE[kind] }} />
            {CONFIDENCE_LABEL[kind]}
          </span>
        ))}
      </div>

      <div className="exodus-journey__steps" role="group" aria-label="Journey steps">
        {EXODUS_JOURNEY.map((entry) => (
          <button
            key={entry.order}
            type="button"
            className="exodus-journey__step"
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
        <div className="exodus-journey__detail" role="region" aria-live="polite">
          <p className="label">{CONFIDENCE_LABEL[shown.confidence]}</p>
          <h3>{shown.name}</h3>
          <p className="exodus-journey__ref">{shown.scripture.join(' · ')}</p>
          <p>{shown.description}</p>
          <p className="c-panel__note">{shown.confidenceNote}</p>
          <div className="exodus-journey__actions">
            <button
              type="button"
              className="c-link"
              onClick={() => {
                const story = shown.stories[0]
                if (story) {
                  openPanel('none')
                  goToChapter(story.chapter)
                }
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
