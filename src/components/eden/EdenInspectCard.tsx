import { useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { discoveryStore, closeDiscovery, currentDiscovery } from '../../lib/eden/edenStore'
import { gardenAudio } from '../../lib/audio/gardenAudio'

/** What the visitor finds when they touch a light in the garden. */
export function EdenInspectCard() {
  useSyncExternalStore(discoveryStore.subscribe, discoveryStore.get, discoveryStore.get)
  const item = currentDiscovery()

  return (
    <AnimatePresence>
      {item ? (
        <motion.aside
          className="inspect panel eden-discovery"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.24, 1] }}
          role="dialog"
          aria-live="polite"
          aria-label={item.title}
        >
          <p className="inspect__eyebrow">A discovery in the garden</p>
          <h3 className="inspect__title">{item.title}</h3>
          <p className="inspect__ref">{item.reference}</p>
          <p className="inspect__body">{item.body}</p>
          {item.catechism ? (
            <p className="eden-discovery__ccc">{item.catechism}</p>
          ) : null}
          <button
            type="button"
            className="inspect__close"
            onClick={() => {
              closeDiscovery()
              gardenAudio.cue('select')
            }}
            data-cursor="Close"
          >
            Close
          </button>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  )
}
