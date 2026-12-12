import { motion } from 'framer-motion'
import { patchWorld, setExplore } from '../../lib/exodus/exodusStore'

const STEPS = [
  { title: 'Walk', body: 'Use W, A, S and D — or the pad on a touch screen. Hold Shift to walk faster.' },
  { title: 'Look', body: 'Drag with the mouse or a finger. The world is around you, not in front of you.' },
  { title: 'Discover', body: 'Rings of light mark people, the river, the bush and the brick-yards. Touch one to read.' },
  { title: 'Leave', body: 'Press Escape at any time to return to the story. Nothing is lost.' },
]

/** A short, calm introduction to exploration. */
export function ExodusTutorial() {
  return (
    <motion.div
      className="exodus-tutorial"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="exodus-tutorial-title"
    >
      <div className="exodus-tutorial__panel">
        <p className="day__eyebrow">Walking in the story</p>
        <h2 className="exodus-tutorial__title" id="exodus-tutorial-title">
          Four small things to know.
        </h2>

        <ol className="exodus-tutorial__list">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="exodus-tutorial__num">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="exodus-tutorial__actions">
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
