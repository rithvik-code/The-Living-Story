import { motion } from 'framer-motion'
import { patchWorld, setExplore } from '../../lib/jacob/jacobStore'

const STEPS = [
  { title: 'Walk', body: 'Use W, A, S and D — or the pad on a touch screen. Hold Shift to walk faster.' },
  { title: 'Look', body: 'Drag with the mouse or a finger. The land is around you, not in front of you.' },
  { title: 'Discover', body: 'Rings of light mark people, wells, stones and towns. Touch one to read.' },
  { title: 'Leave', body: 'Press Escape at any time to return to the story. Nothing is lost.' },
]

/** A short, calm introduction to exploration. */
export function JacobTutorial() {
  return (
    <motion.div
      className="jacob-tutorial"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="jacob-tutorial-title"
    >
      <div className="jacob-tutorial__panel">
        <p className="day__eyebrow">Walking in the land</p>
        <h2 className="jacob-tutorial__title" id="jacob-tutorial-title">
          Four small things to know.
        </h2>

        <ol className="jacob-tutorial__list">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="jacob-tutorial__num">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="jacob-tutorial__actions">
          <button
            type="button"
            className="cta"
            onClick={() => patchWorld({ tutorial: false })}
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
