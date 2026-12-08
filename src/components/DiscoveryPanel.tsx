import { useEffect, useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { discoveryStore, closeDiscovery } from '../lib/interaction/discoveryStore'
import { resetCursor } from '../lib/interaction/cursorStore'

/**
 * The answer to an interaction: a small, quiet revelation.
 * Focus is trapped lightly, escape closes, the world waits behind.
 */
export function DiscoveryPanel() {
  const discovery = useSyncExternalStore(discoveryStore.subscribe, discoveryStore.get, discoveryStore.get)

  useEffect(() => {
    if (!discovery) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDiscovery()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [discovery])

  return (
    <AnimatePresence>
      {discovery ? (
        <motion.div
          className="discovery"
          role="dialog"
          aria-modal="true"
          aria-labelledby="discovery-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.24, 1] }}
          onClick={() => {
            closeDiscovery()
            resetCursor()
          }}
        >
          <motion.div
            className="panel discovery__panel"
            initial={{ y: 26, opacity: 0, filter: 'blur(10px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 0.61, 0.24, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <p className="discovery__eyebrow" id="discovery-title">
              {discovery.eyebrow}
            </p>
            <p className="discovery__verse">{discovery.verse}</p>
            <p className="label" style={{ marginTop: '0.9rem' }}>
              {discovery.cite}
            </p>
            <p className="discovery__body">{discovery.body}</p>
            <button
              type="button"
              className="discovery__close"
              onClick={() => {
                closeDiscovery()
                resetCursor()
              }}
              autoFocus
              data-cursor="Close"
            >
              Return to the threshold
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
