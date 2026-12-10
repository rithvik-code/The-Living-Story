import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { GENESIS_MOVEMENTS } from '../../data/genesisIndex'
import { endMovement } from '../../lib/genesis/genesisStore'

/**
 * A short transition between movements. The destination is a real route; the
 * veil only holds the eye for a moment before the page changes.
 */
export function GenesisTransition({ id }: { id: string }) {
  const movement = GENESIS_MOVEMENTS.find((item) => item.id === id)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!movement) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') endMovement()
    }
    window.addEventListener('keydown', onKey)

    const timer = window.setTimeout(
      () => {
        window.location.hash = movement.route.replace('#', '')
      },
      reduced ? 150 : 1250,
    )
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [movement, reduced])

  if (!movement) return null

  return (
    <motion.div
      className="gx-transition"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0.1 : 0.55 }}
      role="dialog"
      aria-modal="true"
      aria-label={`Entering ${movement.title}`}
      style={{ ['--gx-accent' as string]: movement.accent }}
    >
      <div className="gx-transition__inner">
        <p className="gx-transition__numeral">{movement.numeral}</p>
        <p className="gx-eyebrow">{movement.bookRange}</p>
        <h2 className="gx-transition__title">{movement.title}</h2>
        <p className="gx-transition__sub">{movement.subtitle}</p>
        <div className="gx-transition__bar" aria-hidden="true">
          <span />
        </div>
        <div className="gx-transition__actions">
          <a className="gx-btn gx-btn--gold" href={movement.route}>
            Enter now
          </a>
          <button type="button" className="gx-btn gx-btn--quiet" onClick={endMovement}>
            Stay in the index
          </button>
        </div>
      </div>
    </motion.div>
  )
}
