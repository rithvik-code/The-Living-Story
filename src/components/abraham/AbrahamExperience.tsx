import { useEffect, useSyncExternalStore } from 'react'
import { AnimatePresence } from 'framer-motion'
import { WorldAudioProvider } from '../../lib/audio/WorldAudioProvider'
import { ScrollProvider } from '../../lib/scroll/ScrollProvider'
import { AbrahamScrollDirector } from '../../lib/abraham/AbrahamScrollDirector'
import { worldUI, patchWorld } from '../../lib/abraham/abrahamStore'
import { ABRAHAM_CHAPTERS } from '../../data/abraham'
import { CinematicCursor } from '../CinematicCursor'
import { Atmosphere } from '../Atmosphere'
import { AbrahamStage } from './AbrahamStage'
import { AbrahamHUD } from './AbrahamHUD'
import { AbrahamChapterSection } from './AbrahamChapterSection'
import { AbrahamInspectCard } from './AbrahamInspectCard'
import { AbrahamExploreUI } from './AbrahamExploreUI'
import { AbrahamTutorial } from './AbrahamTutorial'
import { AbrahamReading } from './AbrahamReading'
import '../../styles/creation.css'
import '../../styles/abraham.css'

/**
 * Abraham and the Promise — Genesis 12–25.
 * Eight environments, thirty-three chapters, and the journey that carries
 * the promise from Ur to Hebron.
 */
export function AbrahamExperience() {
  const state = useSyncExternalStore(worldUI.subscribe, worldUI.get, worldUI.get)

  useEffect(() => {
    window.scrollTo(0, 0)
    patchWorld({
      chapter: 0,
      started: false,
      explore: false,
      tutorial: false,
      chrome: true,
      reading: false,
      panel: 'none',
      paused: false,
      soundOpen: false,
    })
    document.body.classList.remove('is-reading', 'is-exploring')
    document.body.style.overflow = ''
    return () => {
      document.body.classList.remove('is-exploring')
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <WorldAudioProvider>
      <ScrollProvider>
        <AbrahamScrollDirector />
        <CinematicCursor />
        <Atmosphere />

        <div
          className="abraham"
          data-chrome={state.chrome}
          data-chapter={state.chapter}
          data-mode={state.explore ? 'explore' : 'story'}
        >
          <AbrahamStage />
          <AbrahamHUD />
          <AbrahamInspectCard />

          <a href="#abraham-1" className="sr-only">
            Skip to the call of Abram
          </a>

          <main className="abraham__scroll" aria-hidden={state.explore}>
            {ABRAHAM_CHAPTERS.map((chapter) => (
              <AbrahamChapterSection key={chapter.index} chapter={chapter} />
            ))}
          </main>

          {state.explore ? <AbrahamExploreUI /> : null}

          <AnimatePresence>
            {state.tutorial ? <AbrahamTutorial key="tutorial" /> : null}
          </AnimatePresence>

          <AnimatePresence>
            {state.reading ? <AbrahamReading key="reading" /> : null}
          </AnimatePresence>
        </div>
      </ScrollProvider>
    </WorldAudioProvider>
  )
}
