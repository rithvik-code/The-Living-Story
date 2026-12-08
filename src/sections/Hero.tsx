import { motion } from 'framer-motion'
import { useReducedMotion } from '../lib/hooks/useReducedMotion'
import { useAudio } from '../lib/audio/AudioProvider'
import { scrollToSection } from '../lib/scroll/ScrollProvider'

const line = {
  hidden: { y: '108%' },
  show: (delay: number) => ({
    y: '0%',
    transition: { duration: 1.35, delay, ease: [0.22, 0.61, 0.24, 1] as const },
  }),
}

/**
 * The threshold. Title, one line of scripture, the seal below it.
 * Nothing else — the world holds the rest.
 */
export function Hero() {
  const reduced = useReducedMotion()
  const audio = useAudio()

  const begin = () => {
    audio.play('transition')
    scrollToSection('foundations')
  }

  return (
    <section className="hero" id="threshold" data-section="threshold" aria-labelledby="hero-title">
      <div className="hero__inner">
        <motion.p
          className="eyebrow hero__eyebrow"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9 }}
        >
          Part One · The Foundation
        </motion.p>

        <h1 className="hero__title" id="hero-title">
          <span className="hero__title-line hero__title-line--first">
            <motion.span custom={1.05} variants={line} initial={reduced ? false : 'hidden'} animate="show">
              A Living Scripture
            </motion.span>
          </span>
          <span className="hero__title-line hero__title-line--second">
            <motion.span
              custom={1.18}
              variants={line}
              initial={reduced ? false : 'hidden'}
              animate="show"
              className="gold-text"
            >
              The Living Story
            </motion.span>
          </span>
          <span className="hero__title-line hero__title-line--third">
            <motion.span
              custom={1.42}
              variants={line}
              initial={reduced ? false : 'hidden'}
              animate="show"
            >
              from Genesis to the Apocalypse
            </motion.span>
          </span>
        </h1>

        <motion.p
          className="hero__lede panel"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.65 }}
        >
          Step into a living universe of stone, gold and gathered light. The
          Scriptures are not a museum here. They are a place you can enter.
        </motion.p>

        <button
          type="button"
          className="cta panel hero__enter"
          onClick={begin}
          data-cursor="Enter"
          aria-label="Enter the first chapter"
        >
          <span className="cta__dot" aria-hidden="true" />
          Enter the story
        </button>

        <motion.div
          className="hero__seal-note"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 2.1 }}
        >
          <span>Touch the seal</span>
        </motion.div>
      </div>

    </section>
  )
}
