import { useEffect, useSyncExternalStore } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CreationAudioProvider, useCreationAudio } from '../../lib/audio/CreationAudioProvider'
import { ScrollProvider } from '../../lib/scroll/ScrollProvider'
import { ScrollDirector } from '../../lib/creation/ScrollDirector'
import { uiStore, patchUI, setReading } from '../../lib/creation/uiStore'
import { creationAudio } from '../../lib/audio/creationAudio'
import { CREATION_DAYS, DAYS, OPENING } from '../../data/creation'
import { CinematicCursor } from '../CinematicCursor'
import { Atmosphere } from '../Atmosphere'
import { SceneStage } from './SceneStage'
import { CreationHUD } from './CreationHUD'
import { InspectCard } from './InspectCard'
import { ReadingMode } from './ReadingMode'
import { DaySection } from './DaySection'
import { scrollToDay } from './controls'
import { useReducedMotion } from '../../lib/hooks/useReducedMotion'
import '../../styles/creation.css'

const ALIGN: Array<'left' | 'right' | 'center'> = ['center', 'center', 'left', 'right', 'center', 'left', 'center', 'center']
const HINTS: Record<number, string> = {
  1: 'Move the cursor · the light answers',
  4: 'Touch the sun or the moon',
  5: 'Touch the whale',
  6: 'Touch the figures',
}

function Opening() {
  const audio = useCreationAudio()
  const reduced = useReducedMotion()

  const begin = async (withSound: boolean) => {
    if (withSound) await audio.start()
    creationAudio.cue('transition')
    patchUI({ started: true })
    scrollToDay(1)
  }

  return (
    <section className="creation-scene creation-scene--opening" id="day-0" data-day="0">
      <motion.div
        className="opening"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      >
        <p className="opening__eyebrow">Genesis 1 · The Creation</p>

        <h1 className="opening__title">
          {'IN THE BEGINNING'.split(' ').map((word, index) => (
            <span className="opening__word" key={`${word}-${index}`}>
              <motion.span
                initial={reduced ? false : { y: '115%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.6, delay: 0.7 + index * 0.22, ease: [0.22, 0.61, 0.24, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="opening__verse"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 2.4 }}
        >
          “{OPENING.quote}”
          <cite>Genesis 1:1 · Douay–Rheims</cite>
        </motion.p>

        <motion.div
          className="opening__actions"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 3 }}
        >
          <button type="button" className="cta" onClick={() => void begin(true)} data-cursor="Begin with sound">
            <span className="cta__dot" aria-hidden="true" />
            Begin the creation
          </button>
          <button type="button" className="c-link" onClick={() => void begin(false)}>
            Enter in silence
          </button>
        </motion.div>

        <motion.p
          className="opening__note"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 3.6 }}
        >
          Sound is optional and never autoplays. You can change it at any time.
        </motion.p>
      </motion.div>

      <div className="opening__scroll" aria-hidden="true">
        <span className="opening__scroll-line" />
        <span>Scroll to begin</span>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section className="creation-scene creation-scene--closing" id="day-end" data-day="8">
      <div className="closing">
        <p className="day__eyebrow">The seventh day · kept open</p>
        <h2 className="closing__title">
          The story has only begun.
        </h2>
        <p className="closing__body">
          The Creation is complete. What follows in Genesis — the garden, the
          first covenant, the long history of a people — continues in Part Three
          of The Living Story.
        </p>
        <div className="closing__actions">
          <a className="cta" href="#eden" data-cursor="Enter the garden">
            <span className="cta__dot" aria-hidden="true" />
            Enter the garden
          </a>
          <button type="button" className="c-link" onClick={() => scrollToDay(0)} data-cursor="Watch again">
            Replay the creation
          </button>
          <button type="button" className="c-link" onClick={() => setReading(true)}>
            Read the whole account
          </button>
          <a
            className="c-link"
            href="#threshold"
            onClick={(event) => {
              event.preventDefault()
              window.location.hash = ''
              window.scrollTo({ top: 0 })
            }}
          >
            Return to the threshold
          </a>
        </div>
      </div>
    </section>
  )
}

/**
 * The Creation experience. Seven environments, one narrative, two ways to
 * receive it: cinematically or as a reading page.
 */
export function CreationExperience() {
  const state = useSyncExternalStore(uiStore.subscribe, uiStore.get, uiStore.get)

  useEffect(() => {
    window.scrollTo(0, 0)
    patchUI({ started: false, reading: false, chrome: true, panel: 'none', day: 0, paused: false })
    document.body.classList.remove('is-reading')
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'r' && !uiStore.get().reading) setReading(true)
      if (event.key === 'c' && !uiStore.get().reading) patchUI({ chrome: !uiStore.get().chrome })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <CreationAudioProvider>
      <ScrollProvider>
        <ScrollDirector />
        <CinematicCursor />
        <Atmosphere />

        <div className="creation" data-chrome={state.chrome} data-day={state.day}>
          <SceneStage />
          <CreationHUD />
          <InspectCard />

          <a href="#day-1" className="sr-only">
            Skip to the first day
          </a>

          <main className="creation__scroll">
            <Opening />
            {DAYS.map((day, index) => (
              <DaySection key={day.index} day={day} align={ALIGN[index + 1]} hint={HINTS[day.index]} />
            ))}
            <Closing />
          </main>

          <AnimatePresence>
            {state.reading ? <ReadingMode key="reading" /> : null}
          </AnimatePresence>
        </div>
      </ScrollProvider>
    </CreationAudioProvider>
  )
}

export { CREATION_DAYS }
