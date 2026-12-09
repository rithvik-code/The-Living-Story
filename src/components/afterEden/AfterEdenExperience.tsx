import { useEffect, useSyncExternalStore } from 'react'
import { AnimatePresence } from 'framer-motion'
import { WorldAudioProvider } from '../../lib/audio/WorldAudioProvider'
import { ScrollProvider } from '../../lib/scroll/ScrollProvider'
import { AfterEdenScrollDirector } from '../../lib/afterEden/AfterEdenScrollDirector'
import { worldUI, patchWorld } from '../../lib/afterEden/afterEdenStore'
import { AFTER_EDEN_CHAPTERS } from '../../data/afterEden'
import { CinematicCursor } from '../CinematicCursor'
import { Atmosphere } from '../Atmosphere'
import { AfterEdenStage } from './AfterEdenStage'
import { AfterEdenHUD } from './AfterEdenHUD'
import { AfterEdenChapterSection } from './AfterEdenChapterSection'
import { AfterEdenInspectCard } from './AfterEdenInspectCard'
import { AfterEdenExploreUI } from './AfterEdenExploreUI'
import { AfterEdenTutorial } from './AfterEdenTutorial'
import { AfterEdenReading } from './AfterEdenReading'
import '../../styles/creation.css'
import '../../styles/afterEden.css'

/**
 * The World After Eden — Genesis 4–11.
 * Four environments, one continuous story, and a map of the world it happens in.
 */
export function AfterEdenExperience() {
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
        <AfterEdenScrollDirector />
        <CinematicCursor />
        <Atmosphere />

        <div
          className="after"
          data-chrome={state.chrome}
          data-chapter={state.chapter}
          data-mode={state.explore ? 'explore' : 'story'}
        >
          <AfterEdenStage />
          <AfterEdenHUD />
          <AfterEdenInspectCard />

          <a href="#world-1" className="sr-only">
            Skip to Cain and Abel
          </a>

          <main className="after__scroll" aria-hidden={state.explore}>
            {AFTER_EDEN_CHAPTERS.map((chapter) => (
              <AfterEdenChapterSection key={chapter.index} chapter={chapter} />
            ))}
          </main>

          {state.explore ? <AfterEdenExploreUI /> : null}

          <AnimatePresence>
            {state.tutorial ? <AfterEdenTutorial key="tutorial" /> : null}
          </AnimatePresence>

          <AnimatePresence>
            {state.reading ? <AfterEdenReading key="reading" /> : null}
          </AnimatePresence>
        </div>
      </ScrollProvider>
    </WorldAudioProvider>
  )
}
