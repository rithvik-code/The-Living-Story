import { useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { inspectStore, closeInspect } from '../../lib/creation/inspectStore'
import { resetCursor } from '../../lib/interaction/cursorStore'

/** A small card for objects the visitor touches in the world. */
export function InspectCard() {
  const item = useSyncExternalStore(inspectStore.subscribe, inspectStore.get, inspectStore.get)

  return (
    <AnimatePresence>
      {item ? (
        <motion.aside
          className="inspect panel"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.55, ease: [0.22, 0.61, 0.24, 1] }}
          role="dialog"
          aria-live="polite"
          aria-label={item.title}
        >
          <p className="inspect__eyebrow">In the world</p>
          <h3 className="inspect__title">{item.title}</h3>
          <p className="inspect__ref">{item.reference}</p>
          <p className="inspect__body">{item.body}</p>
          <button
            type="button"
            className="inspect__close"
            onClick={() => {
              closeInspect()
              resetCursor('scene')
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
