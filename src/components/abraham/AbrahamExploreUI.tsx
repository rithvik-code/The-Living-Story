import { useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ABRAHAM_DISCOVERY_BY_ID } from '../../data/abraham'
import { ABRAHAM_PROFILES } from '../../data/abrahamPeople'
import { worldUI, walkInput, hoverStore, patchWorld, setExplore } from '../../lib/abraham/abrahamStore'
import { worldAudio } from '../../lib/audio/worldAudio'

/** The exploration interface: crosshair, contextual label, touch pad. */
export function AbrahamExploreUI() {
  const hovered = useSyncExternalStore(hoverStore.subscribe, hoverStore.get, hoverStore.get)
  const state = useSyncExternalStore(worldUI.subscribe, worldUI.get, worldUI.get)
  const discovery = hovered ? ABRAHAM_DISCOVERY_BY_ID[hovered] : null
  const profile = hovered && hovered in ABRAHAM_PROFILES ? ABRAHAM_PROFILES[hovered as keyof typeof ABRAHAM_PROFILES] : null
  const label = discovery?.title ?? profile?.name ?? null

  const press = (key: 'forward' | 'right', value: number) => () => {
    walkInput[key] = value
  }

  return (
    <div className="abraham-explore" data-hidden={!state.chrome}>
      <div className="abraham-crosshair" aria-hidden="true">
        <span className="abraham-crosshair__dot" />
        <span className="abraham-crosshair__ring" />
      </div>

      <AnimatePresence>
        {label ? (
          <motion.p
            className="abraham-hover"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.25 }}
          >
            <span>{profile ? 'Touch to meet' : 'Touch to discover'}</span>
            {label}
          </motion.p>
        ) : null}
      </AnimatePresence>

      <p className="abraham-explore__hint">Drag to look · WASD to walk · Click a light to discover</p>

      <div className="abraham-pad" aria-label="Walking controls">
        <button
          type="button"
          className="abraham-pad__btn abraham-pad__btn--up"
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
          className="abraham-pad__btn abraham-pad__btn--left"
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
          className="abraham-pad__btn abraham-pad__btn--down"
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
          className="abraham-pad__btn abraham-pad__btn--right"
          aria-label="Step right"
          onPointerDown={press('right', 1)}
          onPointerUp={press('right', 0)}
          onPointerLeave={press('right', 0)}
          onPointerCancel={press('right', 0)}
        >
          →
        </button>
      </div>

      <div className="abraham-explore__actions">
        <button
          type="button"
          className="c-btn"
          onClick={() => {
            walkInput.run = !walkInput.run
          }}
          aria-pressed={walkInput.run}
        >
          Run
        </button>
        <button
          type="button"
          className="c-btn"
          onClick={() => {
            worldAudio.cue('transition')
            setExplore(false)
          }}
        >
          Leave this place
        </button>
        <button type="button" className="c-btn" onClick={() => patchWorld({ panel: 'timeline' })}>
          Timeline
        </button>
        <button type="button" className="c-btn" onClick={() => patchWorld({ panel: 'map' })}>
          Map
        </button>
        <button type="button" className="c-btn" onClick={() => patchWorld({ panel: 'family' })}>
          Family
        </button>
      </div>
    </div>
  )
}
