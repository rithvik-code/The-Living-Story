import { useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { discoveryStore, closeDiscovery, currentDiscovery } from '../../lib/abraham/abrahamStore'
import { worldAudio } from '../../lib/audio/worldAudio'

/** What the visitor finds when they touch a light in the world. */
export function AbrahamInspectCard() {
  useSyncExternalStore(discoveryStore.subscribe, discoveryStore.get, discoveryStore.get)
  const item = currentDiscovery()

  return (
    <AnimatePresence>
      {item ? (
        <motion.aside
          className="inspect panel abraham-discovery"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.24, 1] }}
          role="dialog"
          aria-live="polite"
          aria-label={item.title}
        >
          <p className="inspect__eyebrow">A discovery in this world</p>
          <h3 className="inspect__title">{item.title}</h3>
          <p className="inspect__ref">{item.reference}</p>
          {item.verse ? (
            <blockquote className="abraham-discovery__verse">
              “{item.verse}”
              <cite>{item.reference} · Douay–Rheims</cite>
            </blockquote>
          ) : null}
          <p className="inspect__body">{item.body}</p>
          {item.catechism ? <p className="abraham-discovery__ccc">{item.catechism}</p> : null}
          <button
            type="button"
            className="inspect__close"
            onClick={() => {
              closeDiscovery()
              worldAudio.cue('select')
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
