import { useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { DISCOVERY_BY_ID } from '../../data/eden'
import { edenUI, exploreInput, hoverStore, patchEden, setExplore } from '../../lib/eden/edenStore'
import { gardenAudio } from '../../lib/audio/gardenAudio'

/** The exploration interface: crosshair, contextual label, touch pad. */
export function EdenExploreUI() {
  const hovered = useSyncExternalStore(hoverStore.subscribe, hoverStore.get, hoverStore.get)
  const state = useSyncExternalStore(edenUI.subscribe, edenUI.get, edenUI.get)
  const label = hovered ? DISCOVERY_BY_ID[hovered]?.title ?? null : null

  const press = (key: 'forward' | 'right', value: number) => () => {
    exploreInput[key] = value
  }

  return (
    <div className="eden-explore" data-hidden={!state.chrome}>
      <div className="eden-crosshair" aria-hidden="true">
        <span className="eden-crosshair__dot" />
        <span className="eden-crosshair__ring" />
      </div>

      <AnimatePresence>
        {label ? (
          <motion.p
            className="eden-hover"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.25 }}
          >
            <span>Touch to discover</span>
            {label}
          </motion.p>
        ) : null}
      </AnimatePresence>

      <p className="eden-explore__hint">
        Drag to look · WASD to walk · Click a light to discover
      </p>

      <div className="eden-pad" aria-label="Walking controls">
        <button
          type="button"
          className="eden-pad__btn eden-pad__btn--up"
          aria-label="Walk forward"
          onPointerDown={press('forward', 1)}
          onPointerUp={press('forward', 0)}
          onPointerLeave={press('forward', 0)}
          onPointerCancel={press('forward', 0)}
        >
          ↑
        </button>
        <button
          type="button"
          className="eden-pad__btn eden-pad__btn--left"
          aria-label="Step left"
          onPointerDown={press('right', -1)}
          onPointerUp={press('right', 0)}
          onPointerLeave={press('right', 0)}
          onPointerCancel={press('right', 0)}
        >
          ←
        </button>
        <button
          type="button"
          className="eden-pad__btn eden-pad__btn--down"
          aria-label="Walk back"
          onPointerDown={press('forward', -1)}
          onPointerUp={press('forward', 0)}
          onPointerLeave={press('forward', 0)}
          onPointerCancel={press('forward', 0)}
        >
          ↓
        </button>
        <button
          type="button"
          className="eden-pad__btn eden-pad__btn--right"
          aria-label="Step right"
          onPointerDown={press('right', 1)}
          onPointerUp={press('right', 0)}
          onPointerLeave={press('right', 0)}
          onPointerCancel={press('right', 0)}
        >
          →
        </button>
      </div>

      <div className="eden-explore__actions">
        <button
          type="button"
          className="c-btn"
          onClick={() => {
            exploreInput.run = !exploreInput.run
          }}
          aria-pressed={exploreInput.run}
        >
          Run
        </button>
        <button
          type="button"
          className="c-btn"
          onClick={() => {
            gardenAudio.cue('transition')
            setExplore(false)
          }}
        >
          Leave the garden
        </button>
        <button type="button" className="c-btn" onClick={() => patchEden({ panel: 'timeline' })}>
          Timeline
        </button>
      </div>
    </div>
  )
}
