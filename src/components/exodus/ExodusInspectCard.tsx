import { useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  discoveryStore,
  closeDiscovery,
  currentDiscovery,
  openPanel,
} from '../../lib/exodus/exodusStore'
import { worldAudio } from '../../lib/audio/worldAudio'

/** What the visitor finds when they touch a light in the world. */
export function ExodusInspectCard() {
  useSyncExternalStore(discoveryStore.subscribe, discoveryStore.get, discoveryStore.get)
  const item = currentDiscovery()

  return (
    <AnimatePresence>
      {item ? (
        <motion.aside
          className="inspect panel exodus-discovery"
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
            <blockquote className="exodus-discovery__verse">
              “{item.verse}”
              <cite>{item.reference} · Douay–Rheims</cite>
            </blockquote>
          ) : null}

          <p className="inspect__body">{item.body}</p>

          {item.catechism ? <p className="exodus-discovery__ccc">In the Catechism · {item.catechism}</p> : null}

          <div className="inspect__actions">
            <button
              type="button"
              className="c-link"
              onClick={() => {
                worldAudio.cue('select')
                closeDiscovery()
              }}
            >
              Return to the story
            </button>
            <button
              type="button"
              className="c-link"
              onClick={() => {
                worldAudio.cue('select')
                closeDiscovery()
                openPanel('scripture')
              }}
            >
              Read the passage
            </button>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  )
}
