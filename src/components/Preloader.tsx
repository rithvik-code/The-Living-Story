import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * A short, deliberate opening. Not a fake loader — the type appears, then
 * the veil lifts onto the world.
 */
export function Preloader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setVisible(false), reduced ? 300 : 1750)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.65, 0.05, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="preloader__inner">
            <span className="preloader__mark">The Living Story</span>
            <span className="preloader__line">
              <span />
            </span>
            <span className="preloader__mark" style={{ color: 'var(--gold-dim)', fontSize: '0.55rem' }}>
              In the beginning
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
