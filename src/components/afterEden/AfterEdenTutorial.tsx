import { motion } from 'framer-motion'
import { patchWorld, setExplore } from '../../lib/afterEden/afterEdenStore'

const STEPS = [
  { title: 'Walk', body: 'Use W, A, S and D — or the pad on a touch screen. Hold Shift to walk faster.' },
  { title: 'Look', body: 'Drag with the mouse or a finger. The world is around you, not in front of you.' },
  { title: 'Discover', body: 'Rings of light mark altars, the ark, the tower and the people. Touch one to read.' },
  { title: 'Leave', body: 'Press Escape at any time to return to the story. Nothing is lost.' },
]

/** A short, calm introduction to exploration. */
export function AfterEdenTutorial() {
  return (
    <motion.div
      className="after-tutorial"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="after-tutorial-title"
    >
      <div className="after-tutorial__panel">
        <p className="day__eyebrow">Walking in the world</p>
        <h2 className="after-tutorial__title" id="after-tutorial-title">
          Four small things to know.
        </h2>

        <ol className="after-tutorial__list">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="after-tutorial__num">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="after-tutorial__actions">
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
