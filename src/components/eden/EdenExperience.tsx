import { useEffect, useSyncExternalStore } from 'react'
import { AnimatePresence } from 'framer-motion'
import { GardenAudioProvider } from '../../lib/audio/GardenAudioProvider'
import { ScrollProvider } from '../../lib/scroll/ScrollProvider'
import { EdenScrollDirector } from '../../lib/eden/EdenScrollDirector'
import { edenUI, patchEden } from '../../lib/eden/edenStore'
import { EDEN_CHAPTERS } from '../../data/eden'
import { CinematicCursor } from '../CinematicCursor'
import { Atmosphere } from '../Atmosphere'
import { EdenStage } from './EdenStage'
import { EdenHUD } from './EdenHUD'
import { EdenChapterSection } from './EdenChapterSection'
import { EdenInspectCard } from './EdenInspectCard'
import { EdenExploreUI } from './EdenExploreUI'
import { EdenTutorial } from './EdenTutorial'
import { EdenReading } from './EdenReading'
import '../../styles/creation.css'
import '../../styles/eden.css'

/**
 * The Garden of Eden — Genesis 2–3.
 * One world, nine movements, and a walk you can take at your own pace.
 */
export function EdenExperience() {
  const state = useSyncExternalStore(edenUI.subscribe, edenUI.get, edenUI.get)

  useEffect(() => {
    window.scrollTo(0, 0)
    patchEden({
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
    <GardenAudioProvider>
      <ScrollProvider>
        <EdenScrollDirector />
        <CinematicCursor />
        <Atmosphere />

        <div
          className="eden"
          data-chrome={state.chrome}
          data-chapter={state.chapter}
          data-mode={state.explore ? 'explore' : 'story'}
        >
          <EdenStage />
          <EdenHUD />
          <EdenInspectCard />

          <a href="#eden-1" className="sr-only">
            Skip to the garden
          </a>

          <main className="eden__scroll" aria-hidden={state.explore}>
            {EDEN_CHAPTERS.map((chapter) => (
              <EdenChapterSection key={chapter.index} chapter={chapter} />
            ))}
          </main>

          {state.explore ? <EdenExploreUI /> : null}

          <AnimatePresence>
            {state.tutorial ? <EdenTutorial key="tutorial" /> : null}
          </AnimatePresence>

          <AnimatePresence>
            {state.reading ? <EdenReading key="reading" /> : null}
          </AnimatePresence>
        </div>
      </ScrollProvider>
    </GardenAudioProvider>
  )
}
