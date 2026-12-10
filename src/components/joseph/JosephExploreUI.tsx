import { useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { JOSEPH_DISCOVERY_BY_ID } from '../../data/joseph'
import { JOSEPH_PROFILES } from '../../data/josephPeople'
import { worldUI, walkInput, hoverStore, patchWorld, setExplore } from '../../lib/joseph/josephStore'
import { worldAudio } from '../../lib/audio/worldAudio'

/** The exploration interface: crosshair, contextual label, touch pad. */
export function JosephExploreUI() {
  const hovered = useSyncExternalStore(hoverStore.subscribe, hoverStore.get, hoverStore.get)
  const state = useSyncExternalStore(worldUI.subscribe, worldUI.get, worldUI.get)
  const discovery = hovered ? JOSEPH_DISCOVERY_BY_ID[hovered] : null
  const profile = hovered && hovered in JOSEPH_PROFILES ? JOSEPH_PROFILES[hovered as keyof typeof JOSEPH_PROFILES] : null
  const label = discovery?.title ?? profile?.name ?? null

  const press = (key: 'forward' | 'right', value: number) => () => {
    walkInput[key] = value
  }

  return (
    <div className="joseph-explore" data-hidden={!state.chrome}>
      <div className="joseph-crosshair" aria-hidden="true">
        <span className="joseph-crosshair__dot" />
        <span className="joseph-crosshair__ring" />
      </div>

      <AnimatePresence>
        {label ? (
          <motion.p
            className="joseph-hover"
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

      <p className="joseph-explore__hint">Drag to look · WASD to walk · Click a light to discover</p>

      <div className="joseph-pad" aria-label="Walking controls">
        <button
          type="button"
          className="joseph-pad__btn joseph-pad__btn--up"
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
          className="joseph-pad__btn joseph-pad__btn--left"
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
          className="joseph-pad__btn joseph-pad__btn--down"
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
          className="joseph-pad__btn joseph-pad__btn--right"
          aria-label="Step right"
          onPointerDown={press('right', 1)}
          onPointerUp={press('right', 0)}
          onPointerLeave={press('right', 0)}
          onPointerCancel={press('right', 0)}
        >
          →
        </button>
      </div>

      <div className="joseph-explore__actions">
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
        <button type="button" className="c-btn" onClick={() => patchWorld({ panel: 'genealogy' })}>
          Judah’s line
        </button>
      </div>
    </div>
  )
}
