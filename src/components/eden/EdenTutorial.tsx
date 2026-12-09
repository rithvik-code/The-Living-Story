import { motion } from 'framer-motion'
import { patchEden, setExplore } from '../../lib/eden/edenStore'

const STEPS = [
  {
    title: 'Walk',
    body: 'Use W, A, S and D — or the pad on a touch screen. Hold Shift to walk faster.',
  },
  {
    title: 'Look',
    body: 'Drag with the mouse or a finger. The garden is around you, not in front of you.',
  },
  {
    title: 'Discover',
    body: 'Small rings of light mark the trees, the river and the living creatures. Touch one to read.',
  },
  {
    title: 'Leave',
    body: 'Press Escape at any time to return to the story. Nothing is lost.',
  },
]

/** A short, calm introduction to exploration. */
export function EdenTutorial() {
  return (
    <motion.div
      className="eden-tutorial"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="eden-tutorial-title"
    >
      <div className="eden-tutorial__panel">
        <p className="day__eyebrow">Walking in the garden</p>
        <h2 className="eden-tutorial__title" id="eden-tutorial-title">
          Four small things to know.
        </h2>

        <ol className="eden-tutorial__list">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="eden-tutorial__num">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="eden-tutorial__actions">
          <button
            type="button"
            className="cta"
            onClick={() => patchEden({ tutorial: false })}
            data-cursor="Begin walking"
          >
            <span className="cta__dot" aria-hidden="true" />
            Begin walking
          </button>
          <button type="button" className="c-link" onClick={() => setExplore(false)}>
            Return to the story
          </button>
        </div>
      </div>
    </motion.div>
  )
}
